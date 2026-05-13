import { Request, Response } from 'express';
import * as trendService from '../services/trendService';

export async function getTrends(req: Request, res: Response): Promise<void> {
  try {
    const plant = req.query.plant as string | undefined;
    const data = await trendService.getTrends(plant);
    res.json({ data });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(500).json({ detail: message });
  }
}