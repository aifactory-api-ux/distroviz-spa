import { query, queryOne } from '../db';
import { Order, OrderCreate, OrderStatus } from '../types';

const VALID_STATUSES: OrderStatus[] = ['delivered', 'in_transit', 'pending', 'cancelled'];

function validateStatus(status: string): status is OrderStatus {
  return VALID_STATUSES.includes(status as OrderStatus);
}

export interface OrderFilters {
  plant?: string;
  status?: OrderStatus;
  page?: number;
  page_size?: number;
}

export async function getOrders(filters: OrderFilters): Promise<{ orders: Order[]; total: number }> {
  const page = filters.page || 1;
  const pageSize = filters.page_size || 10;
  const offset = (page - 1) * pageSize;

  const conditions: string[] = [];
  const params: unknown[] = [];
  let paramIndex = 1;

  if (filters.plant) {
    conditions.push(`plant = $${paramIndex}`);
    params.push(filters.plant);
    paramIndex++;
  }

  if (filters.status) {
    if (!validateStatus(filters.status)) {
      throw new Error(`Invalid status: ${filters.status}`);
    }
    conditions.push(`status = $${paramIndex}`);
    params.push(filters.status);
    paramIndex++;
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const countResult = await queryOne<{ count: string }>(
    `SELECT COUNT(*) as count FROM orders ${whereClause}`,
    params
  );
  const total = parseInt(countResult?.count || '0', 10);

  const orders = await query<Order>(
    `SELECT id, plant, destination_center, quantity, status, dispatch_date, delivery_date, created_at, updated_at
     FROM orders ${whereClause}
     ORDER BY created_at DESC
     LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
    [...params, pageSize, offset]
  );

  return { orders, total };
}

export async function getOrderById(id: number): Promise<Order | null> {
  return queryOne<Order>(
    `SELECT id, plant, destination_center, quantity, status, dispatch_date, delivery_date, created_at, updated_at
     FROM orders WHERE id = $1`,
    [id]
  );
}

export async function createOrder(data: OrderCreate): Promise<Order> {
  if (!validateStatus(data.status)) {
    throw new Error(`Invalid status: ${data.status}. Must be one of: ${VALID_STATUSES.join(', ')}`);
  }

  const result = await queryOne<Order>(
    `INSERT INTO orders (plant, destination_center, quantity, status, dispatch_date, delivery_date)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, plant, destination_center, quantity, status, dispatch_date, delivery_date, created_at, updated_at`,
    [data.plant, data.destination_center, data.quantity, data.status, data.dispatch_date, data.delivery_date || null]
  );

  if (!result) {
    throw new Error('Failed to create order');
  }

  return result;
}

export async function updateOrder(id: number, data: OrderCreate): Promise<Order> {
  if (!validateStatus(data.status)) {
    throw new Error(`Invalid status: ${data.status}. Must be one of: ${VALID_STATUSES.join(', ')}`);
  }

  const result = await queryOne<Order>(
    `UPDATE orders
     SET plant = $1, destination_center = $2, quantity = $3, status = $4, dispatch_date = $5, delivery_date = $6
     WHERE id = $7
     RETURNING id, plant, destination_center, quantity, status, dispatch_date, delivery_date, created_at, updated_at`,
    [data.plant, data.destination_center, data.quantity, data.status, data.dispatch_date, data.delivery_date || null, id]
  );

  if (!result) {
    throw new Error('Order not found');
  }

  return result;
}

export async function deleteOrder(id: number): Promise<boolean> {
  const result = await queryOne<{ id: number }>(
    `DELETE FROM orders WHERE id = $1 RETURNING id`,
    [id]
  );
  return result !== null;
}