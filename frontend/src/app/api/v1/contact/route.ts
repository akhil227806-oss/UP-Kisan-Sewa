import { NextRequest, NextResponse } from "next/server";
import { loadDB, saveDB, sendSmtpEmail } from "@/lib/server-store";
import { syncUpsertToMongo } from "@/lib/mongo-store";
import { NO_STORE_HEADERS } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !phone || !subject || !message) {
      return NextResponse.json(
        { detail: "Please fill all required contact fields." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const refId = `NK-CNT-${Date.now().toString().slice(-6)}`;
    const contactDoc = {
      id: refId,
      name,
      phone,
      subject,
      message,
      created_at: new Date().toISOString(),
    };
    const store = loadDB();
    if (!store.contact_messages) store.contact_messages = [];
    store.contact_messages.unshift(contactDoc);
    saveDB(store);
    await syncUpsertToMongo("contact_messages", { id: refId }, contactDoc);

    const adminTarget = process.env.CONTACT_EMAIL || "upkisansewa@gmail.com";
    const emailResult = await sendSmtpEmail({
      to: adminTarget,
      subject: `[Narendra Krishi Inquiry ${refId}] ${subject}`,
      text: `Name: ${name}\nPhone: ${phone}\nSubject: ${subject}\n\n${message}`,
      html: `<div style="font-family:Segoe UI,sans-serif;padding:16px;border:1px solid #e5e7eb;border-radius:12px;">
        <h2 style="color:#14532d;margin-top:0;">New Portal Contact Inquiry (${refId})</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong><br/>${message.replace(/\n/g, "<br/>")}</p>
      </div>`,
    });

    return NextResponse.json({
      status: "received",
      reference_id: refId,
      email_status: emailResult.status,
      message: "Your inquiry has been recorded and forwarded cleanly.",
    });
  } catch (err: any) {
    return NextResponse.json(
      { detail: err?.message || "Failed to process inquiry." },
      { status: 500 }
    );
  }
}
