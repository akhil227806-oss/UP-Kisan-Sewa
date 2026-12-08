import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import {
  loadDB,
  saveDB,
  hashPassword,
  generateToken,
  serializePublicUser,
  sendSmtpEmail,
} from "@/lib/server-store";
import { persistUser } from "@/lib/auth-helper";
import { syncDeleteFromMongo } from "@/lib/mongo-store";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const cleanEmail = (body.email || "").trim().toLowerCase();
    const cleanPhone = (body.phone || "").trim();
    const fullName = (body.full_name || "").trim();
    const password = body.password || "";
    const confirmPassword = body.confirm_password || "";
    const pincode = (body.pincode || "").trim();
    const verificationToken = body.verification_token || "";

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { detail: "कृपया पूरा नाम दर्ज करें (Full name is required)" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json(
        { detail: "कृपया एक मान्य ईमेल पता दर्ज करें (Valid email is required)" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      return NextResponse.json(
        { detail: "मोबाइल नंबर 10 अंकों का होना चाहिए (Valid 10-digit Indian mobile number required)" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (!password || password.length < 6) {
      return NextResponse.json(
        { detail: "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए (Password must be at least 6 characters)" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { detail: "पासवर्ड और पुष्टि पासवर्ड मेल नहीं खाते (Passwords do not match)" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (!pincode || !/^\d{6}$/.test(pincode)) {
      return NextResponse.json(
        { detail: "पिन कोड 6 अंकों का होना चाहिए (PIN code must be exactly 6 numeric digits)" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const upstream = await proxyFastApi(
      "/auth/register",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      },
      3000
    );
    if (upstream) {
      const upstreamData = await upstream.json();
      if (upstream.ok || (upstream.status >= 400 && upstream.status < 500)) {
        return NextResponse.json(upstreamData, {
          status: upstream.ok ? 201 : upstream.status,
          headers: NO_STORE_HEADERS,
        });
      }
    }

    const store = loadDB();
    if (!store.users) store.users = [];
    if (!store.email_verifications) store.email_verifications = [];

    const now = Date.now();
    const verRec = store.email_verifications.find(
      (r: any) =>
        r.email?.toLowerCase() === cleanEmail &&
        r.verified === true &&
        new Date(r.token_expires_at).getTime() > now
    );

    if (!verRec) {
      const existingVerified = store.users.find(
        (u: any) => u.email?.toLowerCase() === cleanEmail && u.email_verified === true
      );
      if (!existingVerified) {
        return NextResponse.json(
          { detail: "कृपया पंजीकरण से पहले अपना ईमेल OTP द्वारा सत्यापित करें (Please verify your email via OTP)" },
          { status: 400, headers: NO_STORE_HEADERS }
        );
      }
    } else if (verificationToken && verRec.verification_token !== verificationToken) {
      return NextResponse.json(
        { detail: "अमान्य अथवा जाली ईमेल सत्यापन टोकन (Invalid verification token)" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const existing = store.users.find(
      (u: any) => u.email?.toLowerCase() === cleanEmail || u.phone === cleanPhone
    );
    if (existing && existing.email_verified) {
      if (existing.email?.toLowerCase() === cleanEmail) {
        return NextResponse.json(
          { detail: "यह ईमेल पहले से पंजीकृत है (Email already registered)" },
          { status: 400, headers: NO_STORE_HEADERS }
        );
      }
      if (existing.phone === cleanPhone) {
        return NextResponse.json(
          { detail: "यह मोबाइल नंबर पहले से पंजीकृत है (Mobile number already registered)" },
          { status: 400, headers: NO_STORE_HEADERS }
        );
      }
    }

    const passwordHash = hashPassword(password);
    const userId = existing?._id || crypto.randomBytes(12).toString("hex");
    const baseUsername = (body.username || cleanEmail.split("@")[0] || cleanPhone)
      .toLowerCase()
      .replace(/[^a-z0-9_.-]/g, "");

    const userDoc = {
      _id: userId,
      username: baseUsername,
      full_name: fullName,
      email: cleanEmail,
      phone: cleanPhone,
      password_hash: passwordHash,
      role: "farmer",
      email_verified: true,
      status: "active",
      state: body.state || "Uttar Pradesh",
      division: body.division || "अयोध्या मण्डल",
      district: body.district || "अयोध्या",
      tehsil: body.tehsil || "सदर",
      block: body.block || "सदर ब्लॉक",
      village: body.village || "ग्राम",
      post_office: body.post_office || "मुख्य डाकघर",
      pincode: pincode,
      latitude: body.latitude ?? null,
      longitude: body.longitude ?? null,
      location_source: body.location_source || "manual",
      created_at: existing?.created_at || new Date(now).toISOString(),
      updated_at: new Date(now).toISOString(),
    };

    await persistUser(userDoc);

    // Clear verification token in both local JSON and MongoDB
    const freshStore = loadDB();
    freshStore.email_verifications = (freshStore.email_verifications || []).filter(
      (r: any) => r.email?.toLowerCase() !== cleanEmail
    );
    saveDB(freshStore);
    await syncDeleteFromMongo("email_verifications", { email: cleanEmail });

    // Non-blocking welcome confirmation email
    void sendSmtpEmail({
      to: cleanEmail,
      subject: "Welcome to Narendra Krishi (UP Kisan Sewa) - Registration Confirmed",
      html: `<div style="font-family:Segoe UI,sans-serif;max-width:560px;margin:auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
        <h2 style="color:#14532d;margin-top:0;">Welcome to Narendra Krishi, ${fullName}!</h2>
        <p style="color:#374151;font-size:14px;">Your farmer account has been successfully verified and saved on the Narendra Krishi Portal.</p>
        <p style="font-size:13px;color:#4b5563;"><strong>Registered Email:</strong> ${cleanEmail}<br/><strong>Mobile:</strong> ${cleanPhone}<br/><strong>District:</strong> ${userDoc.district} (${pincode})</p>
        <p style="font-size:12px;color:#6b7280;margin-top:20px;">NDUAT ATIC Helpline: 1800-180-4229 | KCC: 1800-180-1551</p>
      </div>`,
      text: `Welcome to Narendra Krishi, ${fullName}! Your account (${cleanEmail}) is now active.`,
    });

    const token = generateToken({ sub: userId, email: cleanEmail, role: "farmer" });

    return NextResponse.json(
      {
        status: "success",
        message: "किसान खाता सफलतापूर्वक पंजीकृत हो गया है (Farmer account registered successfully)",
        access_token: token,
        token_type: "bearer",
        user: serializePublicUser(userDoc),
      },
      { status: 201, headers: NO_STORE_HEADERS }
    );
  } catch (err: any) {
    console.error("[REGISTER ROUTE ERROR]", err);
    return NextResponse.json(
      { detail: err.message || "पंजीकरण में त्रुटि आई।" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
