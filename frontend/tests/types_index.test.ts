import { describe, it, expect } from '@jest/globals';
import {
  Order,
  OrderCreate,
  OrderStatus,
  Plant,
  DistributionCenter,
  KpiMetrics,
  TrendDataPoint,
  PlantVolumeData,
  ApiError,
} from '../src/types';

describe('types/index.ts', () => {
  it('exports all shared types/interfaces', () => {
    expect(Order).toBeDefined();
    expect(OrderCreate).toBeDefined();
    expect(OrderStatus).toBeDefined();
    expect(Plant).toBeDefined();
    expect(DistributionCenter).toBeDefined();
    expect(KpiMetrics).toBeDefined();
    expect(TrendDataPoint).toBeDefined();
    expect(PlantVolumeData).toBeDefined();
    expect(ApiError).toBeDefined();
  });

  it('Order interface fields match contract', () => {
    const order: Order = {
      id: 1,
      plant: 'Plant A',
      destination_center: 'Center 1',
      quantity: 100,
      status: 'pending',
      dispatch_date: '2024-06-01',
      created_at: '2024-06-01T12:00:00Z',
      updated_at: '2024-06-01T12:00:00Z',
    };
    expect(order.id).toBe(1);
    expect(order.plant).toBe('Plant A');
    expect(order.destination_center).toBe('Center 1');
    expect(order.quantity).toBe(100);
    expect(order.status).toBe('pending');
    expect(order.dispatch_date).toBe('2024-06-01');
    expect(order.delivery_date).toBeUndefined();
    expect(order.created_at).toBe('2024-06-01T12:00:00Z');
    expect(order.updated_at).toBe('2024-06-01T12:00:00Z');
  });

  it('ApiError interface has required detail field', () => {
    const apiError: ApiError = { detail: 'Error message' };
    expect(apiError.detail).toBe('Error message');
  });
});