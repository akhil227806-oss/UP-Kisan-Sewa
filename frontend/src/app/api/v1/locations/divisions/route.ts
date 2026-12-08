import { NextResponse } from "next/server";
import { UP_DIVISIONS_LIST } from "@/lib/up-locations-data";
import { proxyFastApi } from "@/lib/proxy-helper";

export async function GET() {
  const upstream = await proxyFastApi("/locations/divisions", { method: "GET" });
  if (upstream && upstream.ok) {
    return NextResponse.json(await upstream.json());
  }
  return NextResponse.json(UP_DIVISIONS_LIST);
}
