import { NextRequest, NextResponse } from "next/server";
import {
  loadDB,
  verifyPassword,
  generateToken,
  findUserByIdentifier,
  serializePublicUser,
} from "@/lib/server-store";
import { ensureSuperAdminInStore, persistUser } from "@/lib/auth-helper";
import { getMongoDb, getMongoCollection } from "@/lib/mongo-store";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawIdent = (body.username_or_email || body.identifier || "").trim();
    const ident = rawIdent.toLowerCase();
    const password = body.password || "";

    if (!ident || !password) {
      return NextResponse.json(
        { detail: "कृपया व्यवस्थापक ईमेल/यूज़रनेम/आईडी एवं पासवर्ड दर्ज करें।" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const upstream = await proxyFastApi(
      "/auth/admin/login",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username_or_email: rawIdent, password }),
      },
      2500
    );
    if (upstream) {
      const upstreamData = await upstream.json();
      if (upstream.ok || (upstream.status >= 400 && upstream.status < 500)) {
        return NextResponse.json(upstreamData, { status: upstream.status, headers: NO_STORE_HEADERS });
      }
    }

    await ensureSuperAdminInStore();

    let admin: any = null;
    const mongoDb = await getMongoDb();
    if (mongoDb) {
      const usersCol = getMongoCollection(mongoDb, "users");
      admin = await usersCol.findOne({
        $or: [
          { email: ident },
          { username: ident },
          { _id: rawIdent },
          { phone: ident },
        ],
      });
      if (!admin) {
        const candidates = await usersCol
          .find({ role: { $in: ["super_admin", "admin", "content_admin"] } })
          .toArray();
        admin = findUserByIdentifier(candidates, ident) || null;
      }
    }

    if (!admin) {
      const store = loadDB();
      admin = findUserByIdentifier(store.users || [], ident);
    }

    if (!admin || !verifyPassword(password, admin.password_hash)) {
      return NextResponse.json(
        { detail: "अमान्य व्यवस्थापक क्रेडेंशियल अथवा गलत पासवर्ड (Invalid admin credentials)" },
        { status: 401, headers: NO_STORE_HEADERS }
      );
    }

    if (!["super_admin", "admin", "content_admin"].includes(admin.role)) {
      return NextResponse.json(
        { detail: "अनधिकृत: केवल अधिकृत व्यवस्थापक ही यहाँ लॉगिन कर सकते हैं (Admin access required)" },
        { status: 403, headers: NO_STORE_HEADERS }
      );
    }

    admin.last_login = new Date().toISOString();
    await persistUser(admin);

    const token = generateToken({
      sub: String(admin._id),
      email: admin.email,
      role: admin.role,
    });

    return NextResponse.json(
      {
        access_token: token,
        token_type: "bearer",
        user: serializePublicUser(admin),
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err: any) {
    console.error("[ADMIN LOGIN ROUTE ERROR]", err);
    return NextResponse.json(
      { detail: err.message || "व्यवस्थापक लॉगिन विफल रहा।" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
