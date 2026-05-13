import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendDataPoint } from '../../types';
import { tokens } from '../../styles/tokens';

interface TrendChartProps {
  data: TrendDataPoint[];
  loading: boolean;
  delta?: string;
}

export function TrendChart({ data, loading, delta }: TrendChartProps) {
  const isPositive = delta?.startsWith('+');
  const isNegative = delta?.startsWith('-');

  if (loading) {
    return (
      <div
        style={{
          backgroundColor: tokens.colors.surface_light,
          borderRadius: tokens.border_radius.md,
          padding: tokens.spacing.lg,
          boxShadow: tokens.shadows.card,
          height: '330px',
          display: 'flex',
          flexDirection: 'column',
          gap: tokens.spacing.md
        }}
      >
        <div style={{ height: '20px', backgroundColor: tokens.colors.border_light, borderRadius: tokens.border_radius.sm, width: '40%' }} />
        <div style={{ flex: 1, backgroundColor: tokens.colors.border_light, borderRadius: tokens.border_radius.sm, opacity: 0.5 }} />
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: tokens.colors.surface_light,
        borderRadius: tokens.border_radius.md,
        padding: tokens.spacing.lg,
        boxShadow: tokens.shadows.card
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: tokens.spacing.md }}>
        <div>
          <h3 style={{
            fontFamily: tokens.typography.font_family,
            fontSize: tokens.typography.headings.h3.size,
            fontWeight: tokens.typography.headings.h3.weight,
            lineHeight: tokens.typography.headings.h3.line_height,
            color: tokens.colors.text_primary_light,
            margin: 0
          }}>
            Tendencia mensual
          </h3>
          <p style={{
            fontFamily: tokens.typography.font_family,
            fontSize: tokens.typography.small.size,
            color: tokens.colors.text_secondary_light,
            margin: `${tokens.spacing.xs} 0 0 0`
          }}>
            Unidades por mes, comparativo operativo
          </p>
        </div>
        {delta && (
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
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={tokens.colors.border_light} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: tokens.typography.small.size, fontFamily: tokens.typography.font_family }}
            stroke={tokens.colors.text_secondary_light}
          />
          <YAxis
            tick={{ fontSize: tokens.typography.small.size, fontFamily: tokens.typography.font_family }}
            stroke={tokens.colors.text_secondary_light}
          />
          <Tooltip
            contentStyle={{
              fontFamily: tokens.typography.font_family,
              fontSize: tokens.typography.small.size,
              borderRadius: tokens.border_radius.md,
              border: `1px solid ${tokens.colors.border_light}`
            }}
          />
          <Legend
            wrapperStyle={{
              fontFamily: tokens.typography.font_family,
              fontSize: tokens.typography.small.size
            }}
          />
          <Line
            type="monotone"
            dataKey="units"
            stroke={tokens.colors.chart_colors[0]}
            strokeWidth={2}
            dot={{ fill: tokens.colors.chart_colors[0], strokeWidth: 2 }}
            activeDot={{ r: 6 }}
            name="Despachos"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}