import { NextResponse } from "next/server";
import { loadDB } from "@/lib/server-store";
import { getMongoDb, getMongoCollection } from "@/lib/mongo-store";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function GET() {
  const upstream = await proxyFastApi("/visitors", { method: "GET" });
  if (upstream && upstream.ok) {
    return NextResponse.json(await upstream.json(), { headers: NO_STORE_HEADERS });
  }

  const mongoDb = await getMongoDb();
  if (mongoDb) {
    const doc = await getMongoCollection(mongoDb, "site_stats").findOne({ _id: "visitors" });
    if (doc) {
      return NextResponse.json({ total_visitors: Number(doc.count || 0) }, { headers: NO_STORE_HEADERS });
    }
  }

  const store = loadDB();
  const stats = Array.isArray(store.site_stats) ? store.site_stats : [];
  const doc = stats.find((s: any) => s._id === "visitors");
  const count = doc ? Number(doc.count || 0) : 0;
  return NextResponse.json({ total_visitors: count }, { headers: NO_STORE_HEADERS });
}
