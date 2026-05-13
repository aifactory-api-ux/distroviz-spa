import { Request, Response } from 'express';
import * as distributionCenterService from '../services/distributionCenterService';

export async function getDistributionCenters(req: Request, res: Response): Promise<void> {
  try {
    const plant = req.query.plant as string | undefined;
    const centers = plant
      ? await distributionCenterService.getCentersByPlant(plant)
      : await distributionCenterService.getAllCenters();

    res.json({ centers });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(500).json({ detail: message });
  }
}