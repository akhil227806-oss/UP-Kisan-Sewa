import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { loadDB, hashOtp } from "@/lib/server-store";
import { persistCollectionUpsert, removeFromCollection } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const cleanEmail = (body.email || "").trim().toLowerCase();
    const cleanOtp = (body.otp || "").trim();

    if (!cleanEmail || !/^\d{6}$/.test(cleanOtp)) {
      return NextResponse.json(
        { detail: "कृपया 6-अंकीय मान्य OTP कोड दर्ज करें।" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const upstream = await proxyFastApi(
      "/auth/verify-email-otp",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail, otp: cleanOtp }),
      },
      5000
    );
    if (upstream) {
      const upstreamData = await upstream.json();
      if (upstream.ok || (upstream.status >= 400 && upstream.status < 500)) {
        return NextResponse.json(upstreamData, { status: upstream.status, headers: NO_STORE_HEADERS });
      }
    }

    const store = loadDB();
    const rec = (store.email_verifications || []).find(
      (r: any) => r.email?.toLowerCase() === cleanEmail
    );

    if (!rec) {
      return NextResponse.json(
        { detail: "सत्यापन कोड नहीं मिला। कृपया 'Verify Email' पर क्लिक कर नया OTP मांगें।" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const now = Date.now();
    if (rec.expires_at && new Date(rec.expires_at).getTime() < now) {
      await removeFromCollection("email_verifications", "email", cleanEmail);
      return NextResponse.json(
        { detail: "सत्यापन कोड समाप्त (Expired) हो चुका है। कृपया 'Resend OTP' करें।" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if ((rec.attempts || 0) >= 5) {
      await removeFromCollection("email_verifications", "email", cleanEmail);
      return NextResponse.json(
        { detail: "अधिकतम 5 गलत प्रयास पूरे हो चुके हैं। कृपया नया OTP मांगें।" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (hashOtp(cleanOtp) !== rec.otp_hash) {
      const attempts = (rec.attempts || 0) + 1;
      await persistCollectionUpsert("email_verifications", "email", cleanEmail, {
        ...rec,
        attempts,
      });
      return NextResponse.json(
        { detail: `गलत OTP कोड। कृपया सही 6-अंकीय कोड दर्ज करें। (शेष प्रयास: ${5 - attempts})` },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const verificationToken = crypto.randomBytes(32).toString("hex");
    await persistCollectionUpsert("email_verifications", "email", cleanEmail, {
      email: cleanEmail,
      verified: true,
      verification_token: verificationToken,
      verified_at: new Date(now).toISOString(),
      token_expires_at: new Date(now + 30 * 60 * 1000).toISOString(),
    });

    return NextResponse.json(
      {
        status: "verified",
        message: "ईमेल सफलतापूर्वक सत्यापित हुआ! (Email Verified Successfully)",
        email: cleanEmail,
        verification_token: verificationToken,
        valid_minutes: 30,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err: any) {
    console.error("[VERIFY OTP ROUTE ERROR]", err);
    return NextResponse.json(
      { detail: err.message || "OTP सत्यापन में त्रुटि आई।" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
