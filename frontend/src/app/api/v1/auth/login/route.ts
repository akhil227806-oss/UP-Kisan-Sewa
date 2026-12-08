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
    const ident = (body.identifier || "").trim().toLowerCase();
    const password = body.password || "";

    if (!ident || !password) {
      return NextResponse.json(
        { detail: "कृपया मोबाइल/ईमेल/यूज़रनेम एवं पासवर्ड दर्ज करें (Please enter credentials)." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const upstream = await proxyFastApi(
      "/auth/login",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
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

    // Prefer live MongoDB user lookup if MONGODB_URI is active, fallback to local_storage.json
    let user: any = null;
    const mongoDb = await getMongoDb();
    if (mongoDb) {
      user = await getMongoCollection(mongoDb, "users").findOne({
        $or: [
          { email: ident },
          { phone: ident },
          { username: ident },
          { _id: (body.identifier || "").trim() },
        ],
      });
    }

    if (!user) {
      const store = loadDB();
      user = findUserByIdentifier(store.users || [], ident);
    }

    if (!user || !verifyPassword(password, user.password_hash)) {
      return NextResponse.json(
        { detail: "अमान्य मोबाइल/ईमेल अथवा गलत पासवर्ड (Invalid email/phone/username or password)" },
        { status: 401, headers: NO_STORE_HEADERS }
      );
    }

    if (String(user.status || "active").toLowerCase() === "suspended") {
      return NextResponse.json(
        { detail: "आपका खाता अस्थायी रूप से निलंबित है। सहायता हेतु NDUAT हेल्पलाइन पर संपर्क करें।" },
        { status: 403, headers: NO_STORE_HEADERS }
      );
    }

    if (!user.email_verified) {
      return NextResponse.json(
        { detail: "ईमेल सत्यापन लंबित है। कृपया पंजीकरण के दौरान भेजे गए OTP से सत्यापित करें।" },
        { status: 403, headers: NO_STORE_HEADERS }
      );
    }

    const lastLogin = new Date().toISOString();
    user.last_login = lastLogin;
    await persistUser(user);

    const token = generateToken({
      sub: String(user._id),
      email: user.email,
      role: user.role || "farmer",
    });

    return NextResponse.json(
      {
        access_token: token,
        token_type: "bearer",
        user: serializePublicUser(user),
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err: any) {
    console.error("[LOGIN ROUTE ERROR]", err);
    return NextResponse.json(
      { detail: err.message || "लॉगिन विफल रहा।" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
