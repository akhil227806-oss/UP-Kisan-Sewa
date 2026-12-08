import { NextRequest, NextResponse } from "next/server";
import { loadDB } from "@/lib/server-store";
import { getRequestUser, persistCollectionUpsert, removeFromCollection } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json();
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi(`/admin/videos/${encodeURIComponent(id)}`, {
    method: "PUT",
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
  const store = loadDB();
  const list = Array.isArray(store.videos) && store.videos.length > 0 ? store.videos : store.training_videos || [];
  const existing = list.find((v: any) => String(v.id || v._id) === id);
  if (!existing) {
    return NextResponse.json({ detail: "Video not found" }, { status: 404, headers: NO_STORE_HEADERS });
  }
  const updated = { ...existing, ...body, id };
  await persistCollectionUpsert("videos", "id", id, updated);
  return NextResponse.json({ status: "success", video: updated }, { headers: NO_STORE_HEADERS });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi(`/admin/videos/${encodeURIComponent(id)}`, {
    method: "DELETE",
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
  await removeFromCollection("videos", "id", id);
  return NextResponse.json({ status: "success", message: `वीडियो ${id} हटाया गया।` }, { headers: NO_STORE_HEADERS });
}
