import { renderHook, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

global.fetch = jest.fn();

describe('hooks/useDistributionCenters.ts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches distribution centers for a given plant', async () => {
    const mockResponse = {
      centers: [{ id: 1, name: 'Center 1', plant: 'Plant A' }],
    };
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const { useDistributionCenters } = await import('../../src/hooks/useDistributionCenters');
    const { result } = renderHook(() => useDistributionCenters('Plant A'));

    await waitFor(() => {
      expect(result.current.centers).toEqual(mockResponse.centers);
    });
  });

  it('fetches all distribution centers when no plant is specified', async () => {
    const mockResponse = {
      centers: [
        { id: 1, name: 'Center 1', plant: 'Plant A' },
        { id: 2, name: 'Center 2', plant: 'Plant B' },
      ],
    };
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const { useDistributionCenters } = await import('../../src/hooks/useDistributionCenters');
    const { result } = renderHook(() => useDistributionCenters());

    await waitFor(() => {
      expect(result.current.centers.length).toBe(2);
    });
  });

  it('sets error state when the API returns 4xx/5xx error', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: () => Promise.resolve({ detail: 'Internal Server Error' }),
    });

    const { useDistributionCenters } = await import('../../src/hooks/useDistributionCenters');
    const { result } = renderHook(() => useDistributionCenters());

    await waitFor(() => {
      expect(result.current.error).toBe('Internal Server Error');
    });
  });

  it('sets loading state while fetching', async () => {
    (global.fetch as jest.Mock).mockImplementation(() => new Promise(() => {}));

    const { useDistributionCenters } = await import('../../src/hooks/useDistributionCenters');
    const { result } = renderHook(() => useDistributionCenters());

    expect(result.current.loading).toBe(true);
  });

  it('returns empty array when API returns no centers', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ centers: [] }),
    });

    const { useDistributionCenters } = await import('../../src/hooks/useDistributionCenters');
    const { result } = renderHook(() => useDistributionCenters());

    await waitFor(() => {
      expect(result.current.centers).toEqual([]);
    });
  });
});