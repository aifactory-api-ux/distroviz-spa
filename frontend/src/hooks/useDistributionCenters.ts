import { useState, useEffect, useCallback } from 'react';
import { DistributionCenter, ApiError } from '../types';

interface UseDistributionCentersReturn {
  centers: DistributionCenter[];
  loading: boolean;
  error: string | null;
  fetchCenters: () => Promise<void>;
}

export function useDistributionCenters(plant?: string): UseDistributionCentersReturn {
  const [centers, setCenters] = useState<DistributionCenter[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCenters = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = plant ? `?plant=${encodeURIComponent(plant)}` : '';
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/distribution-centers${params}`);
      if (!response.ok) {
        const err: ApiError = await response.json();
        throw new Error(err.detail);
      }
      const data = await response.json();
      setCenters(data.centers);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error fetching distribution centers');
    } finally {
      setLoading(false);
    }
  }, [plant]);

  useEffect(() => {
    fetchCenters();
  }, [fetchCenters]);

  return { centers, loading, error, fetchCenters };
}