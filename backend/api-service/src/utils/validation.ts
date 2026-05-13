import { ApiError } from './errorHandler';

const VALID_STATUSES = ['delivered', 'in_transit', 'pending', 'cancelled'];

export function validateOrderCreate(data: {
  plant?: string;
  destination_center?: string;
  quantity?: number;
  status?: string;
  dispatch_date?: string;
}): void {
  const errors: string[] = [];

  if (!data.plant) {
    errors.push('plant is required');
  }
  if (!data.destination_center) {
    errors.push('destination_center is required');
  }
  if (data.quantity === undefined || data.quantity === null) {
    errors.push('quantity is required');
  }
  if (!data.status) {
    errors.push('status is required');
  }
  if (!data.dispatch_date) {
    errors.push('dispatch_date is required');
  }

  if (data.status && !VALID_STATUSES.includes(data.status)) {
    errors.push(`status must be one of: ${VALID_STATUSES.join(', ')}`);
  }

  if (errors.length > 0) {
    throw new ApiError(400, errors.join('; '));
  }
}
