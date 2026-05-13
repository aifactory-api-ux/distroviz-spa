import { query, queryOne } from '../db';
import { Plant } from '../types';

export async function getAllPlants(): Promise<Plant[]> {
  return query<Plant>('SELECT id, name FROM plants ORDER BY name');
}

export async function getPlantById(id: number): Promise<Plant | null> {
  return queryOne<Plant>('SELECT id, name FROM plants WHERE id = $1', [id]);
}