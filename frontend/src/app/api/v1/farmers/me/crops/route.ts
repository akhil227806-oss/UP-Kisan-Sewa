import { NextRequest, NextResponse } from "next/server";
import { loadDB } from "@/lib/server-store";
import { getRequestUser, persistCollectionUpsert } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi("/farmers/me/crops", {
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

  const store = loadDB();
  const userId = String(user._id);
  const all = Array.isArray(store.farmer_crops) ? store.farmer_crops : [];
  let crops = all.filter(
    (c: any) => String(c.user_id) === userId || c.email?.toLowerCase() === user.email?.toLowerCase()
  );

  if (crops.length === 0) {
    const starter = [
      {
        id: `c_${userId.slice(-4)}_1`,
        user_id: userId,
        email: user.email,
        name: "गेहूँ (DBW 187 / करण वंदना)",
        season: "रबी 2025-26",
        area: "2.5 एकड़",
        sowingDate: "2025-11-20",
        stage: "दाना पकने की अवस्था",
        slug: "gehu-sample",
      },
      {
        id: `c_${userId.slice(-4)}_2`,
        user_id: userId,
        email: user.email,
        name: "सरसों (NDR 8501)",
        season: "रबी 2025-26",
        area: "1.0 एकड़",
        sowingDate: "2025-10-10",
        stage: "कटाई योग्य / पक्व अवस्था",
        slug: "sarson-sample",
      },
    ];
    for (const c of starter) {
      await persistCollectionUpsert("farmer_crops", "id", c.id, c);
    }
    crops = starter;
  }

  return NextResponse.json(crops, { headers: NO_STORE_HEADERS });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi("/farmers/me/crops", {
    method: "POST",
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
      { detail: "लॉगिन टोकन आवश्यक है (Unauthorized)" },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const cropDoc = {
    id: `c_${Date.now()}`,
    user_id: String(user._id),
    email: user.email,
    name: String(body.name || "").trim(),
    season: String(body.season || "").trim(),
    area: String(body.area || "").trim(),
    sowingDate: String(body.sowingDate || "").trim(),
    stage: String(body.stage || "वानस्पतिक वृद्धि अवस्था").trim(),
    slug: String(body.slug || "gehu-sample").trim(),
  };
  await persistCollectionUpsert("farmer_crops", "id", cropDoc.id, cropDoc);

  return NextResponse.json(
    { status: "success", message: "फसल सफलतापूर्वक पंजीकृत की गई", crop: cropDoc },
    { headers: NO_STORE_HEADERS }
  );
}
