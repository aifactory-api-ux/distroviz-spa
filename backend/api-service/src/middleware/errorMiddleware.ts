import { Request, Response, NextFunction } from 'express';

const tokens = {
  colors: {
    danger: '#DC2626',
    danger_light: '#FEE2E2',
  },
};

export function errorHandler(
  err: { detail?: string; message?: string },
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error('Error:', err);

  const statusCode = err.detail === 'Not found' ? 404 : 500;
  const message = err.detail || err.message || 'Internal server error';

  res.status(statusCode).json({
    detail: message,
  });
}
