import { OrderStatus } from '../types';

export function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

export function formatNumber(value: number): string {
  return value.toLocaleString('es-ES');
}

export function formatStatus(status: OrderStatus): string {
  const labels: Record<OrderStatus, string> = {
    delivered: 'Entregada',
    in_transit: 'En tránsito',
    pending: 'Pendiente',
    cancelled: 'Cancelada'
  };
  return labels[status] || status;
}

export function formatDelta(delta: number, isPercentage: boolean = true): string {
  const sign = delta >= 0 ? '+' : '';
  if (isPercentage) {
    return `${sign}${delta.toFixed(1)}%`;
  }
  return `${sign}${delta}`;
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Hace un momento';
  if (diffMins < 60) return `Hace ${diffMins} min`;
  if (diffHours < 24) return `Hace ${diffHours} h`;
  if (diffDays < 7) return `Hace ${diffDays} d`;
  return formatDate(dateStr);
}