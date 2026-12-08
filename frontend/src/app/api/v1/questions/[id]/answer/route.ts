import { NextRequest, NextResponse } from "next/server";
import { loadDB } from "@/lib/server-store";
import { getRequestUser, persistCollectionUpsert } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json();
  const authHeader = req.headers.get("authorization") || "";

  const upstream = await proxyFastApi(`/questions/${encodeURIComponent(id)}/answer`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(authHeader ? { Authorization: authHeader } : {}),
    },
    body: JSON.stringify(body),
  });
  if (upstream) {
    const data = await upstream.json();
    if (upstream.ok || (upstream.status >= 400 && upstream.status < 500)) {
      return NextResponse.json(data, { status: upstream.status, headers: NO_STORE_HEADERS });
    }
  }

  const admin = await getRequestUser(req);
  if (!admin || !["super_admin", "admin", "content_admin"].includes(admin.role)) {
    return NextResponse.json(
      { detail: "प्रशासनिक पहुँच अस्वीकृत (Admin authorization required)" },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const store = loadDB();
  const existing = (store.expert_questions || []).find(
    (q: any) => String(q.id || q._id) === id
  );
  if (!existing) {
    return NextResponse.json(
      { detail: "प्रश्न नहीं मिला (Question not found)" },
      { status: 404, headers: NO_STORE_HEADERS }
    );
  }

  const updated = {
    ...existing,
    answer: String(body.answer || "").trim(),
    answered_by: String(body.answered_by || admin.full_name || "NDUAT Expert").trim(),
    answered_at: new Date().toISOString(),
    status: "answered",
  };
  await persistCollectionUpsert("expert_questions", "id", String(existing.id || existing._id), updated);

  return NextResponse.json(
    { status: "success", message: "वैज्ञानिक उत्तर सफलतापूर्वक सहेजा गया।", data: updated },
    { headers: NO_STORE_HEADERS }
  );
}
