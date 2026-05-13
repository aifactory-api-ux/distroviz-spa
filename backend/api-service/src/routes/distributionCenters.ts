import { Request, Response, Router } from 'express';
import { db } from '../db';
import { DistributionCenter } from '../types';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  const { plant } = req.query;

  let query = 'SELECT id, name, plant FROM distribution_centers';
  const params: string[] = [];

  if (plant) {
    query += ' WHERE plant = $1';
    params.push(plant as string);
  }

  query += ' ORDER BY name';

  const result = await db.query(query, params);
  const centers: DistributionCenter[] = result.rows;
  res.json({ centers });
});

export { router as distributionCentersRouter };
