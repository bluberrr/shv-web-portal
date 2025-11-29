// lib/api/client.ts
export type ApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type ApiOptions = {
  method?: ApiMethod;
  headers?: Record<string, string>;
  body?: unknown;
  authToken?: string | null;
};

const DEFAULT_HEADERS: Record<string, string> = {
  "Content-Type": "application/json",
};

export async function apiClient<TResponse = unknown>(
  path: string,
  options: ApiOptions = {}
): Promise<TResponse> {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000/api";

  const url = path.startsWith("http") ? path : `${baseUrl}${path}`;

  const headers: Record<string, string> = {
    ...DEFAULT_HEADERS,
    ...(options.headers || {}),
  };

  if (options.authToken) {
    headers.Authorization = `Bearer ${options.authToken}`;
  }

  const res = await fetch(url, {
    method: options.method || "GET",
    headers,
    body:
      options.body && options.method !== "GET"
        ? JSON.stringify(options.body)
        : undefined,
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(
      `[API] Request failed: ${res.status} ${res.statusText} — ${text}`
    );
  }

  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return (await res.json()) as TResponse;
  }

  return (null as unknown) as TResponse;
}
