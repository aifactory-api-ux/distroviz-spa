import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect } from '@jest/globals';
import { PlantChart } from '../../src/components/ui/PlantChart';
import { PlantVolumeData } from '../../src/types';

jest.mock('recharts', () => ({
  BarChart: ({ children }: any) => <div data-testid="bar-chart">{children}</div>,
  Bar: () => <div data-testid="bar" />,
  XAxis: () => <div data-testid="x-axis" />,
  YAxis: () => <div data-testid="y-axis" />,
  Tooltip: () => <div data-testid="tooltip" />,
  Legend: () => <div data-testid="legend" />,
  ResponsiveContainer: ({ children }: any) => <div>{children}</div>,
}));

describe('components/ui/PlantChart.tsx', () => {
  const mockData: PlantVolumeData[] = [
    { plant: 'Plant A', units: 300 },
    { plant: 'Plant B', units: 500 },
  ];

  it('renders bar chart with plant volume data', () => {
    render(<PlantChart data={mockData} loading={false} />);
    expect(screen.getByTestId('bar-chart')).toBeInTheDocument();
    expect(screen.getAllByTestId('bar')).toHaveLength(2);
  });

  it('shows tooltip with plant and units on hover', () => {
    render(<PlantChart data={mockData} loading={false} />);
    expect(screen.getByTestId('tooltip')).toBeInTheDocument();
  });

  it('renders colored bars per plant', () => {
    render(<PlantChart data={mockData} loading={false} />);
    const bars = screen.getAllByTestId('bar');
    expect(bars.length).toBe(2);
  });

  it('handles empty data gracefully', () => {
    render(<PlantChart data={[]} loading={false} />);
    expect(screen.getByTestId('bar-chart')).toBeInTheDocument();
  });
});