import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { PlantVolumeData } from '../../types';
import { tokens } from '../../styles/tokens';

interface PlantChartProps {
  data: PlantVolumeData[];
  loading: boolean;
}

export function PlantChart({ data, loading }: PlantChartProps) {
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
      <div style={{ marginBottom: tokens.spacing.md }}>
        <h3 style={{
          fontFamily: tokens.typography.font_family,
          fontSize: tokens.typography.headings.h3.size,
          fontWeight: tokens.typography.headings.h3.weight,
          lineHeight: tokens.typography.headings.h3.line_height,
          color: tokens.colors.text_primary_light,
          margin: 0
        }}>
          Volumen por planta
        </h3>
        <p style={{
          fontFamily: tokens.typography.font_family,
          fontSize: tokens.typography.small.size,
          color: tokens.colors.text_secondary_light,
          margin: `${tokens.spacing.xs} 0 0 0`
        }}>
          Unidades despachadas esta semana
        </p>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={tokens.colors.border_light} />
          <XAxis
            dataKey="plant"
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
            formatter={(value: number) => [value.toLocaleString(), 'Unidades']}
          />
          <Bar dataKey="units" radius={[tokens.border_radius.sm, tokens.border_radius.sm, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={tokens.colors.chart_colors[index % tokens.colors.chart_colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}