import { Plant, OrderStatus } from '../../types';
import { Select } from './Select';
import { tokens } from '../../styles/tokens';

interface FilterBarProps {
  plants: Plant[];
  selectedPlant: string;
  onPlantChange: (plant: string) => void;
  orderStatus: OrderStatus | '';
  onStatusChange: (status: OrderStatus | '') => void;
  lastUpdate?: string;
}

const STATUS_OPTIONS = [
  { label: 'Todos', value: '' },
  { label: 'Entregada', value: 'delivered' },
  { label: 'En tránsito', value: 'in_transit' },
  { label: 'Pendiente', value: 'pending' },
  { label: 'Cancelada', value: 'cancelled' }
];

export function FilterBar({ plants, selectedPlant, onPlantChange, orderStatus, onStatusChange, lastUpdate }: FilterBarProps) {
  const plantOptions = [
    { label: 'Todas', value: '' },
    ...plants.map(p => ({ label: p.name, value: p.name }))
  ];

  const selectedPlantLabel = selectedPlant
    ? plants.find(p => p.name === selectedPlant)?.name || selectedPlant
    : 'Todas las plantas';

  return (
    <div style={{
      display: 'flex',
      gap: tokens.spacing.md,
      alignItems: 'flex-end',
      padding: tokens.spacing.md,
      backgroundColor: tokens.colors.surface_light,
      borderRadius: tokens.border_radius.md,
      boxShadow: tokens.shadows.card
    }}>
      <div style={{ flex: 1 }}>
        <Select
          label="Planta de Origen"
          options={plantOptions}
          value={selectedPlant}
          onChange={onPlantChange}
        />
      </div>

      <div style={{ flex: 1 }}>
        <Select
          label="Estado de Orden"
          options={STATUS_OPTIONS}
          value={orderStatus}
          onChange={(v) => onStatusChange(v as OrderStatus | '')}
        />
      </div>

      <div style={{ flex: 1 }}>
        <div style={{
          fontSize: tokens.typography.small.size,
          fontWeight: 500,
          color: tokens.colors.text_primary_light,
          marginBottom: tokens.spacing.xs
        }}>
          Volumen por Planta
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: tokens.spacing.sm,
          height: '36px'
        }}>
          <span style={{
            fontSize: tokens.typography.body.size,
            color: tokens.colors.text_secondary_light
          }}>
            {selectedPlantLabel}
          </span>
          {lastUpdate && (
            <span style={{
              padding: `${tokens.spacing.xs} ${tokens.spacing.sm}`,
              backgroundColor: tokens.colors.success_light,
              borderRadius: tokens.border_radius.full,
              fontSize: tokens.typography.small.size,
              color: tokens.colors.success,
              fontWeight: 500,
              whiteSpace: 'nowrap'
            }}>
              {lastUpdate}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
