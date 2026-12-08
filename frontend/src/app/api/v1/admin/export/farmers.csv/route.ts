import { NextRequest, NextResponse } from "next/server";
import { loadDB } from "@/lib/server-store";
import { getRequestUser } from "@/lib/auth-helper";
import { proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

function csvCell(v: any): string {
  const s = String(v ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi("/admin/export/farmers.csv", {
    method: "GET",
    headers: authHeader ? { Authorization: authHeader } : {},
  });
  if (upstream && upstream.ok) {
    const csvText = await upstream.text();
    return new NextResponse(csvText, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="UP_Kisan_Sewa_Farmers.csv"`,
      },
    });
  }

  const admin = await getRequestUser(req);
  if (!admin || !["super_admin", "admin", "content_admin"].includes(admin.role)) {
    return NextResponse.json(
      { detail: "प्रशासनिक पहुँच अस्वीकृत (Admin authorization required)" },
      { status: 403 }
    );
  }

  const store = loadDB();
  const farmers = (store.users || []).filter((u: any) => u.role === "farmer");
  const rows = [
    [
      "Farmer ID",
      "Full Name",
      "Username",
      "Phone Number",
      "Email Address",
      "District",
      "Tehsil",
      "Block",
      "Village",
      "PIN Code",
      "Email Verified",
      "Account Status",
      "Registration Date",
    ].join(","),
    ...farmers.map((f: any) =>
      [
        f._id || "",
        f.full_name || "",
        f.username || "",
        f.phone || "",
        f.email || "",
        f.district || "",
        f.tehsil || "",
        f.block || "",
        f.village || "",
        f.pincode || "",
        f.email_verified ? "YES" : "NO",
        f.status || "active",
        f.created_at || "",
      ]
        .map(csvCell)
        .join(",")
    ),
  ];

  return new NextResponse(rows.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="UP_Kisan_Sewa_Farmers.csv"`,
    },
  });
}
