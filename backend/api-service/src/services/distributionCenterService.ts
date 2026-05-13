import { query } from '../db';
import { DistributionCenter } from '../types';

export async function getAllCenters(): Promise<DistributionCenter[]> {
  return query<DistributionCenter>('SELECT id, name, plant FROM distribution_centers ORDER BY name');
}

export async function getCentersByPlant(plant: string): Promise<DistributionCenter[]> {
  return query<DistributionCenter>(
    'SELECT id, name, plant FROM distribution_centers WHERE plant = $1 ORDER BY name',
    [plant]
  );
}