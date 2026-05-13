import { OrderStatus } from '../../types';
import { tokens } from '../../styles/tokens';

interface BadgeProps {
  status: OrderStatus;
  children: React.ReactNode;
}

const STATUS_STYLES: Record<OrderStatus, { bg: string; color: string }> = {
  delivered: { bg: tokens.colors.success_light, color: tokens.colors.success },
  in_transit: { bg: tokens.colors.info_light, color: tokens.colors.info },
  pending: { bg: tokens.colors.warning_light, color: tokens.colors.warning },
  cancelled: { bg: tokens.colors.danger_light, color: tokens.colors.danger }
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  delivered: 'Entregada',
  in_transit: 'En tránsito',
  pending: 'Pendiente',
  cancelled: 'Cancelada'
};

export function Badge({ status, children }: BadgeProps) {
  const style = STATUS_STYLES[status] || { bg: tokens.colors.warning_light, color: tokens.colors.warning };

  return (
    <span
      className={`badge-${status}`}
      style={{
        display: 'inline-block',
        padding: `${tokens.spacing.xs} ${tokens.spacing.sm}`,
        backgroundColor: style.bg,
        color: style.color,
        borderRadius: tokens.border_radius.full,
        fontFamily: tokens.typography.font_family,
        fontSize: tokens.typography.small.size,
        fontWeight: 500
      }}
    >
      {children || STATUS_LABELS[status]}
    </span>
  );
}