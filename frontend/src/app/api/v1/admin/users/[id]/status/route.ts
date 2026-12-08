import { NextRequest, NextResponse } from "next/server";
import { loadDB } from "@/lib/server-store";
import { getRequestUser, persistUser } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json();
  const authHeader = req.headers.get("authorization") || "";

  const upstream = await proxyFastApi(`/admin/users/${encodeURIComponent(id)}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...(authHeader ? { Authorization: authHeader } : {}),
    },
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
    return NextResponse.json(
      { detail: "प्रशासनिक पहुँच अस्वीकृत (Admin authorization required)" },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const store = loadDB();
  const target = (store.users || []).find(
    (u: any) => String(u._id) === id || String(u.id) === id
  );
  if (!target) {
    return NextResponse.json(
      { detail: "उपयोगकर्ता नहीं मिला (User not found)" },
      { status: 404, headers: NO_STORE_HEADERS }
    );
  }

  target.status = String(body.status || "active");
  target.updated_at = new Date().toISOString();
  await persistUser(target);

  return NextResponse.json(
    {
      status: "success",
      message: `उपयोगकर्ता स्थिति '${target.status}' में परिवर्तित की गई।`,
      user_id: id,
    },
    { headers: NO_STORE_HEADERS }
  );
}
