import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect } from '@jest/globals';
import { KpiCard } from '../../src/components/ui/KpiCard';

describe('components/ui/KpiCard.tsx', () => {
  it('renders KPI value, label, icon, and delta', () => {
    render(
      <KpiCard
        icon={<span data-testid="icon">Truck</span>}
        value={1200}
        label="Unidades despachadas"
        delta="+5%"
      />
    );
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByText('1200')).toBeInTheDocument();
    expect(screen.getByText('Unidades despachadas')).toBeInTheDocument();
    expect(screen.getByText('+5%')).toBeInTheDocument();
  });

  it('shows loading skeleton when loading is true', () => {
    render(
      <KpiCard
        icon={<span>icon</span>}
        value={0}
        label="Label"
        loading={true}
      />
    );
    expect(document.querySelector('.skeleton')).toBeInTheDocument();
  });

  it('renders negative delta with correct color', () => {
    render(
      <KpiCard
        icon={<span>icon</span>}
        value={100}
        label="Label"
        delta="-3%"
      />
    );
    const deltaElement = screen.getByText('-3%');
    expect(deltaElement).toHaveClass('text-danger');
  });

  it('handles missing delta gracefully', () => {
    render(
      <KpiCard
        icon={<span>icon</span>}
        value={100}
        label="Label"
      />
    );
    expect(screen.queryByText(/^[+-]/)).not.toBeInTheDocument();
  });
});