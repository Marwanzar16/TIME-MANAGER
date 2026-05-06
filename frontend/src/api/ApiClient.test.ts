import { describe, expect, it, vi } from "vitest";
import { ApiClient } from "./ApiClient";

describe("ApiClient", () => {
  it("adds x-csrf-token for unsafe methods", async () => {
    document.cookie = "csrf_token=testcsrf";

    const fetchMock = vi.fn(async (_url: string, init?: RequestInit) => {
      const headers = new Headers(init?.headers);
      expect(headers.get("x-csrf-token")).toBe("testcsrf");
      expect(init?.credentials).toBe("include");
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    });

    globalThis.fetch = fetchMock as any;

    const api = new ApiClient();
    const res = await api.post("/clocks");
    expect(res.ok).toBe(true);
  });
});
