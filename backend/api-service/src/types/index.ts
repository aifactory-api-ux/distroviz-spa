export type OrderStatus = 'delivered' | 'in_transit' | 'pending' | 'cancelled';

export interface Order {
  id: number;
  plant: string;
  destination_center: string;
  quantity: number;
  status: OrderStatus;
  dispatch_date: string;
  delivery_date?: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderCreate {
  plant: string;
  destination_center: string;
  quantity: number;
  status: OrderStatus;
  dispatch_date: string;
  delivery_date?: string | null;
}

export interface Plant {
  id: number;
  name: string;
}

export interface DistributionCenter {
  id: number;
  name: string;
  plant: string;
}

export interface KpiMetrics {
  dispatched_units: number;
  completed_orders: number;
  avg_lead_time_days: number;
  fulfillment_rate: number;
  dispatched_units_delta: number;
  completed_orders_delta: number;
  avg_lead_time_delta: number;
  fulfillment_rate_delta: number;
}

export interface TrendDataPoint {
  month: string;
  units: number;
}

export interface PlantVolumeData {
  plant: string;
  units: number;
}

export interface ApiError {
  detail: string;
}
