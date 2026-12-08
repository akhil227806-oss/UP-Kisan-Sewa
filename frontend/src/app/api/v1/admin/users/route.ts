import { NextRequest, NextResponse } from "next/server";
import { loadDB, serializePublicUser } from "@/lib/server-store";
import { getRequestUser } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization") || "";
  const qs = req.nextUrl.searchParams.toString();
  const upstream = await proxyFastApi(`/admin/users${qs ? `?${qs}` : ""}`, {
    method: "GET",
    headers: authHeader ? { Authorization: authHeader } : {},
  });
  if (upstream) {
    const data = await upstream.json();
    if (upstream.ok || (upstream.status >= 400 && upstream.status < 500)) {
      return NextResponse.json(data, { status: upstream.status, headers: NO_STORE_HEADERS });
    }
  }

  const user = await getRequestUser(req);
  if (!user || !["super_admin", "admin", "content_admin"].includes(user.role)) {
    return NextResponse.json(
      { detail: "प्रशासनिक पहुँच अस्वीकृत (Admin authorization required)" },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const store = loadDB();
  let users = Array.isArray(store.users) ? [...store.users] : [];
  const q = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
  const district = (req.nextUrl.searchParams.get("district") || "").trim();
  const status = (req.nextUrl.searchParams.get("status") || "").trim();
  const skip = Math.max(0, Number(req.nextUrl.searchParams.get("skip") || "0"));
  const limit = Math.min(200, Math.max(1, Number(req.nextUrl.searchParams.get("limit") || "50")));

  if (district) users = users.filter((u: any) => u.district === district);
  if (status) users = users.filter((u: any) => u.status === status);
  if (q) {
    users = users.filter(
      (u: any) =>
        (u.full_name || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q) ||
        (u.phone || "").toLowerCase().includes(q) ||
        (u.username || "").toLowerCase().includes(q)
    );
  }

  users.sort((a: any, b: any) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
  const total = users.length;
  const paged = users.slice(skip, skip + limit).map(serializePublicUser);

  return NextResponse.json(
    { total, skip, limit, users: paged },
    { headers: NO_STORE_HEADERS }
  );
}
