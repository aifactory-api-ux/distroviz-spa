import { Request, Response, Router } from 'express';
import { db } from '../db';
import { KpiMetrics, OrderStatus } from '../types';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  const { plant, status } = req.query;

  let whereClause = 'WHERE 1=1';
  const params: string[] = [];
  let paramIndex = 1;

  if (plant) {
    whereClause += ` AND plant = $${paramIndex}`;
    params.push(plant as string);
    paramIndex++;
  }

  if (status) {
    whereClause += ` AND status = $${paramIndex}`;
    params.push(status as string);
    paramIndex++;
  }

  const dispatchedResult = await db.query(
    `SELECT COALESCE(SUM(quantity), 0) as dispatched_units FROM orders ${whereClause} AND status IN ('delivered', 'in_transit')`,
    params
  );

  const completedResult = await db.query(
    `SELECT COUNT(*) as completed_orders FROM orders ${whereClause} AND status = 'delivered'`,
    params
  );

  const leadTimeResult = await db.query(
    `SELECT COALESCE(AVG(EXTRACT(EPOCH FROM (delivery_date::timestamp - dispatch_date::timestamp)) / 86400), 0) as avg_lead_time_days
     FROM orders ${whereClause} AND status = 'delivered' AND delivery_date IS NOT NULL`,
    params
  );

  const totalOrdersResult = await db.query(
    `SELECT COUNT(*) as total FROM orders ${whereClause}`,
    params
  );

  const dispatchedUnits = parseInt(dispatchedResult.rows[0].dispatched_units, 10);
  const completedOrders = parseInt(completedResult.rows[0].completed_orders, 10);
  const avgLeadTimeDays = parseFloat(leadTimeResult.rows[0].avg_lead_time_days) || 0;
  const totalOrders = parseInt(totalOrdersResult.rows[0].total, 10);
  const fulfillmentRate = totalOrders > 0 ? (completedOrders / totalOrders) * 100 : 0;

  const kpis: KpiMetrics = {
    dispatched_units: dispatchedUnits,
    completed_orders: completedOrders,
    avg_lead_time_days: Math.round(avgLeadTimeDays * 100) / 100,
    fulfillment_rate: Math.round(fulfillmentRate * 100) / 100,
    dispatched_units_delta: 0,
    completed_orders_delta: 0,
    avg_lead_time_delta: 0,
    fulfillment_rate_delta: 0,
  };

  res.json(kpis);
});

export { router as kpisRouter };
