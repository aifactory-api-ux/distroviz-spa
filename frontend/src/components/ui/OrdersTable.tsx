import { Order } from '../../types';
import { Badge } from './Badge';
import { PrimaryButton } from './PrimaryButton';
import { tokens } from '../../styles/tokens';

interface OrdersTableProps {
  orders: Order[];
  loading: boolean;
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onCreateOrder: () => void;
}

export function OrdersTable({ orders, loading, page, pageSize, total, onPageChange, onCreateOrder }: OrdersTableProps) {
  const totalPages = Math.ceil(total / pageSize);

  if (loading) {
    return (
      <div
        style={{
          padding: tokens.spacing.md,
          background: tokens.colors.surface_light,
          borderRadius: tokens.border_radius.lg,
          boxShadow: tokens.shadows.card
        }}
      >
        <div style={{ height: 20, background: tokens.colors.border_light, borderRadius: tokens.border_radius.sm, animation: 'pulse 1s infinite' }} />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div
        style={{
          padding: tokens.spacing.md,
          background: tokens.colors.surface_light,
          borderRadius: tokens.border_radius.lg,
          boxShadow: tokens.shadows.card
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: tokens.spacing.md }}>
          <div>
            <h3 style={{
              fontSize: tokens.typography.headings.h3.size,
              fontWeight: tokens.typography.headings.h3.weight,
              lineHeight: tokens.typography.headings.h3.line_height,
              margin: 0
            }}>
              Órdenes recientes
            </h3>
            <p style={{
              fontSize: tokens.typography.small.size,
              color: tokens.colors.text_secondary_light,
              margin: 0
            }}>
              Despachos desde plantas hacia centros de distribución
            </p>
          </div>
          <PrimaryButton onClick={onCreateOrder}>Crear Orden</PrimaryButton>
        </div>
        <p style={{ textAlign: 'center', color: tokens.colors.text_secondary_light, padding: tokens.spacing.lg }}>
          No hay órdenes para mostrar
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: tokens.spacing.md,
        background: tokens.colors.surface_light,
        borderRadius: tokens.border_radius.lg,
        boxShadow: tokens.shadows.card
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: tokens.spacing.md }}>
        <div>
          <h3 style={{
            fontSize: tokens.typography.headings.h3.size,
            fontWeight: tokens.typography.headings.h3.weight,
            lineHeight: tokens.typography.headings.h3.line_height,
            margin: 0
          }}>
            Órdenes recientes
          </h3>
          <p style={{
            fontSize: tokens.typography.small.size,
            color: tokens.colors.text_secondary_light,
            margin: 0
          }}>
            Despachos desde plantas hacia centros de distribución
          </p>
        </div>
        <PrimaryButton onClick={onCreateOrder}>Crear Orden</PrimaryButton>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['Planta', 'Centro Destino', 'Cantidad', 'Estado', 'Fecha Despacho', 'Fecha Entrega'].map(col => (
                <th
                  key={col}
                  style={{
                    padding: tokens.spacing.sm,
                    textAlign: 'left',
                    fontSize: tokens.typography.small.size,
                    fontWeight: 600,
                    color: tokens.colors.text_secondary_light,
                    borderBottom: `2px solid ${tokens.colors.border_light}`
                  }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr
                key={order.id}
                style={{
                  background: index % 2 === 1 ? tokens.colors.background_light : 'transparent'
                }}
              >
                <td style={{ padding: tokens.spacing.sm, fontSize: tokens.typography.body.size }}>{order.plant}</td>
                <td style={{ padding: tokens.spacing.sm, fontSize: tokens.typography.body.size }}>{order.destination_center}</td>
                <td style={{ padding: tokens.spacing.sm, fontSize: tokens.typography.body.size }}>{order.quantity.toLocaleString()}</td>
                <td style={{ padding: tokens.spacing.sm }}>
                  <Badge status={order.status}>
                    {order.status === 'delivered' ? 'Entregada' :
                     order.status === 'in_transit' ? 'En tránsito' :
                     order.status === 'pending' ? 'Pendiente' : 'Cancelada'}
                  </Badge>
                </td>
                <td style={{ padding: tokens.spacing.sm, fontSize: tokens.typography.body.size }}>{order.dispatch_date}</td>
                <td style={{ padding: tokens.spacing.sm, fontSize: tokens.typography.body.size }}>{order.delivery_date || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: tokens.spacing.md }}>
        <span style={{ fontSize: tokens.typography.small.size, color: tokens.colors.text_secondary_light }}>
          Mostrando {orders.length} de {total} órdenes
        </span>
        <div style={{ display: 'flex', gap: tokens.spacing.sm }}>
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
            style={{
              padding: `${tokens.spacing.xs} ${tokens.spacing.sm}`,
              background: tokens.colors.surface_light,
              border: `1px solid ${tokens.colors.border_light}`,
              borderRadius: tokens.border_radius.sm,
              cursor: page === 1 ? 'not-allowed' : 'pointer',
              opacity: page === 1 ? 0.5 : 1
            }}
          >
            Anterior
          </button>
          <span style={{ fontSize: tokens.typography.small.size }}>
            Página {page} de {totalPages}
          </span>
          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
            style={{
              padding: `${tokens.spacing.xs} ${tokens.spacing.sm}`,
              background: tokens.colors.surface_light,
              border: `1px solid ${tokens.colors.border_light}`,
              borderRadius: tokens.border_radius.sm,
              cursor: page >= totalPages ? 'not-allowed' : 'pointer',
              opacity: page >= totalPages ? 0.5 : 1
            }}
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
}