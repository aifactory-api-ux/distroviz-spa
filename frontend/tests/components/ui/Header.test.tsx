import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest } from '@jest/globals';
import { Header } from '../../src/components/ui/Header';

jest.mock('../../src/hooks/useTheme', () => ({
  useTheme: () => ({ theme: 'light', toggleTheme: jest.fn() }),
}));

describe('components/ui/Header.tsx', () => {
  it('renders logo, subtitle, and theme toggle', () => {
    render(<Header title="DistroViz" subtitle="Dashboard de Distribución" onToggleTheme={jest.fn()} theme="light" />);
    expect(screen.getByText('DistroViz')).toBeInTheDocument();
    expect(screen.getByText('Dashboard de Distribución')).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('applies correct background per theme', () => {
    const { rerender } = render(
      <Header title="DistroViz" subtitle="Dashboard" onToggleTheme={jest.fn()} theme="light" />
    );
    expect(document.querySelector('.bg-light')).toBeInTheDocument();

    rerender(
      <Header title="DistroViz" subtitle="Dashboard" onToggleTheme={jest.fn()} theme="dark" />
    );
    expect(document.querySelector('.bg-dark')).toBeInTheDocument();
  });

  it('theme toggle switches between light and dark', () => {
    const mockToggle = jest.fn();
    render(<Header title="DistroViz" subtitle="Dashboard" onToggleTheme={mockToggle} theme="light" />);
    fireEvent.click(screen.getByRole('button'));
    expect(mockToggle).toHaveBeenCalledTimes(1);
  });

  it('is responsive on mobile and desktop', () => {
    global.innerWidth = 375;
    render(<Header title="DistroViz" subtitle="Dashboard" onToggleTheme={jest.fn()} theme="light" />);
    expect(document.querySelector('.mobile-layout')).toBeInTheDocument();

    global.innerWidth = 1024;
    fireEvent(window, new Event('resize'));
    expect(document.querySelector('.desktop-layout')).toBeInTheDocument();
  });
});