import { query } from '../db';
import { TrendDataPoint } from '../types';

export async function getTrends(plant?: string): Promise<TrendDataPoint[]> {
  let sql = `
    SELECT
      TO_CHAR(dispatch_date, 'YYYY-MM') as month,
      COALESCE(SUM(quantity), 0) as units
    FROM orders
    WHERE dispatch_date >= DATE_TRUNC('month', CURRENT_DATE - INTERVAL '11 months')
  `;

  const params: unknown[] = [];

  if (plant) {
    sql += ' AND plant = $1';
    params.push(plant);
  }

  sql += `
    GROUP BY TO_CHAR(dispatch_date, 'YYYY-MM')
    ORDER BY month ASC
  `;

  const results = await query<{ month: string; units: string }>(sql, params);

  return results.map(row => ({
    month: row.month,
    units: parseInt(row.units, 10),
  }));
}