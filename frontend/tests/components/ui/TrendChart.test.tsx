import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect } from '@jest/globals';
import { TrendChart } from '../../src/components/ui/TrendChart';
import { TrendDataPoint } from '../../src/types';

jest.mock('recharts', () => ({
  LineChart: ({ children }: any) => <div data-testid="line-chart">{children}</div>,
  Line: () => <div data-testid="line" />,
  XAxis: () => <div data-testid="x-axis" />,
  YAxis: () => <div data-testid="y-axis" />,
  Tooltip: () => <div data-testid="tooltip" />,
  Legend: () => <div data-testid="legend" />,
  ResponsiveContainer: ({ children }: any) => <div>{children}</div>,
}));

describe('components/ui/TrendChart.tsx', () => {
  const mockData: TrendDataPoint[] = [
    { month: '2024-01', units: 100 },
    { month: '2024-02', units: 120 },
  ];

  it('renders line chart with monthly trend data', () => {
    render(<TrendChart data={mockData} loading={false} />);
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
    expect(screen.getAllByTestId('line')).toHaveLength(1);
  });

  it('shows tooltip and legend on hover', () => {
    render(<TrendChart data={mockData} loading={false} />);
    expect(screen.getByTestId('tooltip')).toBeInTheDocument();
    expect(screen.getByTestId('legend')).toBeInTheDocument();
  });

  it('renders delta badge with correct value', () => {
    render(<TrendChart data={mockData} loading={false} delta="+8%" />);
    expect(screen.getByText('+8%')).toBeInTheDocument();
  });

  it('handles empty data gracefully', () => {
    render(<TrendChart data={[]} loading={false} />);
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
  });
});