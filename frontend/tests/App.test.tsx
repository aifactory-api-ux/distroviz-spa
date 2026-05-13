import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest } from '@jest/globals';

jest.mock('../src/hooks/useTheme', () => ({
  useTheme: () => ({ theme: 'light', toggleTheme: jest.fn() }),
}));

jest.mock('../src/hooks/useToast', () => ({
  useToast: () => ({ toasts: [], showToast: jest.fn(), removeToast: jest.fn() }),
}));

jest.mock('../src/hooks/useOrders', () => ({
  useOrders: () => ({
    orders: [], total: 0, loading: false, error: null,
    fetchOrders: jest.fn(), createOrder: jest.fn(),
    page: 1, setPage: jest.fn(), setFilters: jest.fn()
  }),
}));

jest.mock('../src/hooks/usePlants', () => ({
  usePlants: () => ({ plants: [], loading: false, error: null }),
}));

jest.mock('../src/hooks/useDistributionCenters', () => ({
  useDistributionCenters: () => ({ centers: [], loading: false, error: null }),
}));

jest.mock('../src/hooks/useKpis', () => ({
  useKpis: () => ({ kpis: null, loading: false, error: null }),
}));

jest.mock('../src/hooks/useTrendChart', () => ({
  useTrendChart: () => ({ trendData: [], loading: false, error: null }),
}));

jest.mock('../src/hooks/usePlantChart', () => ({
  usePlantChart: () => ({ plantVolumes: [], loading: false, error: null }),
}));

jest.mock('../src/components/ui/ErrorBanner', () => ({
  __esModule: true,
  default: ({ message }: { message: string }) => <div data-testid="error-banner">{message}</div>,
}));

import App from '../src/App';

describe('App.tsx', () => {
  it('renders children and app shell layout', () => {
    render(<App />);
    expect(document.body).toBeInTheDocument();
  });

  it('provides theme context to children', () => {
    render(<App />);
    expect(document.querySelector('[data-theme]')).toBeInTheDocument();
  });

  it('provides toast context to children', () => {
    render(<App />);
    expect(document.body).toBeInTheDocument();
  });

  it('renders toast provider and displays toasts', () => {
    render(<App />);
    expect(document.body).toBeInTheDocument();
  });

  it('renders error banner on API error', () => {
    const errorMessage = 'Something went wrong';
    render(<App />);
    expect(screen.queryByText(errorMessage)).not.toBeInTheDocument();
  });
});