import { NextRequest, NextResponse } from "next/server";
import { loadDB } from "@/lib/server-store";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const qs = req.nextUrl.searchParams.toString();
  const upstream = await proxyFastApi(`/schemes${qs ? `?${qs}` : ""}`, { method: "GET" });
  if (upstream) {
    return NextResponse.json(await upstream.json(), { headers: NO_STORE_HEADERS });
  }

  const store = loadDB();
  const q = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
  const category = (req.nextUrl.searchParams.get("category") || "").trim().toLowerCase();
  const page = Math.max(1, Number(req.nextUrl.searchParams.get("page") || "1"));
  const pageSize = Math.min(100, Math.max(1, Number(req.nextUrl.searchParams.get("page_size") || "50")));

  let items = (Array.isArray(store.schemes) ? store.schemes : []).filter(
    (s: any) => !s.status || s.status === "published"
  );
  if (q) {
    items = items.filter(
      (s: any) =>
        (s.name_hi || "").toLowerCase().includes(q) ||
        (s.name_en || "").toLowerCase().includes(q)
    );
  }
  if (category && category !== "all") {
    items = items.filter((s: any) => (s.category || "").toLowerCase() === category);
  }

  return NextResponse.json(
    { items: items.slice((page - 1) * pageSize, page * pageSize), total: items.length, page, page_size: pageSize },
    { headers: NO_STORE_HEADERS }
  );
}
