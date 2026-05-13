import { Request, Response, Router } from 'express';
import { db } from '../db';
import { PlantVolumeData } from '../types';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  const { period = 'month' } = req.query;

  let dateFilter = "AND created_at >= NOW() - INTERVAL '1 month'";
  if (period === 'week') {
    dateFilter = "AND created_at >= NOW() - INTERVAL '1 week'";
  }

  const query = `
    SELECT plant, SUM(quantity) as units
    FROM orders
    WHERE status IN ('delivered', 'in_transit') ${dateFilter}
    GROUP BY plant
    ORDER BY units DESC
  `;

  const result = await db.query(query);
  const data: PlantVolumeData[] = result.rows.map((row: { plant: string; units: string }) => ({
    plant: row.plant,
    units: parseInt(row.units, 10),
  }));

  res.json({ data });
});

export { router as plantVolumesRouter };
