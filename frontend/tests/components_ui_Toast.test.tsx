import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { Toast } from '../src/components/ui/Toast';

jest.useFakeTimers();

describe('components/ui/Toast.tsx', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders toast with correct message and variant', () => {
    const mockOnClose = jest.fn();
    render(<Toast message="Toast message" type="error" onClose={mockOnClose} />);
    expect(screen.getByText('Toast message')).toBeInTheDocument();
    expect(screen.getByText('Toast message')).toHaveClass('toast-error');
  });

  it('auto-dismisses after 5 seconds', () => {
    const mockOnClose = jest.fn();
    render(<Toast message="Auto-dismiss" type="info" onClose={mockOnClose} />);
    expect(mockOnClose).not.toHaveBeenCalled();
    jest.advanceTimersByTime(5000);
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when dismissed manually', () => {
    const mockOnClose = jest.fn();
    const { container } = render(<Toast message="Dismiss me" type="success" onClose={mockOnClose} />);
    const closeButton = container.querySelector('[data-testid="toast-close"]');
    if (closeButton) {
      fireEvent.click(closeButton);
    } else {
      fireEvent.click(screen.getByRole('button', { name: /close/i }));
    }
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('renders correct icon for each variant', () => {
    const mockOnClose = jest.fn();
    const { rerender } = render(<Toast message="Test" type="success" onClose={mockOnClose} />);
    expect(document.querySelector('[data-icon="success"]')).toBeInTheDocument();

    rerender(<Toast message="Test" type="error" onClose={mockOnClose} />);
    expect(document.querySelector('[data-icon="error"]')).toBeInTheDocument();

    rerender(<Toast message="Test" type="info" onClose={mockOnClose} />);
    expect(document.querySelector('[data-icon="info"]')).toBeInTheDocument();
  });
});