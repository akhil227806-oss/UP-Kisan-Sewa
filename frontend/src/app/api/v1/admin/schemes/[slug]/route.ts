import { NextRequest, NextResponse } from "next/server";
import { getRequestUser, removeFromCollection } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi(`/admin/schemes/${encodeURIComponent(slug)}`, {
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
  await removeFromCollection("schemes", "slug", slug);
  return NextResponse.json({ status: "success", message: `योजना '${slug}' हटाई गई।` }, { headers: NO_STORE_HEADERS });
}
