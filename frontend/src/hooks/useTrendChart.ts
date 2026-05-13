import { useState, useEffect, useCallback } from 'react';
import { TrendDataPoint, OrderStatus, ApiError } from '../types';

interface TrendFilters {
  plant?: string;
  status?: OrderStatus | '';
}

interface UseTrendChartReturn {
  trendData: TrendDataPoint[];
  loading: boolean;
  error: string | null;
  fetchTrendData: () => Promise<void>;
}

export function useTrendChart(filters: TrendFilters = {}): UseTrendChartReturn {
  const [trendData, setTrendData] = useState<TrendDataPoint[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTrendData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filters.plant) params.append('plant', filters.plant);

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/trends?${params}`);
      if (!response.ok) {
        const err: ApiError = await response.json();
        throw new Error(err.detail);
      }
      const data = await response.json();
      setTrendData(data.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error fetching trend data');
    } finally {
      setLoading(false);
    }
  }, [filters.plant]);

  useEffect(() => {
    fetchTrendData();
  }, [fetchTrendData]);

  return { trendData, loading, error, fetchTrendData };
}