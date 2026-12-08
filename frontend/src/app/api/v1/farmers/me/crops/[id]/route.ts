import { NextRequest, NextResponse } from "next/server";
import { getRequestUser, removeFromCollection } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi(`/farmers/me/crops/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: authHeader ? { Authorization: authHeader } : {},
  });
  if (upstream) {
    const data = await upstream.json();
    if (upstream.ok || (upstream.status >= 400 && upstream.status < 500)) {
      return NextResponse.json(data, { status: upstream.status, headers: NO_STORE_HEADERS });
    }
  }

  const user = await getRequestUser(req);
  if (!user) {
    return NextResponse.json({ detail: "Unauthorized" }, { status: 401, headers: NO_STORE_HEADERS });
  }

  await removeFromCollection("farmer_crops", "id", id);
  return NextResponse.json(
    { status: "success", message: "फसल हटा दी गई" },
    { headers: NO_STORE_HEADERS }
  );
}
