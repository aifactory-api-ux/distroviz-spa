const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:23001';

class ApiError extends Error {
  status: number;
  detail?: string;

  constructor(message: string, status: number, detail?: string) {
    super(message);
    this.status = status;
    this.detail = detail;
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let detail: string | undefined;
    try {
      const errorData = await response.json();
      detail = errorData.detail;
    } catch {}
    throw new ApiError(
      `API Error: ${response.status}`,
      response.status,
      detail
    );
  }
  return response.json();
}

async function fetchWithError(url: string, options?: RequestInit): Promise<Response> {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers
    }
  });
  return response;
}

export const api = {
  async get<T>(path: string): Promise<T> {
    const response = await fetchWithError(`${API_BASE_URL}${path}`);
    return handleResponse<T>(response);
  },

  async post<T>(path: string, data: unknown): Promise<T> {
    const response = await fetchWithError(`${API_BASE_URL}${path}`, {
      method: 'POST',
      body: JSON.stringify(data)
    });
    return handleResponse<T>(response);
  },

  async put<T>(path: string, data: unknown): Promise<T> {
    const response = await fetchWithError(`${API_BASE_URL}${path}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
    return handleResponse<T>(response);
  },

  async delete(path: string): Promise<void> {
    const response = await fetchWithError(`${API_BASE_URL}${path}`, {
      method: 'DELETE'
    });
    if (!response.ok) {
      throw new ApiError(`Delete failed: ${response.status}`, response.status);
    }
  }
};

export { ApiError };