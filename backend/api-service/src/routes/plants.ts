import { Request, Response, Router } from 'express';
import { db } from '../db';
import { Plant } from '../types';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  const result = await db.query('SELECT id, name FROM plants ORDER BY name');
  const plants: Plant[] = result.rows;
  res.json({ plants });
});

export { router as plantsRouter };
