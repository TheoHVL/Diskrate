/** Base URL of the Diskrate API, read on the server. */
export const API_URL = process.env.API_URL ?? 'http://localhost:3000';

export interface ApiHealth {
  status: 'ok' | 'degraded';
  database: 'up' | 'down';
}

/** Returns the API health, or null when the API cannot be reached. */
export async function fetchApiHealth(): Promise<ApiHealth | null> {
  try {
    const response = await fetch(`${API_URL}/health`, {
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) return null;
    return (await response.json()) as ApiHealth;
  } catch {
    return null;
  }
}
