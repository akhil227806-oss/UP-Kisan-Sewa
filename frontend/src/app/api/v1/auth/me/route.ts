import { NextRequest, NextResponse } from "next/server";
import { serializePublicUser } from "@/lib/server-store";
import { getRequestUser } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader) {
    return NextResponse.json(
      { detail: "लॉगिन टोकन आवश्यक है (Authentication token required)" },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const upstream = await proxyFastApi("/auth/me", {
    method: "GET",
    headers: { Authorization: authHeader },
  });
  if (upstream) {
    const data = await upstream.json();
    if (upstream.ok || (upstream.status >= 400 && upstream.status < 500)) {
      return NextResponse.json(data, { status: upstream.status, headers: NO_STORE_HEADERS });
    }
  }

  const user = await getRequestUser(req);
  if (!user) {
    return NextResponse.json(
      { detail: "अमान्य अथवा समाप्त हुआ सत्र टोकन (Invalid or expired session token)" },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json(serializePublicUser(user), { headers: NO_STORE_HEADERS });
}
