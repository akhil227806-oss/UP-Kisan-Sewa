import { NextResponse } from "next/server";
import { loadDB, saveDB } from "@/lib/server-store";
import { getMongoDb, getMongoCollection, syncUpsertToMongo } from "@/lib/mongo-store";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function POST() {
  const upstream = await proxyFastApi("/visitors/hit", { method: "POST" });
  if (upstream && upstream.ok) {
    const data = await upstream.json();
    if (data && typeof data.total_visitors === "number") {
      const store = loadDB();
      if (!Array.isArray(store.site_stats)) store.site_stats = [];
      const existing = store.site_stats.find((s: any) => s._id === "visitors");
      if (existing) existing.count = data.total_visitors;
      else store.site_stats.push({ _id: "visitors", count: data.total_visitors });
      saveDB(store);
      await syncUpsertToMongo("site_stats", { _id: "visitors" }, { _id: "visitors", count: data.total_visitors });
      return NextResponse.json(data, { headers: NO_STORE_HEADERS });
    }
  }

  // Atomic MongoDB increment when MONGODB_URI is configured
  const mongoDb = await getMongoDb();
  if (mongoDb) {
    const col = getMongoCollection(mongoDb, "site_stats");
    const updated = await col.findOneAndUpdate(
      { _id: "visitors" },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" }
    );
    const total = Number(updated?.count || 1);
    const store = loadDB();
    if (!Array.isArray(store.site_stats)) store.site_stats = [];
    const existing = store.site_stats.find((s: any) => s._id === "visitors");
    if (existing) existing.count = total;
    else store.site_stats.push({ _id: "visitors", count: total });
    saveDB(store);
    return NextResponse.json({ total_visitors: total }, { headers: NO_STORE_HEADERS });
  }

  // Persistent JSON DB increment
  const store = loadDB();
  if (!Array.isArray(store.site_stats)) store.site_stats = [];
  const doc = store.site_stats.find((s: any) => s._id === "visitors");
  let nextCount = 1;
  if (doc) {
    nextCount = Number(doc.count || 0) + 1;
    doc.count = nextCount;
  } else {
    store.site_stats.push({ _id: "visitors", count: nextCount });
  }
  saveDB(store);

  return NextResponse.json({ total_visitors: nextCount }, { headers: NO_STORE_HEADERS });
}
