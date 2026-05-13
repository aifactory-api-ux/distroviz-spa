import { useState, useEffect, useCallback } from 'react';
import { Plant, ApiError } from '../types';

interface UsePlantsReturn {
  plants: Plant[];
  loading: boolean;
  error: string | null;
  fetchPlants: () => Promise<void>;
}

export function usePlants(): UsePlantsReturn {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPlants = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/plants`);
      if (!response.ok) {
        const err: ApiError = await response.json();
        throw new Error(err.detail);
      }
      const data = await response.json();
      setPlants(data.plants);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error fetching plants');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPlants();
  }, [fetchPlants]);

  return { plants, loading, error, fetchPlants };
}