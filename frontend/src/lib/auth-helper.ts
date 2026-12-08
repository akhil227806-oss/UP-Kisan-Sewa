import { NextRequest } from "next/server";
import {
  loadDB,
  saveDB,
  verifyToken,
  findUserByIdentifier,
  hashPassword,
} from "./server-store";
import { getMongoDb, getMongoCollection, syncUpsertToMongo, syncDeleteFromMongo } from "./mongo-store";

export async function getRequestUser(req: NextRequest): Promise<any | null> {
  const authHeader = req.headers.get("authorization") || "";
  if (!authHeader.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7).trim();
  const payload = verifyToken(token);
  if (!payload) return null;

  const mongoDb = await getMongoDb();
  if (mongoDb) {
    const u = await getMongoCollection(mongoDb, "users").findOne({
      $or: [
        ...(payload.sub ? [{ _id: String(payload.sub) }] : []),
        ...(payload.email ? [{ email: String(payload.email).toLowerCase() }] : []),
      ],
    });
    if (u) return u;
  }

  const store = loadDB();
  const users = Array.isArray(store.users) ? store.users : [];
  return (
    users.find(
      (u: any) =>
        (payload.sub && String(u._id) === String(payload.sub)) ||
        (payload.email && u.email?.toLowerCase() === String(payload.email).toLowerCase())
    ) || null
  );
}

export async function ensureSuperAdminInStore(): Promise<any> {
  const store = loadDB();
  if (!Array.isArray(store.users)) store.users = [];
  let admin = findUserByIdentifier(store.users, "akhil78026@gmail.com");
  if (!admin) {
    admin = {
      _id: "6b01f34b4132685a6712b75d",
      full_name: "Akhil Yadav",
      username: "akhilyadav",
      email: "akhil78026@gmail.com",
      phone: "9794945167",
      password_hash: hashPassword("MCAET@123"),
      role: "super_admin",
      email_verified: true,
      status: "active",
      state: "Uttar Pradesh",
      division: "अयोध्या मण्डल",
      district: "अयोध्या",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    store.users.push(admin);
    saveDB(store);
    await syncUpsertToMongo("users", { _id: admin._id }, admin);
  }
  return admin;
}

export async function persistUser(userDoc: Record<string, any>): Promise<void> {
  const store = loadDB();
  if (!Array.isArray(store.users)) store.users = [];
  const idx = store.users.findIndex(
    (u: any) =>
      String(u._id) === String(userDoc._id) ||
      (userDoc.email && u.email?.toLowerCase() === String(userDoc.email).toLowerCase())
  );
  if (idx >= 0) {
    store.users[idx] = { ...store.users[idx], ...userDoc };
  } else {
    store.users.push(userDoc);
  }
  saveDB(store);
  await syncUpsertToMongo("users", { _id: String(userDoc._id) }, userDoc);
}

export async function persistCollectionUpsert(
  collection: string,
  matchKey: string,
  matchValue: string,
  doc: Record<string, any>
): Promise<void> {
  const store = loadDB();
  if (!Array.isArray(store[collection])) store[collection] = [];
  const idx = store[collection].findIndex(
    (r: any) => String(r[matchKey] || "").toLowerCase() === String(matchValue).toLowerCase()
  );
  if (idx >= 0) {
    store[collection][idx] = { ...store[collection][idx], ...doc };
  } else {
    store[collection].unshift(doc);
  }
  saveDB(store);
  await syncUpsertToMongo(collection, { [matchKey]: matchValue }, doc);
}

export async function removeFromCollection(
  collection: string,
  matchKey: string,
  matchValue: string
): Promise<void> {
  const store = loadDB();
  if (Array.isArray(store[collection])) {
    store[collection] = store[collection].filter(
      (r: any) => String(r[matchKey] || "").toLowerCase() !== String(matchValue).toLowerCase()
    );
    saveDB(store);
  }
  await syncDeleteFromMongo(collection, { [matchKey]: matchValue });
}
