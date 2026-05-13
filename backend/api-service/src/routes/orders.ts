import { Request, Response, Router } from 'express';
import { db } from '../db';
import { Order, OrderCreate, OrderStatus } from '../types';

const router = Router();

interface OrderQuery {
  plant?: string;
  status?: OrderStatus;
  page?: string;
  page_size?: string;
}

router.get('/', async (req: Request, res: Response) => {
  const { plant, status, page = '1', page_size = '10' } = req.query as OrderQuery;
  const pageNum = parseInt(page, 10);
  const pageSize = parseInt(page_size, 10);
  const offset = (pageNum - 1) * pageSize;

  let query = 'SELECT * FROM orders WHERE 1=1';
  const params: (string | number)[] = [];
  let paramIndex = 1;

  if (plant) {
    query += ` AND plant = $${paramIndex}`;
    params.push(plant);
    paramIndex++;
  }

  if (status) {
    query += ` AND status = $${paramIndex}`;
    params.push(status);
    paramIndex++;
  }

  const countQuery = query.replace('SELECT *', 'SELECT COUNT(*)');

  const countResult = await db.query(countQuery, params);
  const total = parseInt(countResult.rows[0].count, 10);

  query += ` ORDER BY created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
  params.push(pageSize, offset);

  const result = await db.query(query, params);
  const orders: Order[] = result.rows;

  res.json({ orders, total, page: pageNum, page_size: pageSize });
});

router.post('/', async (req: Request, res: Response) => {
  const orderData: OrderCreate = req.body;

  const result = await db.query(
    `INSERT INTO orders (plant, destination_center, quantity, status, dispatch_date, delivery_date)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [
      orderData.plant,
      orderData.destination_center,
      orderData.quantity,
      orderData.status,
      orderData.dispatch_date,
      orderData.delivery_date || null,
    ]
  );

  const order: Order = result.rows[0];
  res.status(201).json(order);
});

router.get('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await db.query('SELECT * FROM orders WHERE id = $1', [id]);

  if (result.rows.length === 0) {
    res.status(404).json({ detail: 'Order not found' });
    return;
  }

  const order: Order = result.rows[0];
  res.json(order);
});

router.put('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const orderData: OrderCreate = req.body;

  const result = await db.query(
    `UPDATE orders
     SET plant = $1, destination_center = $2, quantity = $3, status = $4,
         dispatch_date = $5, delivery_date = $6, updated_at = NOW()
     WHERE id = $7
     RETURNING *`,
    [
      orderData.plant,
      orderData.destination_center,
      orderData.quantity,
      orderData.status,
      orderData.dispatch_date,
      orderData.delivery_date || null,
      id,
    ]
  );

  if (result.rows.length === 0) {
    res.status(404).json({ detail: 'Order not found' });
    return;
  }

  const order: Order = result.rows[0];
  res.json(order);
});

router.delete('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await db.query('DELETE FROM orders WHERE id = $1 RETURNING id', [id]);

  if (result.rows.length === 0) {
    res.status(404).json({ detail: 'Order not found' });
    return;
  }

  res.json({ success: true });
});

export { router as ordersRouter };
