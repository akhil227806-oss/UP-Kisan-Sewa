import { NextRequest, NextResponse } from "next/server";
import { ALL_75_UP_DISTRICTS } from "@/lib/up-locations-data";
import { proxyFastApi } from "@/lib/proxy-helper";

export async function GET(req: NextRequest) {
  const division = req.nextUrl.searchParams.get("division") || "";
  const upstream = await proxyFastApi(
    `/locations/districts${division ? `?division=${encodeURIComponent(division)}` : ""}`,
    { method: "GET" }
  );
  if (upstream && upstream.ok) {
    return NextResponse.json(await upstream.json());
  }

  let list = ALL_75_UP_DISTRICTS.map((d) => ({
    code: d.code,
    name_hi: d.name_hi,
    name_en: d.name_en,
    division: d.division_hi,
  }));

  if (division.trim()) {
    const cleanDiv = division.trim().toLowerCase();
    list = list.filter(
      (d) =>
        cleanDiv.includes(d.division.toLowerCase()) ||
        d.division.toLowerCase().includes(cleanDiv) ||
        ALL_75_UP_DISTRICTS.some(
          (full) =>
            full.code === d.code &&
            (full.division_en.toLowerCase().includes(cleanDiv) ||
              cleanDiv.includes(full.division_en.toLowerCase()))
        )
    );
  }
  return NextResponse.json(list);
}
