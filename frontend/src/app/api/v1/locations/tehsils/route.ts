import { NextRequest, NextResponse } from "next/server";
import { getTehsilsForDistrict } from "@/lib/up-locations-data";
import { proxyFastApi } from "@/lib/proxy-helper";

export async function GET(req: NextRequest) {
  const district = req.nextUrl.searchParams.get("district") || "";
  if (!district.trim()) return NextResponse.json([]);
  const upstream = await proxyFastApi(
    `/locations/tehsils?district=${encodeURIComponent(district)}`,
    { method: "GET" }
  );
  if (upstream && upstream.ok) {
    return NextResponse.json(await upstream.json());
  }
  return NextResponse.json(getTehsilsForDistrict(district));
}
