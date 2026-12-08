import fs from "fs";
import path from "path";
import { MongoClient, Db, Collection } from "mongodb";

export interface MongoAnyDoc {
  _id: string;
  [key: string]: any;
}

export function getMongoCollection(db: Db, name: string): Collection<MongoAnyDoc> {
  return db.collection<MongoAnyDoc>(name);
}

declare global {
  // eslint-disable-next-line no-var
  var __upkisanMongoClient: MongoClient | undefined;
  // eslint-disable-next-line no-var
  var __upkisanMongoFailedAt: number | undefined;
}

function readEnvFileVar(key: string): string {
  const candidates = [
    path.resolve(process.cwd(), ".env.local"),
    path.resolve(process.cwd(), ".env"),
    path.resolve(process.cwd(), "..", "backend", ".env"),
    path.resolve(process.cwd(), "backend", ".env"),
  ];
  for (const p of candidates) {
    try {
      if (!fs.existsSync(p)) continue;
      const lines = fs.readFileSync(p, "utf-8").split(/\r?\n/);
      for (const raw of lines) {
        const line = raw.trim();
        if (!line || line.startsWith("#")) continue;
        const eq = line.indexOf("=");
        if (eq > 0 && line.slice(0, eq).trim() === key) {
          return line.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
        }
      }
    } catch {
      // ignore read errors
    }
  }
  return "";
}

export function getMongoConfig(): { uri: string; dbName: string } {
  const rawUri = process.env.MONGODB_URI || readEnvFileVar("MONGODB_URI");
  const dbName = process.env.MONGODB_DB || readEnvFileVar("MONGODB_DB") || "up_kisan_sewa";
  // Ignore unconfigured template URI
  if (!rawUri || rawUri.includes("USER:PASSWORD@CLUSTER")) {
    return { uri: "", dbName };
  }
  return { uri: rawUri, dbName };
}

export async function getMongoDb(): Promise<Db | null> {
  const { uri, dbName } = getMongoConfig();
  if (!uri) return null;

  // Cooldown 30s after transient failure so routes remain responsive
  if (globalThis.__upkisanMongoFailedAt && Date.now() - globalThis.__upkisanMongoFailedAt < 30_000) {
    return null;
  }

  try {
    if (!globalThis.__upkisanMongoClient) {
      const client = new MongoClient(uri, {
        serverSelectionTimeoutMS: 2500,
        connectTimeoutMS: 2500,
      });
      await client.connect();
      globalThis.__upkisanMongoClient = client;
    }
    return globalThis.__upkisanMongoClient.db(dbName);
  } catch (err) {
    globalThis.__upkisanMongoFailedAt = Date.now();
    console.warn("[MONGO STORE]", (err as Error)?.message || "MongoDB unavailable, using local_storage.json");
    return null;
  }
}

export async function syncUpsertToMongo(
  collection: string,
  filter: Record<string, any>,
  doc: Record<string, any>
): Promise<boolean> {
  try {
    const db = await getMongoDb();
    if (!db) return false;
    await db.collection<Record<string, any>>(collection).updateOne(filter, { $set: doc }, { upsert: true });
    return true;
  } catch {
    return false;
  }
}

export async function syncDeleteFromMongo(
  collection: string,
  filter: Record<string, any>
): Promise<boolean> {
  try {
    const db = await getMongoDb();
    if (!db) return false;
    await db.collection(collection).deleteMany(filter);
    return true;
  } catch {
    return false;
  }
}
