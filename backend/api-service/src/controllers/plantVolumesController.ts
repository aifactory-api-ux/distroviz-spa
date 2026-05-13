import { Request, Response } from 'express';
import * as plantVolumeService from '../services/plantVolumeService';

export async function getPlantVolumes(req: Request, res: Response): Promise<void> {
  try {
    const period = req.query.period as string | undefined;
    const data = await plantVolumeService.getPlantVolumes(period);
    res.json({ data });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(500).json({ detail: message });
  }
}