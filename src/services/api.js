export const API = import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1";

export async function apiGet(path) {
  const res = await fetch(`${API}${path}`);
  if (!res.ok) {
    throw new Error(`GET ${path} - Status ${res.status}`);
  }
  return await res.json();
}

