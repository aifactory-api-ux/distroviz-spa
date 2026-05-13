import { Request, Response } from 'express';
import * as plantService from '../services/plantService';

export async function getPlants(_req: Request, res: Response): Promise<void> {
  try {
    const plants = await plantService.getAllPlants();
    res.json({ plants });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(500).json({ detail: message });
  }
}