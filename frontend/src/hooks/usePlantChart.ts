import { useState, useEffect, useCallback } from 'react';
import { PlantVolumeData, OrderStatus, ApiError } from '../types';

interface PlantChartFilters {
  plant?: string;
  status?: OrderStatus | '';
}

interface UsePlantChartReturn {
  plantVolumes: PlantVolumeData[];
  loading: boolean;
  error: string | null;
  fetchPlantVolumes: () => Promise<void>;
}

export function usePlantChart(period: string = 'week', filters: PlantChartFilters = {}): UsePlantChartReturn {
  const [plantVolumes, setPlantVolumes] = useState<PlantVolumeData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPlantVolumes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.append('period', period);
      if (filters.plant) params.append('plant', filters.plant);

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/plant-volumes?${params}`);
      if (!response.ok) {
        const err: ApiError = await response.json();
        throw new Error(err.detail);
      }
      const data = await response.json();
      setPlantVolumes(data.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error fetching plant volumes');
    } finally {
      setLoading(false);
    }
  }, [period, filters.plant]);

  useEffect(() => {
    fetchPlantVolumes();
  }, [fetchPlantVolumes]);

  return { plantVolumes, loading, error, fetchPlantVolumes };
}