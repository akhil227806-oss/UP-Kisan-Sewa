import { NextRequest, NextResponse } from "next/server";
import { loadDB } from "@/lib/server-store";
import { getRequestUser, persistCollectionUpsert } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi("/admin/schemes", {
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
  const items = Array.isArray(store.schemes) ? store.schemes : [];
  return NextResponse.json({ status: "success", total: items.length, items }, { headers: NO_STORE_HEADERS });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi("/admin/schemes", {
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
    _id: `sch-${Date.now()}`,
    name_hi: String(body.name_hi || "").trim(),
    name_en: String(body.name_en || "").trim(),
    slug,
    level: String(body.level || "central").trim(),
    category: String(body.category || "subsidy").trim(),
    benefit: String(body.benefit || "").trim(),
    official_url: String(body.official_url || "").trim(),
    verified_source: String(body.verified_source || "UP Agriculture").trim(),
    status: "active",
    created_at: new Date().toISOString(),
  };
  await persistCollectionUpsert("schemes", "slug", slug, doc);
  return NextResponse.json({ status: "success", scheme: doc }, { headers: NO_STORE_HEADERS });
}
