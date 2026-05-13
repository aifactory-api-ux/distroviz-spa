import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest } from '@jest/globals';
import { FilterBar } from '../../src/components/ui/FilterBar';
import { Plant } from '../../src/types';

describe('components/ui/FilterBar.tsx', () => {
  const mockPlants: Plant[] = [
    { id: 1, name: 'Plant A' },
    { id: 2, name: 'Plant B' },
  ];

  it('renders two selects with dynamic options', () => {
    render(
      <FilterBar
        plants={mockPlants}
        selectedPlant=""
        onPlantChange={jest.fn()}
        orderStatus=""
        onStatusChange={jest.fn()}
      />
    );
    expect(screen.getAllByRole('combobox')).toHaveLength(2);
  });

  it('shows badge with last update timestamp', () => {
    render(
      <FilterBar
        plants={mockPlants}
        selectedPlant=""
        onPlantChange={jest.fn()}
        orderStatus=""
        onStatusChange={jest.fn()}
        lastUpdate="2024-06-01T12:00:00Z"
      />
    );
    expect(screen.getByText(/actualizado/i)).toBeInTheDocument();
  });

  it('selecting a plant triggers filter callback', () => {
    const mockPlantChange = jest.fn();
    render(
      <FilterBar
        plants={mockPlants}
        selectedPlant=""
        onPlantChange={mockPlantChange}
        orderStatus=""
        onStatusChange={jest.fn()}
      />
    );
    fireEvent.change(screen.getAllByRole('combobox')[0], { target: { value: 'Plant A' } });
    expect(mockPlantChange).toHaveBeenCalledWith('Plant A');
  });

  it('handles empty options gracefully', () => {
    render(
      <FilterBar
        plants={[]}
        selectedPlant=""
        onPlantChange={jest.fn()}
        orderStatus=""
        onStatusChange={jest.fn()}
      />
    );
    expect(screen.getAllByRole('combobox')[0]).toBeDisabled();
  });
});