import { Request, Response, Router } from 'express';
import { db } from '../db';
import { TrendDataPoint } from '../types';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  const { plant } = req.query;

  let query = `
    SELECT TO_CHAR(created_at, 'YYYY-MM') as month, SUM(quantity) as units
    FROM orders
    WHERE status IN ('delivered', 'in_transit')
  `;
  const params: string[] = [];
  let paramIndex = 1;

  if (plant) {
    query += ` AND plant = $${paramIndex}`;
    params.push(plant as string);
    paramIndex++;
  }

  query += ` GROUP BY TO_CHAR(created_at, 'YYYY-MM') ORDER BY month`;

  const result = await db.query(query, params);
  const data: TrendDataPoint[] = result.rows.map((row: { month: string; units: string }) => ({
    month: row.month,
    units: parseInt(row.units, 10),
  }));

  res.json({ data });
});

export { router as trendsRouter };
