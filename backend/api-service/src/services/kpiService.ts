import { query } from '../db';
import { KpiMetrics } from '../types';

export interface KpiFilters {
  plant?: string;
  status?: string;
}

export async function getKpiMetrics(filters: KpiFilters): Promise<KpiMetrics> {
  const conditions: string[] = [];
  const params: unknown[] = [];
  let paramIndex = 1;

  if (filters.plant) {
    conditions.push(`plant = $${paramIndex}`);
    params.push(filters.plant);
    paramIndex++;
  }

  if (filters.status) {
    conditions.push(`status = $${paramIndex}`);
    params.push(filters.status);
    paramIndex++;
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const currentResult = await query<{
    dispatched_units: string;
    completed_orders: string;
    avg_lead_time_days: string;
    fulfillment_rate: string;
  }>(
    `SELECT
       COALESCE(SUM(quantity), 0) as dispatched_units,
       COUNT(*) FILTER (WHERE status = 'delivered') as completed_orders,
       COALESCE(AVG(EXTRACT(EPOCH FROM (delivery_date - dispatch_date)) / 86400), 0) as avg_lead_time_days,
       COALESCE(COUNT(*) FILTER (WHERE status = 'delivered') * 100.0 / NULLIF(COUNT(*), 0), 0) as fulfillment_rate
     FROM orders ${whereClause}`,
    params
  );

  const prevConditions = conditions.length > 0
    ? `WHERE ${conditions.map(c => {
        if (c.includes('plant')) return 'plant = (SELECT plant FROM orders WHERE plant = $1 LIMIT 1)';
        return c;
      }).join(' AND ')}`
    : '';

  const prevResult = await query<{
    dispatched_units: string;
    completed_orders: string;
    avg_lead_time_days: string;
    fulfillment_rate: string;
  }>(
    `SELECT
       COALESCE(SUM(quantity), 0) as dispatched_units,
       COUNT(*) FILTER (WHERE status = 'delivered') as completed_orders,
       COALESCE(AVG(EXTRACT(EPOCH FROM (delivery_date - dispatch_date)) / 86400), 0) as avg_lead_time_days,
       COALESCE(COUNT(*) FILTER (WHERE status = 'delivered') * 100.0 / NULLIF(COUNT(*), 0), 0) as fulfillment_rate
     FROM orders
     WHERE dispatch_date >= DATE_TRUNC('month', CURRENT_DATE - INTERVAL '1 month')
       AND dispatch_date < DATE_TRUNC('month', CURRENT_DATE)`,
    params.length > 0 ? [params[0]] : []
  );

  const current = currentResult[0] || {
    dispatched_units: '0',
    completed_orders: '0',
    avg_lead_time_days: '0',
    fulfillment_rate: '0',
  };

  const prev = prevResult[0] || {
    dispatched_units: '0',
    completed_orders: '0',
    avg_lead_time_days: '0',
    fulfillment_rate: '0',
  };

  const dispatchedUnits = parseInt(current.dispatched_units, 10);
  const prevDispatchedUnits = parseInt(prev.dispatched_units, 10);
  const dispatchedUnitsDelta = prevDispatchedUnits > 0
    ? ((dispatchedUnits - prevDispatchedUnits) / prevDispatchedUnits) * 100
    : 0;

  const completedOrders = parseInt(current.completed_orders, 10);
  const prevCompletedOrders = parseInt(prev.completed_orders, 10);
  const completedOrdersDelta = completedOrders - prevCompletedOrders;

  const avgLeadTime = parseFloat(current.avg_lead_time_days);
  const prevAvgLeadTime = parseFloat(prev.avg_lead_time_days);
  const avgLeadTimeDelta = prevAvgLeadTime > 0
    ? ((avgLeadTime - prevAvgLeadTime) / prevAvgLeadTime) * 100
    : 0;

  const fulfillmentRate = parseFloat(current.fulfillment_rate);
  const prevFulfillmentRate = parseFloat(prev.fulfillment_rate);
  const fulfillmentRateDelta = fulfillmentRate - prevFulfillmentRate;

  return {
    dispatched_units: dispatchedUnits,
    completed_orders: completedOrders,
    avg_lead_time_days: Math.round(avgLeadTime * 100) / 100,
    fulfillment_rate: Math.round(fulfillmentRate * 100) / 100,
    dispatched_units_delta: Math.round(dispatchedUnitsDelta * 100) / 100,
    completed_orders_delta: completedOrdersDelta,
    avg_lead_time_delta: Math.round(avgLeadTimeDelta * 100) / 100,
    fulfillment_rate_delta: Math.round(fulfillmentRateDelta * 100) / 100,
  };
}