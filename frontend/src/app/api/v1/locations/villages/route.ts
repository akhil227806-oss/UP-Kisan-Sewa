import { NextRequest, NextResponse } from "next/server";
import { getVillagesForBlock } from "@/lib/up-locations-data";
import { proxyFastApi } from "@/lib/proxy-helper";

export async function GET(req: NextRequest) {
  const district = req.nextUrl.searchParams.get("district") || "";
  const block = req.nextUrl.searchParams.get("block") || "";
  if (!district.trim() || !block.trim()) return NextResponse.json([]);
  const upstream = await proxyFastApi(
    `/locations/villages?district=${encodeURIComponent(district)}&block=${encodeURIComponent(block)}`,
    { method: "GET" }
  );
  if (upstream && upstream.ok) {
    return NextResponse.json(await upstream.json());
  }
  return NextResponse.json(getVillagesForBlock(district, block));
}
