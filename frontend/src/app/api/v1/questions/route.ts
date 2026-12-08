import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { loadDB, saveDB } from "@/lib/server-store";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const qs = req.nextUrl.searchParams.toString();
  const upstream = await proxyFastApi(`/questions${qs ? `?${qs}` : ""}`, { method: "GET" });
  if (upstream) {
    return NextResponse.json(await upstream.json(), { headers: NO_STORE_HEADERS });
  }

  const store = loadDB();
  const status = (req.nextUrl.searchParams.get("status") || "").trim().toLowerCase();
  const district = (req.nextUrl.searchParams.get("district") || "").trim().toLowerCase();
  const email = (req.nextUrl.searchParams.get("email") || "").trim().toLowerCase();
  const limit = Math.min(100, Math.max(1, Number(req.nextUrl.searchParams.get("limit") || "50")));

  let items = Array.isArray(store.expert_questions) ? store.expert_questions : [];
  if (status) items = items.filter((x: any) => (x.status || "").toLowerCase() === status);
  if (district) items = items.filter((x: any) => (x.district || "").toLowerCase().includes(district));
  if (email) items = items.filter((x: any) => (x.farmer_email || "").toLowerCase() === email);

  items = [...items].sort((a: any, b: any) =>
    String(b.created_at || "").localeCompare(String(a.created_at || ""))
  );
  return NextResponse.json(items.slice(0, limit), { headers: NO_STORE_HEADERS });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const upstream = await proxyFastApi(
    "/questions",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
    3000
  );
  if (upstream) {
    return NextResponse.json(await upstream.json(), { headers: NO_STORE_HEADERS });
  }

  const store = loadDB();
  if (!Array.isArray(store.expert_questions)) store.expert_questions = [];
  const qId = `UKS-2026-${crypto.randomInt(1000, 9999)}`;
  const doc = {
    id: qId,
    category: body.category || "general",
    crop: body.crop || "",
    district: body.district || "",
    question: body.question || "",
    farmer_name: body.farmer_name || "Farmer Friend",
    farmer_email: body.farmer_email || null,
    farmer_phone: body.farmer_phone || null,
    status: "pending",
    answer: null,
    answered_by: null,
    answered_at: null,
    created_at: new Date().toISOString(),
  };
  store.expert_questions.unshift(doc);
  saveDB(store);

  return NextResponse.json(
    {
      status: "success",
      message: "Your question has been submitted cleanly to NDUAT experts.",
      reference_id: qId,
      data: doc,
    },
    { headers: NO_STORE_HEADERS }
  );
}
