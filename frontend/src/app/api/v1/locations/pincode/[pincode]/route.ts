import { NextRequest, NextResponse } from "next/server";
import { lookupPincode } from "@/lib/up-locations-data";
import { proxyFastApi } from "@/lib/proxy-helper";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ pincode: string }> }
) {
  const { pincode } = await context.params;
  const cleanPin = pincode.trim();

  if (!/^\d{6}$/.test(cleanPin)) {
    return NextResponse.json(
      { detail: "पिन कोड 6 अंकों का होना चाहिए (PIN code must be 6 digits)" },
      { status: 400 }
    );
  }
  const firstTwo = Number(cleanPin.slice(0, 2));
  if (firstTwo < 20 || firstTwo > 28) {
    return NextResponse.json(
      { detail: "यह पिन कोड उत्तर प्रदेश का नहीं प्रतीत होता (UP PIN range: 20xxxx to 28xxxx)" },
      { status: 400 }
    );
  }

  const upstream = await proxyFastApi(`/locations/pincode/${encodeURIComponent(cleanPin)}`, {
    method: "GET",
  });
  if (upstream && upstream.ok) {
    return NextResponse.json(await upstream.json());
  }
  return NextResponse.json(lookupPincode(cleanPin));
}
