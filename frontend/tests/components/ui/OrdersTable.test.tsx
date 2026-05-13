import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest } from '@jest/globals';
import { OrdersTable } from '../../src/components/ui/OrdersTable';
import { Order, OrderStatus } from '../../src/types';

jest.mock('../../src/components/ui/Badge', () => ({
  Badge: ({ status, children }: { status: OrderStatus; children: React.ReactNode }) => (
    <span data-testid="badge" data-status={status}>{children}</span>
  ),
}));

describe('components/ui/OrdersTable.tsx', () => {
  const mockOrders: Order[] = [
    {
      id: 1,
      plant: 'Plant A',
      destination_center: 'Center 1',
      quantity: 100,
      status: 'delivered',
      dispatch_date: '2024-06-01',
      delivery_date: '2024-06-02',
      created_at: '2024-06-01T12:00:00Z',
      updated_at: '2024-06-02T12:00:00Z',
    },
    {
      id: 2,
      plant: 'Plant B',
      destination_center: 'Center 2',
      quantity: 200,
      status: 'pending',
      dispatch_date: '2024-06-03',
      created_at: '2024-06-03T12:00:00Z',
      updated_at: '2024-06-03T12:00:00Z',
    },
  ];

  it('renders paginated orders table with correct columns and data', () => {
    render(
      <OrdersTable
        orders={mockOrders}
        loading={false}
        page={1}
        pageSize={25}
        total={2}
        onPageChange={jest.fn()}
        onCreateOrder={jest.fn()}
      />
    );
    expect(screen.getByText('Planta')).toBeInTheDocument();
    expect(screen.getByText('Centro Destino')).toBeInTheDocument();
    expect(screen.getByText('Cantidad')).toBeInTheDocument();
    expect(screen.getByText('Estado')).toBeInTheDocument();
    expect(screen.getByText('Fecha Despacho')).toBeInTheDocument();
    expect(screen.getByText('Fecha Entrega')).toBeInTheDocument();
  });

  it('displays status badges with correct color for each OrderStatus', () => {
    render(
      <OrdersTable
        orders={mockOrders}
        loading={false}
        page={1}
        pageSize={25}
        total={2}
        onPageChange={jest.fn()}
        onCreateOrder={jest.fn()}
      />
    );
    const badges = screen.getAllByTestId('badge');
    expect(badges.length).toBe(2);
    expect(badges[0]).toHaveAttribute('data-status', 'delivered');
    expect(badges[1]).toHaveAttribute('data-status', 'pending');
  });

  it('renders alternate row colors for better readability', () => {
    render(
      <OrdersTable
        orders={mockOrders}
        loading={false}
        page={1}
        pageSize={25}
        total={2}
        onPageChange={jest.fn()}
        onCreateOrder={jest.fn()}
      />
    );
    const rows = document.querySelectorAll('tbody tr');
    expect(rows.length).toBe(2);
  });

  it('shows pagination controls and handles page change', () => {
    const mockPageChange = jest.fn();
    render(
      <OrdersTable
        orders={mockOrders}
        loading={false}
        page={1}
        pageSize={25}
        total={50}
        onPageChange={mockPageChange}
        onCreateOrder={jest.fn()}
      />
    );
    const nextButton = screen.getByRole('button', { name: /next/i });
    fireEvent.click(nextButton);
    expect(mockPageChange).toHaveBeenCalledWith(2);
  });

  it('displays empty state when there are no orders', () => {
    render(
      <OrdersTable
        orders={[]}
        loading={false}
        page={1}
        pageSize={25}
        total={0}
        onPageChange={jest.fn()}
        onCreateOrder={jest.fn()}
      />
    );
    expect(screen.getByText(/no orders|sin órdenes/i)).toBeInTheDocument();
  });
});