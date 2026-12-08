import { NextRequest, NextResponse } from "next/server";
import { getBlocksForTehsil } from "@/lib/up-locations-data";
import { proxyFastApi } from "@/lib/proxy-helper";

export async function GET(req: NextRequest) {
  const district = req.nextUrl.searchParams.get("district") || "";
  const tehsil = req.nextUrl.searchParams.get("tehsil") || "";
  if (!district.trim() || !tehsil.trim()) return NextResponse.json([]);
  const upstream = await proxyFastApi(
    `/locations/blocks?district=${encodeURIComponent(district)}&tehsil=${encodeURIComponent(tehsil)}`,
    { method: "GET" }
  );
  if (upstream && upstream.ok) {
    return NextResponse.json(await upstream.json());
  }
  return NextResponse.json(getBlocksForTehsil(district, tehsil));
}
