import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect } from '@jest/globals';
import { Badge } from '../../src/components/ui/Badge';
import { OrderStatus } from '../../src/types';

describe('components/ui/Badge.tsx', () => {
  it('renders badge with correct status and semantic color', () => {
    render(<Badge status="delivered">Delivered</Badge>);
    const badge = screen.getByText('Delivered');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass('badge-delivered');
  });

  it('renders badge for all OrderStatus values', () => {
    const statuses: OrderStatus[] = ['delivered', 'in_transit', 'pending', 'cancelled'];
    statuses.forEach(status => {
      const { container } = render(<Badge status={status}>{status}</Badge>);
      expect(container.firstChild).toBeInTheDocument();
    });
  });

  it('handles invalid status gracefully', () => {
    render(<Badge status="unknown" as any>Unknown</Badge>);
    const badge = screen.getByText('Unknown');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass('badge-default');
  });
});