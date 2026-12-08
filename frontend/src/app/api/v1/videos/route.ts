import { NextRequest, NextResponse } from "next/server";
import { loadDB } from "@/lib/server-store";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const qs = req.nextUrl.searchParams.toString();
  const upstream = await proxyFastApi(`/videos${qs ? `?${qs}` : ""}`, { method: "GET" });
  if (upstream) {
    return NextResponse.json(await upstream.json(), { headers: NO_STORE_HEADERS });
  }

  const store = loadDB();
  const limit = Math.min(100, Math.max(1, Number(req.nextUrl.searchParams.get("limit") || "100")));
  const category = (req.nextUrl.searchParams.get("category") || "").trim().toLowerCase();
  const q = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();

  let items = (Array.isArray(store.videos) && store.videos.length > 0
    ? store.videos
    : Array.isArray(store.training_videos)
    ? store.training_videos
    : []
  ).filter((v: any) => !v.status || v.status === "published");

  if (category && category !== "all") {
    items = items.filter(
      (v: any) =>
        (v.category || "").toLowerCase().includes(category) ||
        (v.category_en || "").toLowerCase().includes(category)
    );
  }
  if (q) {
    items = items.filter(
      (v: any) =>
        (v.title || "").toLowerCase().includes(q) ||
        (v.title_hi || "").toLowerCase().includes(q) ||
        (v.description || "").toLowerCase().includes(q)
    );
  }

  return NextResponse.json(items.slice(0, limit), { headers: NO_STORE_HEADERS });
}
