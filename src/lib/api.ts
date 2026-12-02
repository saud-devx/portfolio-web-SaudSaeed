export const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:4000";

const DEFAULT_TIMEOUT_MS = 8000;

/**
 * Fetches JSON from the portfolio backend with a bounded timeout and status check.
 */
export async function apiFetch<T>(
  path: string,
  init?: RequestInit & { timeoutMs?: number }
): Promise<T> {
  const { timeoutMs = DEFAULT_TIMEOUT_MS, ...fetchInit } = init || {};
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...fetchInit,
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`Request failed (${res.status})`);
    }

    return (await res.json()) as T;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
