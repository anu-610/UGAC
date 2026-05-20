export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || "http://127.0.0.1:8000";

export async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, init);
  const contentType = response.headers.get("content-type") || "";

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${path}`);
  }
  if (!contentType.includes("application/json")) {
    throw new Error(`Expected JSON but received "${contentType || "unknown"}" for ${path}`);
  }

  return response.json() as Promise<T>;
}
