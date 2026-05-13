export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public override message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export function handleApiError(error: unknown): { detail: string } {
  if (error instanceof ApiError) {
    return { detail: error.message };
  }
  if (error instanceof Error) {
    return { detail: error.message };
  }
  return { detail: 'Internal server error' };
}
