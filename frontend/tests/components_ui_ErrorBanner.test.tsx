import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest } from '@jest/globals';
import { ErrorBanner } from '../src/components/ui/ErrorBanner';

describe('components/ui/ErrorBanner.tsx', () => {
  it('renders error message from ApiError', () => {
    render(<ErrorBanner message="API is down" onRetry={jest.fn()} />);
    expect(screen.getByText('API is down')).toBeInTheDocument();
  });

  it('renders retry button', () => {
    render(<ErrorBanner message="Error" onRetry={jest.fn()} />);
    expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument();
  });

  it('calls onRetry when retry button is clicked', () => {
    const mockRetry = jest.fn();
    render(<ErrorBanner message="Error" onRetry={mockRetry} />);
    fireEvent.click(screen.getByRole('button', { name: /retry/i }));
    expect(mockRetry).toHaveBeenCalledTimes(1);
  });

  it('does not render retry button if onRetry is not provided', () => {
    render(<ErrorBanner message="Error" />);
    expect(screen.queryByRole('button', { name: /retry/i })).not.toBeInTheDocument();
  });
});