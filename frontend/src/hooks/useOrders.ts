import { useState, useEffect, useCallback } from 'react';
import { Order, OrderCreate, OrderStatus, ApiError } from '../types';

interface OrderFilters {
  plant?: string;
  status?: OrderStatus | '';
}

interface UseOrdersReturn {
  orders: Order[];
  total: number;
  loading: boolean;
  creating: boolean;
  error: string | null;
  fetchOrders: () => Promise<void>;
  createOrder: (data: OrderCreate) => Promise<void>;
  updateOrder: (id: number, data: OrderCreate) => Promise<void>;
  deleteOrder: (id: number) => Promise<void>;
  page: number;
  pageSize: number;
  setPage: (page: number) => void;
  setFilters: (filters: OrderFilters) => void;
  filters: OrderFilters;
}

export function useOrders(filters: OrderFilters = {}): UseOrdersReturn {
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [currentFilters, setCurrentFilters] = useState<OrderFilters>(filters);
  const [creating, setCreating] = useState(false);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (currentFilters.plant) params.append('plant', currentFilters.plant);
      if (currentFilters.status) params.append('status', currentFilters.status);
      params.append('page', page.toString());
      params.append('page_size', pageSize.toString());

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/orders?${params}`);
      if (!response.ok) {
        const err: ApiError = await response.json();
        throw new Error(err.detail);
      }
      const data = await response.json();
      setOrders(data.orders);
      setTotal(data.total);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error fetching orders');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, currentFilters]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const createOrder = useCallback(async (data: OrderCreate) => {
    setCreating(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) {
        const err: ApiError = await response.json();
        throw new Error(err.detail);
      }
      await fetchOrders();
    } finally {
      setCreating(false);
    }
  }, [fetchOrders]);

  const updateOrder = useCallback(async (id: number, data: OrderCreate) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/orders/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      const err: ApiError = await response.json();
      throw new Error(err.detail);
    }
  }, []);

  const deleteOrder = useCallback(async (id: number) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/orders/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) {
      const err: ApiError = await response.json();
      throw new Error(err.detail);
    }
  }, []);

  const setFilters = useCallback((newFilters: OrderFilters) => {
    setCurrentFilters(newFilters);
    setPage(1);
  }, []);

  return {
    orders,
    total,
    loading,
    creating,
    error,
    fetchOrders,
    createOrder,
    updateOrder,
    deleteOrder,
    page,
    pageSize,
    setPage,
    setFilters,
    filters: currentFilters
  };
}