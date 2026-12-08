import { NextRequest, NextResponse } from "next/server";
import { loadDB } from "@/lib/server-store";
import { getRequestUser } from "@/lib/auth-helper";
import { getMongoConfig, getMongoDb } from "@/lib/mongo-store";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization") || "";
  const upstream = await proxyFastApi("/admin/system/health", {
    method: "GET",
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
    return NextResponse.json(
      { detail: "प्रशासनिक पहुँच अस्वीकृत (Admin authorization required)" },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const t0 = Date.now();
  const store = loadDB();
  const mongoDb = await getMongoDb();
  const { dbName } = getMongoConfig();
  const latencyMs = Math.max(1, Date.now() - t0);

  return NextResponse.json(
    {
      status: "healthy",
      cluster: mongoDb ? "MongoDB Live Connected" : "Local Persistent JSON Store (MongoDB-Compatible)",
      database: dbName,
      latency_ms: latencyMs,
      collections: {
        users: (store.users || []).length,
        crops: (store.crops || []).length,
        schemes: (store.schemes || []).length,
        videos: (store.videos || store.training_videos || []).length,
        questions: (store.expert_questions || []).length,
      },
      engine: mongoDb
        ? "MongoDB + Local Resilient Mirror"
        : "Standalone Resilient Store (Ready for MONGODB_URI)",
      server_time: new Date().toISOString(),
    },
    { headers: NO_STORE_HEADERS }
  );
}
