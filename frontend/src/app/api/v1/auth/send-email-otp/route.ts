import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { loadDB, hashOtp, sendOtpEmail } from "@/lib/server-store";
import { persistCollectionUpsert } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const cleanEmail = (body.email || "").trim().toLowerCase();
    const fullName = (body.full_name || "").trim() || "किसान मित्र";

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json(
        { detail: "कृपया एक मान्य ईमेल पता दर्ज करें (Please enter a valid email address)." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const upstream = await proxyFastApi(
      "/auth/send-email-otp",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail, full_name: fullName }),
      },
      8000
    );
    if (upstream) {
      const upstreamData = await upstream.json();
      if (upstream.ok || (upstream.status >= 400 && upstream.status < 500)) {
        return NextResponse.json(upstreamData, { status: upstream.status, headers: NO_STORE_HEADERS });
      }
    }

    const store = loadDB();
    if (!store.users) store.users = [];
    if (!store.email_verifications) store.email_verifications = [];

    const existingUser = store.users.find(
      (u: any) => u.email?.toLowerCase() === cleanEmail && u.email_verified === true
    );
    if (existingUser) {
      return NextResponse.json(
        { detail: "यह ईमेल पहले से पंजीकृत है। कृपया लॉगिन करें। (Email already registered)" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const now = Date.now();
    const recent = store.email_verifications.find(
      (r: any) => r.email?.toLowerCase() === cleanEmail && !r.verified
    );
    if (recent && recent.created_at) {
      const deltaSec = (now - new Date(recent.created_at).getTime()) / 1000;
      if (deltaSec < 45) {
        const remaining = Math.ceil(45 - deltaSec);
        return NextResponse.json(
          { detail: `कृपया ${remaining} सेकंड प्रतीक्षा करें (Please wait ${remaining}s before resending OTP)` },
          { status: 429, headers: NO_STORE_HEADERS }
        );
      }
    }

    const otpCode = crypto.randomInt(100000, 999999).toString();
    const otpHash = hashOtp(otpCode);

    await persistCollectionUpsert("email_verifications", "email", cleanEmail, {
      email: cleanEmail,
      otp_hash: otpHash,
      attempts: 0,
      verified: false,
      created_at: new Date(now).toISOString(),
      expires_at: new Date(now + 5 * 60 * 1000).toISOString(),
    });

    const delivery = await sendOtpEmail(cleanEmail, fullName, otpCode);
    if (delivery.status !== "sent") {
      return NextResponse.json(
        {
          detail: `ईमेल भेजने में समस्या आई: ${delivery.error || delivery.message}. कृपया सही Gmail/ईमेल जाँचें।`,
          email_status: delivery.status,
        },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        status: "otp_sent",
        message: `सत्यापन कोड (OTP) ${cleanEmail} पर भेज दिया गया है। कृपया अपना ईमेल चेक करें।`,
        email: cleanEmail,
        cooldown_seconds: 45,
        expires_in_minutes: 5,
        email_status: delivery.status,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err: any) {
    console.error("[SEND OTP ROUTE ERROR]", err);
    return NextResponse.json(
      { detail: err.message || "OTP भेजने में त्रुटि आई।" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
