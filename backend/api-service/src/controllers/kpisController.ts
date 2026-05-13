import { Request, Response } from 'express';
import * as kpiService from '../services/kpiService';
import { OrderStatus } from '../types';

export async function getKpis(req: Request, res: Response): Promise<void> {
  try {
    const plant = req.query.plant as string | undefined;
    const status = req.query.status as OrderStatus | undefined;

    const kpis = await kpiService.getKpiMetrics({ plant, status });
    res.json(kpis);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(500).json({ detail: message });
  }
}