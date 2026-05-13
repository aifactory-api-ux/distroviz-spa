import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { OrderForm } from '../../src/components/ui/OrderForm';
import { Plant, DistributionCenter, OrderCreate } from '../../src/types';

jest.mock('../../src/hooks/useDistributionCenters', () => ({
  useDistributionCenters: () => ({
    centers: [{ id: 1, name: 'DC 1', plant: 'Plant A' }],
    loading: false,
  }),
}));

describe('components/ui/OrderForm.tsx', () => {
  const mockPlants: Plant[] = [
    { id: 1, name: 'Plant A' },
    { id: 2, name: 'Plant B' },
  ];

  const mockCenters: DistributionCenter[] = [
    { id: 1, name: 'Center 1', plant: 'Plant A' },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('submits valid order and calls onSubmit with correct payload', async () => {
    const mockSubmit = jest.fn();
    render(
      <OrderForm
        plants={mockPlants}
        centers={mockCenters}
        onSubmit={mockSubmit}
        loading={false}
      />
    );

    fireEvent.change(screen.getByLabelText(/planta/i), { target: { value: 'Plant A' } });
    fireEvent.change(screen.getByLabelText(/centro/i), { target: { value: 'Center 1' } });
    fireEvent.change(screen.getByLabelText(/cantidad/i), { target: { value: '100' } });
    fireEvent.change(screen.getByLabelText(/estado/i), { target: { value: 'pending' } });
    fireEvent.change(screen.getByLabelText(/fecha/i), { target: { value: '2024-06-01' } });

    fireEvent.click(screen.getByRole('button', { name: /crear|submit/i }));

    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledWith(expect.objectContaining({
        plant: 'Plant A',
        destination_center: 'Center 1',
        quantity: 100,
        status: 'pending',
        dispatch_date: '2024-06-01',
      }));
    });
  });

  it('shows validation errors for missing required fields', async () => {
    render(
      <OrderForm
        plants={mockPlants}
        centers={mockCenters}
        onSubmit={jest.fn()}
        loading={false}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /crear|submit/i }));

    await waitFor(() => {
      expect(screen.getByText(/requerido/i)).toBeInTheDocument();
    });
  });

  it('shows error for invalid quantity (non-numeric or negative)', async () => {
    render(
      <OrderForm
        plants={mockPlants}
        centers={mockCenters}
        onSubmit={jest.fn()}
        loading={false}
      />
    );

    fireEvent.change(screen.getByLabelText(/cantidad/i), { target: { value: '-5' } });
    fireEvent.click(screen.getByRole('button', { name: /crear|submit/i }));

    await waitFor(() => {
      expect(screen.getByText(/cantidad/i)).toBeInTheDocument();
    });
  });

  it('shows API error message on backend validation failure', async () => {
    render(
      <OrderForm
        plants={mockPlants}
        centers={mockCenters}
        onSubmit={jest.fn()}
        loading={false}
        error="Backend validation failed"
      />
    );

    expect(screen.getByText('Backend validation failed')).toBeInTheDocument();
  });

  it('disables submit button while submitting', () => {
    render(
      <OrderForm
        plants={mockPlants}
        centers={mockCenters}
        onSubmit={jest.fn()}
        loading={true}
      />
    );

    expect(screen.getByRole('button', { name: /crear|submit/i })).toBeDisabled();
  });
});