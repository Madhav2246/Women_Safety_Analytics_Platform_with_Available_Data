const rawApiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim()

function getDefaultApiBaseUrl(): string {
  if (typeof window === "undefined") {
    return "http://localhost:8000"
  }

  const { hostname, origin } = window.location
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return "http://localhost:8000"
  }

  return origin
}

export const API_BASE_URL = rawApiBaseUrl
  ? rawApiBaseUrl.replace(/\/+$/, "")
  : getDefaultApiBaseUrl()

export function apiUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  return `${API_BASE_URL}${normalizedPath}`
}
