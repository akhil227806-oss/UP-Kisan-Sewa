import { NextRequest, NextResponse } from "next/server";
import { loadDB } from "@/lib/server-store";
import { getRequestUser, persistCollectionUpsert } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi("/admin/videos", {
    method: "GET",
    headers: authHeader ? { Authorization: authHeader } : {},
  });
  if (upstream) {
    const data = await upstream.json();
    if (upstream.ok || (upstream.status >= 400 && upstream.status < 500)) {
      return NextResponse.json(data, { status: upstream.status, headers: NO_STORE_HEADERS });
    }
  }

  const admin = await getRequestUser(req);
  if (!admin || !["super_admin", "admin", "content_admin"].includes(admin.role)) {
    return NextResponse.json({ detail: "Admin access required" }, { status: 403, headers: NO_STORE_HEADERS });
  }
  const store = loadDB();
  const items = Array.isArray(store.videos) && store.videos.length > 0
    ? store.videos
    : Array.isArray(store.training_videos)
    ? store.training_videos
    : [];
  return NextResponse.json({ status: "success", total: items.length, items }, { headers: NO_STORE_HEADERS });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi("/admin/videos", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(authHeader ? { Authorization: authHeader } : {}) },
    body: JSON.stringify(body),
  });
  if (upstream) {
    const data = await upstream.json();
    if (upstream.ok || (upstream.status >= 400 && upstream.status < 500)) {
      return NextResponse.json(data, { status: upstream.status, headers: NO_STORE_HEADERS });
    }
  }

  const admin = await getRequestUser(req);
  if (!admin || !["super_admin", "admin", "content_admin"].includes(admin.role)) {
    return NextResponse.json({ detail: "Admin access required" }, { status: 403, headers: NO_STORE_HEADERS });
  }

  const doc = {
    id: `vid-${Date.now()}`,
    youtube_id: String(body.youtube_id || "").trim(),
    title: String(body.title || "").trim(),
    title_hi: String(body.title_hi || body.title || "").trim(),
    category: String(body.category || "agronomy").trim(),
    category_en: String(body.category_en || body.category || "Agronomy").trim(),
    duration: String(body.duration || "10:00").trim(),
    channel: String(body.channel || "NDUAT Media Cell").trim(),
    source: String(body.source || "MANAGE / NDUAT").trim(),
    description: String(body.description || "").trim(),
    description_en: String(body.description_en || "").trim(),
    status: String(body.status || "published").trim(),
    created_at: new Date().toISOString(),
  };
  await persistCollectionUpsert("videos", "id", doc.id, doc);
  return NextResponse.json({ status: "success", video: doc }, { headers: NO_STORE_HEADERS });
}
