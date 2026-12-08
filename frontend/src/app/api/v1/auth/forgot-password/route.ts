import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { loadDB, hashOtp, findUserByIdentifier, sendOtpEmail } from "@/lib/server-store";
import { ensureSuperAdminInStore, persistCollectionUpsert } from "@/lib/auth-helper";
import { getMongoDb, getMongoCollection } from "@/lib/mongo-store";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawIdent = (body.identifier || "").trim();
    const ident = rawIdent.toLowerCase();

    if (!ident) {
      return NextResponse.json(
        { detail: "कृपया पंजीकृत ईमेल, मोबाइल नंबर या यूज़रनेम दर्ज करें।" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const upstream = await proxyFastApi(
      "/auth/forgot-password",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: rawIdent }),
      },
      5000
    );
    if (upstream) {
      const upstreamData = await upstream.json();
      if (upstream.ok || (upstream.status >= 400 && upstream.status < 500)) {
        return NextResponse.json(upstreamData, { status: upstream.status, headers: NO_STORE_HEADERS });
      }
    }

    await ensureSuperAdminInStore();

    let user: any = null;
    const mongoDb = await getMongoDb();
    if (mongoDb) {
      user = await getMongoCollection(mongoDb, "users").findOne({
        $or: [
          { email: ident },
          { phone: ident },
          { username: ident },
          { _id: rawIdent },
        ],
      });
    }
    if (!user) {
      const store = loadDB();
      user = findUserByIdentifier(store.users || [], ident);
    }

    if (!user || !user.email) {
      return NextResponse.json(
        { detail: "यह मोबाइल नंबर या ईमेल पंजीकृत नहीं है (Account not found)" },
        { status: 404, headers: NO_STORE_HEADERS }
      );
    }

    const cleanEmail = user.email.toLowerCase().trim();
    const otpCode = crypto.randomInt(100000, 999999).toString();
    const now = Date.now();

    await persistCollectionUpsert("otp_codes", "email", cleanEmail, {
      email: cleanEmail,
      otp_hash: hashOtp(otpCode),
      attempts: 0,
      purpose: "password_reset",
      created_at: new Date(now).toISOString(),
      expires_at: new Date(now + 10 * 60 * 1000).toISOString(),
    });

    const delivery = await sendOtpEmail(cleanEmail, user.full_name || "किसान मित्र", otpCode);
    if (delivery.status !== "sent") {
      return NextResponse.json(
        {
          detail: `OTP ईमेल भेजने में समस्या आई: ${delivery.error || delivery.message}`,
          email_status: delivery.status,
        },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        status: "otp_sent",
        message: `पासवर्ड रीसेट कोड (OTP) ${cleanEmail} पर भेज दिया गया है। (10 मिनट के लिए मान्य)`,
        email: cleanEmail,
        email_status: delivery.status,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err: any) {
    console.error("[FORGOT PASSWORD ERROR]", err);
    return NextResponse.json(
      { detail: err.message || "पासवर्ड रीसेट अनुरोध विफल रहा।" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
