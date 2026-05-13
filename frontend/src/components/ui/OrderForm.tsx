import { useState } from 'react';
import { Plant, DistributionCenter, OrderCreate } from '../../types';
import { Select } from './Select';
import { PrimaryButton } from './PrimaryButton';
import { tokens } from '../../styles/tokens';

interface OrderFormProps {
  plants: Plant[];
  centers: DistributionCenter[];
  onSubmit: (data: OrderCreate) => void;
  loading: boolean;
  error?: string;
  initialValues?: Partial<OrderCreate>;
}

interface FormErrors {
  plant?: string;
  destination_center?: string;
  quantity?: string;
  status?: string;
  dispatch_date?: string;
}

export function OrderForm({ plants, centers, onSubmit, loading, error, initialValues }: OrderFormProps) {
  const [plant, setPlant] = useState(initialValues?.plant || '');
  const [destinationCenter, setDestinationCenter] = useState(initialValues?.destination_center || '');
  const [quantity, setQuantity] = useState(initialValues?.quantity?.toString() || '');
  const [status, setStatus] = useState<OrderCreate['status']>(initialValues?.status || 'pending');
  const [dispatchDate, setDispatchDate] = useState(initialValues?.dispatch_date || '');
  const [deliveryDate, setDeliveryDate] = useState(initialValues?.delivery_date || '');
  const [errors, setErrors] = useState<FormErrors>({});

  const plantOptions = plants.map(p => ({ label: p.name, value: p.name }));
  const centerOptions = centers.map(c => ({ label: c.name, value: c.name }));
  const statusOptions = [
    { label: 'Pendiente', value: 'pending' },
    { label: 'En tránsito', value: 'in_transit' },
    { label: 'Entregada', value: 'delivered' },
    { label: 'Cancelada', value: 'cancelled' }
  ];

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!plant) newErrors.plant = 'Selecciona una planta';
    if (!destinationCenter) newErrors.destination_center = 'Selecciona un centro';
    if (!quantity || parseInt(quantity) <= 0) newErrors.quantity = 'Cantidad inválida';
    if (!dispatchDate) newErrors.dispatch_date = 'Fecha de despacho requerida';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      plant,
      destination_center: destinationCenter,
      quantity: parseInt(quantity),
      status,
      dispatch_date: dispatchDate,
      delivery_date: deliveryDate || undefined
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        backgroundColor: tokens.colors.surface_light,
        borderRadius: tokens.border_radius.md,
        padding: tokens.spacing.lg,
        boxShadow: tokens.shadows.card
      }}
    >
      <h3 style={{
        fontFamily: tokens.typography.font_family,
        fontSize: tokens.typography.headings.h3.size,
        fontWeight: tokens.typography.headings.h3.weight,
        lineHeight: tokens.typography.headings.h3.line_height,
        color: tokens.colors.text_primary_light,
        margin: `0 0 ${tokens.spacing.lg} 0`
      }}>
        Crear nueva orden
      </h3>

      {error && (
        <div style={{
          padding: tokens.spacing.md,
          backgroundColor: tokens.colors.danger_light,
          color: tokens.colors.danger,
          borderRadius: tokens.border_radius.md,
          marginBottom: tokens.spacing.md,
          fontFamily: tokens.typography.font_family,
          fontSize: tokens.typography.body.size
        }}>
          {error}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: tokens.spacing.md }}>
        <div>
          <Select
            label="Planta"
            options={plantOptions}
            value={plant}
            onChange={setPlant}
            placeholder="Selecciona una planta"
          />
          {errors.plant && (
            <span style={{ color: tokens.colors.danger, fontSize: tokens.typography.small.size, marginTop: tokens.spacing.xs }}>
              {errors.plant}
            </span>
          )}
        </div>

        <div>
          <Select
            label="Centro destino"
            options={centerOptions}
            value={destinationCenter}
            onChange={setDestinationCenter}
            placeholder="Selecciona un centro"
          />
          {errors.destination_center && (
            <span style={{ color: tokens.colors.danger, fontSize: tokens.typography.small.size, marginTop: tokens.spacing.xs }}>
              {errors.destination_center}
            </span>
          )}
        </div>

        <div>
          <label style={{
            display: 'block',
            fontFamily: tokens.typography.font_family,
            fontSize: tokens.typography.small.size,
            fontWeight: 500,
            color: tokens.colors.text_primary_light,
            marginBottom: tokens.spacing.xs
          }}>
            Cantidad
          </label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min="1"
            style={{
              width: '100%',
              padding: tokens.spacing.sm,
              border: `1px solid ${errors.quantity ? tokens.colors.danger : tokens.colors.border_light}`,
              borderRadius: tokens.border_radius.md,
              fontFamily: tokens.typography.font_family,
              fontSize: tokens.typography.body.size,
              boxSizing: 'border-box'
            }}
          />
          {errors.quantity && (
            <span style={{ color: tokens.colors.danger, fontSize: tokens.typography.small.size, marginTop: tokens.spacing.xs }}>
              {errors.quantity}
            </span>
          )}
        </div>

        <div>
          <Select
            label="Estado"
            options={statusOptions}
            value={status}
            onChange={(v) => setStatus(v as OrderCreate['status'])}
          />
        </div>

        <div>
          <label style={{
            display: 'block',
            fontFamily: tokens.typography.font_family,
            fontSize: tokens.typography.small.size,
            fontWeight: 500,
            color: tokens.colors.text_primary_light,
            marginBottom: tokens.spacing.xs
          }}>
            Fecha despacho
          </label>
          <input
            type="date"
            value={dispatchDate}
            onChange={(e) => setDispatchDate(e.target.value)}
            style={{
              width: '100%',
              padding: tokens.spacing.sm,
              border: `1px solid ${errors.dispatch_date ? tokens.colors.danger : tokens.colors.border_light}`,
              borderRadius: tokens.border_radius.md,
              fontFamily: tokens.typography.font_family,
              fontSize: tokens.typography.body.size,
              boxSizing: 'border-box'
            }}
          />
          {errors.dispatch_date && (
            <span style={{ color: tokens.colors.danger, fontSize: tokens.typography.small.size, marginTop: tokens.spacing.xs }}>
              {errors.dispatch_date}
            </span>
          )}
        </div>

        <div>
          <label style={{
            display: 'block',
            fontFamily: tokens.typography.font_family,
            fontSize: tokens.typography.small.size,
            fontWeight: 500,
            color: tokens.colors.text_primary_light,
            marginBottom: tokens.spacing.xs
          }}>
            Fecha entrega (opcional)
          </label>
          <input
            type="date"
            value={deliveryDate}
            onChange={(e) => setDeliveryDate(e.target.value)}
            style={{
              width: '100%',
              padding: tokens.spacing.sm,
              border: `1px solid ${tokens.colors.border_light}`,
              borderRadius: tokens.border_radius.md,
              fontFamily: tokens.typography.font_family,
              fontSize: tokens.typography.body.size,
              boxSizing: 'border-box'
            }}
          />
        </div>
      </div>

      <div style={{ marginTop: tokens.spacing.lg }}>
        <PrimaryButton type="submit" loading={loading}>
          Crear Orden
        </PrimaryButton>
      </div>
    </form>
  );
}