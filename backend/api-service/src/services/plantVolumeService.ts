import { query } from '../db';
import { PlantVolumeData } from '../types';

export async function getPlantVolumes(period?: string): Promise<PlantVolumeData[]> {
  let interval: string;
  switch (period) {
    case 'week':
      interval = '7 days';
      break;
    case 'month':
    default:
      interval = '30 days';
      break;
  }

  const results = await query<{ plant: string; units: string }>(
    `SELECT
       plant,
       COALESCE(SUM(quantity), 0) as units
     FROM orders
     WHERE dispatch_date >= CURRENT_DATE - INTERVAL '${interval}'
     GROUP BY plant
     ORDER BY units DESC`,
    []
  );

  return results.map(row => ({
    plant: row.plant,
    units: parseInt(row.units, 10),
  }));
}