import { NextRequest, NextResponse } from "next/server";
import { loadDB } from "@/lib/server-store";
import { getRequestUser, persistCollectionUpsert } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi("/admin/crops", {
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
  const items = Array.isArray(store.crops) ? store.crops : [];
  return NextResponse.json({ status: "success", total: items.length, items }, { headers: NO_STORE_HEADERS });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi("/admin/crops", {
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

  const slug = String(body.slug || "").trim().toLowerCase();
  const doc = {
    _id: `crop-${Date.now()}`,
    name_hi: String(body.name_hi || "").trim(),
    name_en: String(body.name_en || "").trim(),
    slug,
    season_hi: String(body.season_hi || "").trim(),
    season_en: String(body.season_en || "").trim(),
    seasons: Array.isArray(body.seasons)
      ? body.seasons
      : [String(body.season_en || "rabi").toLowerCase().split(" ")[0]],
    varieties: String(body.varieties || "").trim(),
    source: String(body.source || "NDUAT / Krishi Gyan Manjusha").trim(),
    status: "published",
    created_at: new Date().toISOString(),
  };
  await persistCollectionUpsert("crops", "slug", slug, doc);
  return NextResponse.json({ status: "success", crop: doc }, { headers: NO_STORE_HEADERS });
}
