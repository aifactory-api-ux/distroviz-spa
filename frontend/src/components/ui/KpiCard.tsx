import { tokens } from '../../styles/tokens';

interface KpiCardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  delta?: string;
  loading?: boolean;
}

export function KpiCard({ icon, value, label, delta, loading }: KpiCardProps) {
  const isPositive = delta?.startsWith('+');
  const isNegative = delta?.startsWith('-');

  return (
    <div
      style={{
        backgroundColor: tokens.colors.surface_light,
        borderRadius: tokens.border_radius.md,
        padding: tokens.spacing.lg,
        boxShadow: tokens.shadows.card,
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacing.sm,
        minWidth: '200px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: tokens.border_radius.md,
            backgroundColor: tokens.colors.primary_light,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: tokens.colors.primary
          }}
        >
          {icon}
        </div>
        {delta && !loading && (
          <span
            style={{
              padding: `${tokens.spacing.xs} ${tokens.spacing.sm}`,
              borderRadius: tokens.border_radius.full,
              fontSize: tokens.typography.small.size,
              fontWeight: 500,
              backgroundColor: isPositive ? tokens.colors.success_light : isNegative ? tokens.colors.danger_light : tokens.colors.info_light,
              color: isPositive ? tokens.colors.success : isNegative ? tokens.colors.danger : tokens.colors.info
            }}
          >
            {delta}
          </span>
        )}
      </div>
      {loading ? (
        <>
          <div className="skeleton" style={{
            height: '40px',
            backgroundColor: tokens.colors.border_light,
            borderRadius: tokens.border_radius.sm,
            animation: 'pulse 1.5s infinite'
          }} />
          <div className="skeleton" style={{
            height: '16px',
            width: '60%',
            backgroundColor: tokens.colors.border_light,
            borderRadius: tokens.border_radius.sm
          }} />
        </>
      ) : (
        <>
          <span
            className={isNegative ? 'text-danger' : ''}
            style={{
              fontFamily: tokens.typography.font_family,
              fontSize: tokens.typography.kpi_value.size,
              fontWeight: tokens.typography.kpi_value.weight,
              lineHeight: tokens.typography.kpi_value.line_height,
              color: tokens.colors.text_primary_light
            }}
          >
            {typeof value === 'number' ? value.toLocaleString() : value}
          </span>
          <span
            style={{
              fontFamily: tokens.typography.font_family,
              fontSize: tokens.typography.kpi_label.size,
              fontWeight: tokens.typography.kpi_label.weight,
              lineHeight: tokens.typography.kpi_label.line_height,
              color: tokens.colors.text_secondary_light
            }}
          >
            {label}
          </span>
        </>
      )}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}