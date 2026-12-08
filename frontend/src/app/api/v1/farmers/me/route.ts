import { NextRequest, NextResponse } from "next/server";
import { serializePublicUser } from "@/lib/server-store";
import { getRequestUser, persistUser } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi("/farmers/me", {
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
  if (!user) {
    return NextResponse.json(
      { detail: "लॉगिन टोकन आवश्यक है (Unauthorized)" },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }
  return NextResponse.json(serializePublicUser(user), { headers: NO_STORE_HEADERS });
}

export async function PATCH(req: NextRequest) {
  const body = await req.json();
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi("/farmers/me", {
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

  const user = await getRequestUser(req);
  if (!user) {
    return NextResponse.json(
      { detail: "लॉगिन आवश्यक है (Authentication required)" },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const editableFields = [
    "full_name",
    "phone",
    "district",
    "tehsil",
    "block",
    "village",
    "post_office",
    "pincode",
  ];
  for (const field of editableFields) {
    if (typeof body[field] === "string" && body[field].trim()) {
      user[field] = body[field].trim();
    }
  }
  user.updated_at = new Date().toISOString();
  await persistUser(user);

  return NextResponse.json(
    {
      status: "success",
      message: "प्रोफ़ाइल सफलतापूर्वक अपडेट की गई (Profile updated successfully)",
      user: serializePublicUser(user),
    },
    { headers: NO_STORE_HEADERS }
  );
}
