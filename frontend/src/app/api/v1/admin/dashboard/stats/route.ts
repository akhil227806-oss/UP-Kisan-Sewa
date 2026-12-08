import { NextRequest, NextResponse } from "next/server";
import { loadDB, serializePublicUser } from "@/lib/server-store";
import { getRequestUser } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi("/admin/dashboard/stats", {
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
  const users = Array.isArray(store.users) ? store.users : [];
  const districtBreakdown: Record<string, number> = {};
  for (const u of users) {
    const dist = u.district || "अन्य (Other)";
    districtBreakdown[dist] = (districtBreakdown[dist] || 0) + 1;
  }

  const sortedRecent = [...users]
    .sort((a: any, b: any) => String(b.created_at || "").localeCompare(String(a.created_at || "")))
    .slice(0, 5)
    .map(serializePublicUser);

  const visitorDoc = (store.site_stats || []).find((s: any) => s._id === "visitors");

  return NextResponse.json(
    {
      status: "success",
      metrics: {
        total_registered_users: users.length,
        total_farmers: users.filter((u: any) => u.role === "farmer").length,
        verified_users: users.filter((u: any) => u.email_verified).length,
        unverified_users: users.filter((u: any) => !u.email_verified).length,
        active_users: users.filter((u: any) => (u.status || "active") === "active").length,
        pending_users: users.filter((u: any) => u.status === "pending_verification").length,
        total_admins: users.filter((u: any) =>
          ["super_admin", "admin", "content_admin"].includes(u.role)
        ).length,
        total_visitors: visitorDoc ? Number(visitorDoc.count || 0) : 0,
      },
      district_breakdown: districtBreakdown,
      recent_registrations: sortedRecent,
    },
    { headers: NO_STORE_HEADERS }
  );
}
