import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest } from '@jest/globals';
import { Select } from '../../src/components/ui/Select';

describe('components/ui/Select.tsx', () => {
  const mockOptions = [
    { label: 'Option A', value: 'A' },
    { label: 'Option B', value: 'B' },
  ];

  it('renders select with label, placeholder, and chevron icon', () => {
    render(
      <Select
        options={mockOptions}
        value=""
        onChange={jest.fn()}
        label="Planta"
        placeholder="Seleccione planta"
      />
    );
    expect(screen.getByText('Planta')).toBeInTheDocument();
    expect(screen.getByText('Seleccione planta')).toBeInTheDocument();
    expect(document.querySelector('[data-icon="chevron"]')).toBeInTheDocument();
  });

  it('calls onChange with selected value', () => {
    const mockChange = jest.fn();
    render(
      <Select
        options={mockOptions}
        value=""
        onChange={mockChange}
      />
    );
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'A' } });
    expect(mockChange).toHaveBeenCalledWith('A');
  });

  it('disables select when disabled prop is true', () => {
    render(
      <Select
        options={mockOptions}
        value=""
        onChange={jest.fn()}
        disabled={true}
      />
    );
    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  it('renders empty state when options are empty', () => {
    render(
      <Select
        options={[]}
        value=""
        onChange={jest.fn()}
        placeholder="No options"
      />
    );
    expect(screen.getByText('No options')).toBeInTheDocument();
  });
});