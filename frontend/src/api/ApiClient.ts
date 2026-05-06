export type ApiError = { error: string; status?: number; details?: unknown };

function getCookieValue(name: string) {
  const raw = document.cookie || "";
  const parts = raw.split(";").map((p) => p.trim());
  for (const p of parts) {
    if (!p) continue;
    const idx = p.indexOf("=");
    if (idx < 0) continue;
    const key = p.slice(0, idx);
    const val = p.slice(idx + 1);
    if (key === name) return decodeURIComponent(val);
  }
  return null;
}

export class ApiClient {
  async request(path: string, opts: RequestInit = {}) {
    const headers = new Headers(opts.headers);
    if (!headers.has("Content-Type") && opts.body) headers.set("Content-Type", "application/json");

    const method = String(opts.method || "GET").toUpperCase();
    const unsafe = method !== "GET" && method !== "HEAD" && method !== "OPTIONS";
    if (unsafe) {
      const csrf = getCookieValue("csrf_token");
      if (csrf) headers.set("x-csrf-token", csrf);
    }

    const res = await fetch(`/api${path}`, { ...opts, headers, credentials: "include" });
    const text = await res.text();
    const json = text ? JSON.parse(text) : null;
    if (!res.ok) throw (json || { error: "request_failed", status: res.status }) as ApiError;
    return json;
  }

  get(path: string) {
    return this.request(path, { method: "GET" });
  }

  post(path: string, body?: unknown) {
    return this.request(path, { method: "POST", body: body === undefined ? undefined : JSON.stringify(body) });
  }

  put(path: string, body?: unknown) {
    return this.request(path, { method: "PUT", body: body === undefined ? undefined : JSON.stringify(body) });
  }

  delete(path: string) {
    return this.request(path, { method: "DELETE" });
  }
}
