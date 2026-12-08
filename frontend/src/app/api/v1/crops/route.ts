import { NextRequest, NextResponse } from "next/server";
import { loadDB } from "@/lib/server-store";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const qs = req.nextUrl.searchParams.toString();
  const upstream = await proxyFastApi(`/crops${qs ? `?${qs}` : ""}`, { method: "GET" });
  if (upstream) {
    return NextResponse.json(await upstream.json(), { headers: NO_STORE_HEADERS });
  }

  const store = loadDB();
  const q = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
  const season = (req.nextUrl.searchParams.get("season") || "").trim().toLowerCase();
  const category = (req.nextUrl.searchParams.get("category") || "").trim().toLowerCase();
  const page = Math.max(1, Number(req.nextUrl.searchParams.get("page") || "1"));
  const pageSize = Math.min(100, Math.max(1, Number(req.nextUrl.searchParams.get("page_size") || "50")));

  let items = (Array.isArray(store.crops) ? store.crops : []).filter(
    (c: any) => !c.status || c.status === "published"
  );

  if (q) {
    items = items.filter(
      (c: any) =>
        (c.name_hi || "").toLowerCase().includes(q) ||
        (c.name_en || "").toLowerCase().includes(q)
    );
  }
  if (season && season !== "all") {
    items = items.filter((c: any) =>
      Array.isArray(c.seasons)
        ? c.seasons.map((s: string) => s.toLowerCase()).includes(season)
        : (c.season_en || "").toLowerCase().includes(season)
    );
  }
  if (category && category !== "all") {
    items = items.filter((c: any) => (c.category || "").toLowerCase() === category);
  }

  const total = items.length;
  const paged = items.slice((page - 1) * pageSize, page * pageSize);
  return NextResponse.json({ items: paged, total, page, page_size: pageSize }, { headers: NO_STORE_HEADERS });
}
