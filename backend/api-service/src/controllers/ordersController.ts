import { Request, Response } from 'express';
import * as orderService from '../services/orderService';
import { OrderStatus } from '../types';

export async function getOrders(req: Request, res: Response): Promise<void> {
  try {
    const plant = req.query.plant as string | undefined;
    const status = req.query.status as OrderStatus | undefined;
    const page = req.query.page ? parseInt(req.query.page as string, 10) : undefined;
    const page_size = req.query.page_size ? parseInt(req.query.page_size as string, 10) : undefined;

    const result = await orderService.getOrders({ plant, status, page, page_size });

    res.json({
      orders: result.orders,
      total: result.total,
      page: page || 1,
      page_size: page_size || 10,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(500).json({ detail: message });
  }
}

export async function getOrderById(req: Request, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ detail: 'Invalid order ID' });
      return;
    }

    const order = await orderService.getOrderById(id);
    if (!order) {
      res.status(404).json({ detail: 'Order not found' });
      return;
    }

    res.json(order);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(500).json({ detail: message });
  }
}

export async function createOrder(req: Request, res: Response): Promise<void> {
  try {
    const order = await orderService.createOrder(req.body);
    res.status(201).json(order);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    const status = message.includes('Invalid status') ? 400 : 500;
    res.status(status).json({ detail: message });
  }
}

export async function updateOrder(req: Request, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ detail: 'Invalid order ID' });
      return;
    }

    const order = await orderService.updateOrder(id, req.body);
    res.json(order);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    const status = message.includes('Invalid status') ? 400 : message.includes('not found') ? 404 : 500;
    res.status(status).json({ detail: message });
  }
}

export async function deleteOrder(req: Request, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ detail: 'Invalid order ID' });
      return;
    }

    const deleted = await orderService.deleteOrder(id);
    if (!deleted) {
      res.status(404).json({ detail: 'Order not found' });
      return;
    }

    res.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(500).json({ detail: message });
  }
}