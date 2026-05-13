import { useState, useEffect, useCallback } from 'react';
import { KpiMetrics, OrderStatus, ApiError } from '../types';

interface KpiFilters {
  plant?: string;
  status?: OrderStatus | '';
}

interface UseKpisReturn {
  kpis: KpiMetrics | null;
  loading: boolean;
  error: string | null;
  fetchKpis: () => Promise<void>;
}

export function useKpis(filters: KpiFilters = {}): UseKpisReturn {
  const [kpis, setKpis] = useState<KpiMetrics | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchKpis = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filters.plant) params.append('plant', filters.plant);
      if (filters.status) params.append('status', filters.status);

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/kpis?${params}`);
      if (!response.ok) {
        const err: ApiError = await response.json();
        throw new Error(err.detail);
      }
      const data: KpiMetrics = await response.json();
      if (!data.dispatched_units && !data.completed_orders && !data.fulfillment_rate) {
        throw new Error('Invalid KPI data: missing required fields');
      }
      setKpis(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error fetching KPIs');
    } finally {
      setLoading(false);
    }
  }, [filters.plant, filters.status]);

  useEffect(() => {
    fetchKpis();
  }, [fetchKpis]);

  return { kpis, loading, error, fetchKpis };
}