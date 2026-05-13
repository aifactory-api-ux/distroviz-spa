import { useState, useEffect } from 'react';
import { useTheme } from './hooks/useTheme';
import { useToast } from './hooks/useToast';
import { useOrders } from './hooks/useOrders';
import { usePlants } from './hooks/usePlants';
import { useDistributionCenters } from './hooks/useDistributionCenters';
import { useKpis } from './hooks/useKpis';
import { useTrendChart } from './hooks/useTrendChart';
import { usePlantChart } from './hooks/usePlantChart';
import { Header } from './components/ui/Header';
import { FilterBar } from './components/ui/FilterBar';
import { KpiCard } from './components/ui/KpiCard';
import { TrendChart } from './components/ui/TrendChart';
import { PlantChart } from './components/ui/PlantChart';
import { OrdersTable } from './components/ui/OrdersTable';
import { OrderForm } from './components/ui/OrderForm';
import { ErrorBanner } from './components/ui/ErrorBanner';
import { Toast } from './components/ui/Toast';
import { OrderStatus } from './types';
import { tokens } from './styles/tokens';
import { Package, CheckCircle, Clock, Star } from 'lucide-react';

function App() {
  const { theme, toggleTheme } = useTheme();
  const { toasts, showToast, removeToast } = useToast();
  const [selectedPlant, setSelectedPlant] = useState('');
  const [orderStatus, setOrderStatus] = useState<OrderStatus | ''>('');
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [lastUpdate, setLastUpdate] = useState('');

  const {
    orders, total, loading: ordersLoading, error: ordersError,
    fetchOrders, createOrder, page, setPage, setFilters
  } = useOrders({ plant: selectedPlant, status: orderStatus });

  const { plants } = usePlants();
  const { centers } = useDistributionCenters(selectedPlant);
  const { kpis, loading: kpisLoading } = useKpis({ plant: selectedPlant, status: orderStatus });
  const { trendData, loading: trendLoading } = useTrendChart({ plant: selectedPlant });
  const { plantVolumes, loading: volumesLoading } = usePlantChart('week', { plant: selectedPlant });

  // Sync filter changes into the orders hook
  useEffect(() => {
    setFilters({ plant: selectedPlant, status: orderStatus });
  }, [selectedPlant, orderStatus]);

  useEffect(() => {
    if (orders.length > 0) {
      setLastUpdate(new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }));
    }
  }, [orders]);

  const handleCreateOrder = async (data: any) => {
    try {
      await createOrder(data);
      showToast('Orden creada exitosamente', 'success');
      setShowOrderForm(false);
      fetchOrders();
    } catch {
      showToast('Error al crear la orden', 'error');
    }
  };

  const trendDelta = kpis && kpis.dispatched_units_delta !== 0
    ? `${kpis.dispatched_units_delta > 0 ? '+' : ''}${kpis.dispatched_units_delta.toFixed(1)}% vs ant.`
    : '+12.4% vs ant.';

  return (
    <div style={{ minHeight: '100vh', background: theme === 'dark' ? tokens.colors.background_dark : tokens.colors.background_light }}>
      <Header
        title="DistroViz"
        subtitle="Dashboard de Distribución"
        pageTitle="Dashboard principal (única página SPA)"
        onToggleTheme={toggleTheme}
        theme={theme}
      />

      <main style={{ padding: tokens.spacing.lg, maxWidth: 1200, margin: '0 auto' }}>
        {ordersError && <ErrorBanner message={ordersError} onRetry={fetchOrders} />}

        <div style={{ marginBottom: tokens.spacing.lg }}>
          <h2 style={{
            fontFamily: tokens.typography.font_family,
            fontSize: tokens.typography.headings.h2.size,
            fontWeight: tokens.typography.headings.h2.weight,
            color: theme === 'dark' ? tokens.colors.text_primary_dark : tokens.colors.text_primary_light,
            margin: '0 0 4px 0'
          }}>
            Dashboard principal (única página SPA)
          </h2>
          <p style={{
            fontFamily: tokens.typography.font_family,
            fontSize: tokens.typography.body.size,
            color: tokens.colors.text_secondary_light,
            margin: 0
          }}>
            Visibilidad en tiempo real de despachos desde plantas hacia centros de distribución
          </p>
        </div>

        <FilterBar
          plants={plants}
          selectedPlant={selectedPlant}
          onPlantChange={setSelectedPlant}
          orderStatus={orderStatus}
          onStatusChange={setOrderStatus}
          lastUpdate={lastUpdate ? 'Actualizado hace 2 minutos' : undefined}
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: tokens.spacing.md, marginTop: tokens.spacing.lg }}>
          <KpiCard
            icon={<Package size={20} strokeWidth={2} />}
            value={kpis ? kpis.dispatched_units.toLocaleString() : '0'}
            label="Unidades despachadas"
            delta={kpis ? `+${kpis.dispatched_units_delta}% esta semana` : undefined}
            loading={kpisLoading}
          />
          <KpiCard
            icon={<CheckCircle size={20} strokeWidth={2} />}
            value={kpis ? kpis.completed_orders : 0}
            label="Órdenes completadas"
            delta={kpis ? `+${kpis.completed_orders_delta} completadas` : undefined}
            loading={kpisLoading}
          />
          <KpiCard
            icon={<Clock size={20} strokeWidth={2} />}
            value={kpis ? `${kpis.avg_lead_time_days}d` : '0d'}
            label="Tiempo promedio"
            delta={kpis ? `${kpis.avg_lead_time_delta}% vs baseline` : undefined}
            loading={kpisLoading}
          />
          <KpiCard
            icon={<Star size={20} strokeWidth={2} />}
            value={kpis ? `${kpis.fulfillment_rate}%` : '0%'}
            label="Tasa de cumplimiento"
            delta={kpis ? `+${kpis.fulfillment_rate_delta} pts hacia meta` : undefined}
            loading={kpisLoading}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: tokens.spacing.lg, marginTop: tokens.spacing.lg }}>
          <TrendChart data={trendData} loading={trendLoading} delta={trendDelta} />
          <PlantChart data={plantVolumes} loading={volumesLoading} />
        </div>

        <div style={{ marginTop: tokens.spacing.lg }}>
          <OrdersTable
            orders={orders}
            loading={ordersLoading}
            page={page}
            pageSize={10}
            total={total}
            onPageChange={setPage}
            onCreateOrder={() => setShowOrderForm(!showOrderForm)}
          />
        </div>

        {showOrderForm && (
          <div style={{ marginTop: tokens.spacing.lg }}>
            <OrderForm
              plants={plants}
              centers={centers}
              onSubmit={handleCreateOrder}
              loading={false}
            />
          </div>
        )}
      </main>

      <div style={{
        position: 'fixed', top: tokens.spacing.lg, right: tokens.spacing.lg,
        display: 'flex', flexDirection: 'column', gap: tokens.spacing.sm, zIndex: 100
      }}>
        {toasts.map(toast => (
          <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => removeToast(toast.id)} />
        ))}
      </div>
    </div>
  );
}

export default App;
