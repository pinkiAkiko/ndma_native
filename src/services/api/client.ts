import { API_CONFIG } from '@/constants/api';

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Generic GET request against the Drupal backend.
// When USE_MOCK is true this function is never called — each service returns
// mock data directly. When USE_MOCK is false, every service uses this client.
export async function apiGet<T>(
  endpoint: string,
  params?: Record<string, string>,
): Promise<T> {
  const url = new URL(`${API_CONFIG.BASE_URL}${endpoint}`);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, value);
    }
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);

  try {
    const response = await fetch(url.toString(), {
      headers: { ...API_CONFIG.DRUPAL_JSONAPI_HEADERS },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new ApiError(response.status, `HTTP ${response.status}: ${response.statusText}`);
    }

    return (await response.json()) as T;
  } finally {
    clearTimeout(timeoutId);
  }
}

// JSON:API write operations (POST/PATCH/DELETE) require a CSRF token —
// Drupal issues a fresh one per request via a plain-text GET endpoint.
async function fetchCsrfToken(): Promise<string> {
  const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CSRF_TOKEN}`);
  if (!response.ok) {
    throw new ApiError(response.status, `Failed to fetch CSRF token: HTTP ${response.status}`);
  }
  return (await response.text()).trim();
}

export async function apiPost<T>(endpoint: string, body: unknown): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);

  try {
    const csrfToken = await fetchCsrfToken();
    const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { ...API_CONFIG.DRUPAL_JSONAPI_HEADERS, 'X-CSRF-Token': csrfToken },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new ApiError(response.status, `HTTP ${response.status}: ${response.statusText}`);
    }

    return (await response.json()) as T;
  } finally {
    clearTimeout(timeoutId);
  }
}

// Simulate realistic network latency in mock mode so components behave
// the same as with a real API (loading states are exercised).
export function mockDelay(ms = 600): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
