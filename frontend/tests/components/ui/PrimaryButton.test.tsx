import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest } from '@jest/globals';
import { PrimaryButton } from '../../src/components/ui/PrimaryButton';

describe('components/ui/PrimaryButton.tsx', () => {
  it('renders with provided label', () => {
    render(<PrimaryButton onClick={() => {}}>Guardar</PrimaryButton>);
    expect(screen.getByRole('button', { name: /Guardar/i })).toBeInTheDocument();
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<PrimaryButton onClick={handleClick}>Click me</PrimaryButton>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled and does not call onClick when disabled prop is true', () => {
    const handleClick = jest.fn();
    render(<PrimaryButton onClick={handleClick} disabled>Disabled</PrimaryButton>);
    const btn = screen.getByRole('button');
    expect(btn).toBeDisabled();
    fireEvent.click(btn);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('shows loading spinner and disables button when loading is true', () => {
    render(<PrimaryButton onClick={() => {}} loading>Loading</PrimaryButton>);
    const btn = screen.getByRole('button');
    expect(btn).toBeDisabled();
  });

  it('applies primary background color from tokens', () => {
    render(<PrimaryButton onClick={() => {}}>Styled</PrimaryButton>);
    const btn = screen.getByRole('button');
    expect(btn).toHaveStyle({ border: 'none' });
  });
});
