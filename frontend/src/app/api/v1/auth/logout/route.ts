import { NextResponse } from "next/server";
import { NO_STORE_HEADERS } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function POST() {
  return NextResponse.json(
    { status: "success", message: "सफलतापूर्वक लॉगआउट किया गया (Logged out successfully)" },
    { headers: NO_STORE_HEADERS }
  );
}
