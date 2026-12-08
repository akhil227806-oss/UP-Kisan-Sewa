import { NextRequest, NextResponse } from "next/server";
import { loadDB, hashOtp, hashPassword, findUserByIdentifier } from "@/lib/server-store";
import { persistUser, persistCollectionUpsert, removeFromCollection } from "@/lib/auth-helper";
import { getMongoDb, getMongoCollection } from "@/lib/mongo-store";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawIdent = (body.identifier || "").trim();
    const ident = rawIdent.toLowerCase();
    const cleanOtp = (body.otp || "").trim();
    const newPassword = body.new_password || "";

    if (!ident || !/^\d{6}$/.test(cleanOtp)) {
      return NextResponse.json(
        { detail: "कृपया मान्य पहचान और 6-अंकीय OTP कोड दर्ज करें।" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    if (!newPassword || newPassword.length < 6) {
      return NextResponse.json(
        { detail: "नया पासवर्ड कम से कम 6 अक्षरों का होना चाहिए (Minimum 6 characters)." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const upstream = await proxyFastApi(
      "/auth/reset-password",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: rawIdent, otp: cleanOtp, new_password: newPassword }),
      },
      3000
    );
    if (upstream) {
      const upstreamData = await upstream.json();
      if (upstream.ok || (upstream.status >= 400 && upstream.status < 500)) {
        return NextResponse.json(upstreamData, { status: upstream.status, headers: NO_STORE_HEADERS });
      }
    }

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
    const store = loadDB();
    if (!user) {
      user = findUserByIdentifier(store.users || [], ident);
    }
    if (!user || !user.email) {
      return NextResponse.json(
        { detail: "उपयोगकर्ता खाता नहीं मिला (User account not found)" },
        { status: 404, headers: NO_STORE_HEADERS }
      );
    }

    const cleanEmail = user.email.toLowerCase().trim();
    const otpRec = (store.otp_codes || []).find(
      (r: any) => r.email?.toLowerCase() === cleanEmail
    );
    if (!otpRec) {
      return NextResponse.json(
        { detail: "रीसेट कोड नहीं मिला या समाप्त हो चुका है। कृपया पुनः OTP मांगें।" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (otpRec.expires_at && new Date(otpRec.expires_at).getTime() < Date.now()) {
      await removeFromCollection("otp_codes", "email", cleanEmail);
      return NextResponse.json(
        { detail: "OTP कोड समाप्त हो चुका है। कृपया नया OTP अनुरोध करें।" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if ((otpRec.attempts || 0) >= 5) {
      await removeFromCollection("otp_codes", "email", cleanEmail);
      return NextResponse.json(
        { detail: "अधिकतम 5 गलत प्रयास पूरे हो गए। कृपया नया OTP मांगें।" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (hashOtp(cleanOtp) !== otpRec.otp_hash) {
      const attempts = (otpRec.attempts || 0) + 1;
      await persistCollectionUpsert("otp_codes", "email", cleanEmail, { ...otpRec, attempts });
      return NextResponse.json(
        { detail: `गलत OTP कोड दर्ज किया गया (शेष प्रयास: ${5 - attempts})` },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    user.password_hash = hashPassword(newPassword);
    user.updated_at = new Date().toISOString();
    await persistUser(user);
    await removeFromCollection("otp_codes", "email", cleanEmail);

    return NextResponse.json(
      {
        status: "success",
        message: "पासवर्ड सफलतापूर्वक बदल दिया गया है! अब नए पासवर्ड से लॉगिन करें।",
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err: any) {
    console.error("[RESET PASSWORD ERROR]", err);
    return NextResponse.json(
      { detail: err.message || "पासवर्ड रीसेट विफल रहा।" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
