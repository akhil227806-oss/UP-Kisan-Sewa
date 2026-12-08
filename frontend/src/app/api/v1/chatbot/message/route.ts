import { NextRequest, NextResponse } from "next/server";
import { persistCollectionUpsert } from "@/lib/auth-helper";
import { NO_STORE_HEADERS, proxyFastApi } from "@/lib/proxy-helper";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const upstream = await proxyFastApi(
    "/chatbot/message",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
    3000
  );
  if (upstream && upstream.ok) {
    return NextResponse.json(await upstream.json(), { headers: NO_STORE_HEADERS });
  }

  const msg = String(body.message || "").toLowerCase();
  const lang = body.lang === "hi" ? "hi" : "en";
  const sessionId = String(body.session_id || `sess-${Date.now()}`);

  let reply = "";
  let suggested_actions: { label: string; href: string }[] = [
    { label: lang === "hi" ? "फसल कैलेंडर" : "Crop Calendar", href: "/crop-calendar" },
    { label: lang === "hi" ? "विशेषज्ञ से पूछें" : "Ask Expert", href: "/ask-expert" },
  ];

  if (msg.includes("rust") || msg.includes("रतुआ") || msg.includes("गेहूं") || msg.includes("wheat")) {
    reply =
      lang === "hi"
        ? "गेहूँ में पीला रतुआ (Yellow Rust) दिखे तो तुरंत प्रोपिकोनाजोल 25% EC (1 मिली/लीटर पानी) का छिड़काव करें। NDUAT व कृषि ज्ञान मंजूषा अनुसार DBW-187, HD-2967 व K-9107 प्रमुख किस्में हैं।"
        : "For Yellow Rust in Wheat, spray Propiconazole 25% EC @ 1 ml/L of water immediately. Krishi Gyan Manjusha recommends DBW-187, HD-2967, PBW-343, and KRL-19/210 (for sodic soils).";
    suggested_actions = [
      { label: lang === "hi" ? "गेहूँ विवरण" : "Wheat Package", href: "/crops/gehu-sample" },
      { label: lang === "hi" ? "कीट व रोग नियंत्रण" : "Disease Advisory", href: "/diseases" },
    ];
  } else if (msg.includes("pm-kisan") || msg.includes("kisan") || msg.includes("किस्त") || msg.includes("subsidy") || msg.includes("सब्सिडी") || msg.includes("योजना")) {
    reply =
      lang === "hi"
        ? "PM-KISAN के तहत ₹6,000/वर्ष (3 किस्तें), PMFBY फसल बीमा व PM-KUSUM सोलर पंप पर 60% तक अनुदान उपलब्ध है। आधार e-KYC व फार्मर रजिस्ट्री पूर्ण रखें।"
        : "Under PM-KISAN, eligible farmers receive ₹6,000/year in 3 installments, plus UP PM-KUSUM solar pump subsidy (up to 60%) and PMFBY crop insurance. Ensure Aadhaar e-KYC and Land Seeding are active.";
    suggested_actions = [
      { label: lang === "hi" ? "सरकारी योजनाएँ" : "Welfare Schemes", href: "/schemes" },
    ];
  } else if (msg.includes("धान") || msg.includes("paddy") || msg.includes("rice") || msg.includes("खरपतवार") || msg.includes("weed")) {
    reply =
      lang === "hi"
        ? "धान में खरपतवार नियंत्रण हेतु रोपाई के 2–3 दिन के भीतर प्रेटीलाक्लोर 50% EC (1.5 लीटर/हे.) या 20 दिन बाद बिसपायरीबैक सोडियम का प्रयोग करें। प्रमुख किस्में: नरेंद्र-359, सरजू-52 व कालानमक KN-3।"
        : "In Paddy, apply Pretilachlor 50% EC @ 1.5 L/ha within 3 days of transplanting or Bispyribac Sodium 10% SC at 15–20 DAT. Key UP varieties: Narendra-359, Sarjoo-52, Kalanamak KN-3 & Bauna Kalanamak 101/102.";
    suggested_actions = [
      { label: lang === "hi" ? "धान पैकेज" : "Paddy Guide", href: "/crops/dhan-sample" },
      { label: lang === "hi" ? "कालानमक धान" : "Kalanamak GI Rice", href: "/crops/kalanamak-sample" },
    ];
  } else if (msg.includes("npk") || msg.includes("खाद") || msg.includes("उर्वरक") || msg.includes("fertilizer")) {
    reply =
      lang === "hi"
        ? "मृदा स्वास्थ्य कार्ड के अनुसार संतुलित NPK (गेहूँ हेतु 120:60:40 किग्रा/हे. + जिंक सल्फेट 25 किग्रा/हे.) व ट्राइकोडर्मा/राइजोबियम जैव उर्वरकों का उपयोग करें।"
        : "Apply Soil Health Card-guided NPK (Wheat: 120:60:40 kg/ha + 25 kg Zinc Sulphate/ha; Moong/Gram: 20:40:20 kg/ha + 20 kg Sulphur/ha) combined with Rhizobium/PSB and Trichoderma.";
    suggested_actions = [
      { label: lang === "hi" ? "बीज एवं उर्वरक" : "Seeds & Fertilizers", href: "/seeds-fertilizers" },
    ];
  } else {
    reply =
      lang === "hi"
        ? "त्वरित कृषि सलाह हेतु आप हमारे फसल कैलेंडर, कीट नियंत्रण या NDUAT ATIC टोल-फ्री हेल्पलाइन 1800-180-4229 / KCC 1800-180-1551 का उपयोग कर सकते हैं।"
        : "For verified UP agronomy support, explore the 12-Month Crop Calendar, Pest Control Guide, or call the NDUAT ATIC Toll-Free Helpline (1800-180-4229) / KCC (1800-180-1551).";
    suggested_actions = [
      { label: lang === "hi" ? "फसल कैलेंडर" : "Crop Calendar", href: "/crop-calendar" },
      { label: lang === "hi" ? "हेल्पलाइन 1800-180-4229" : "NDUAT Helpline", href: "/helpline" },
    ];
  }

  const logId = `chat_${Date.now()}`;
  await persistCollectionUpsert("chat_logs", "id", logId, {
    id: logId,
    session_id: sessionId,
    message: body.message,
    reply,
    lang,
    created_at: new Date().toISOString(),
  });

  return NextResponse.json(
    {
      reply,
      session_id: sessionId,
      suggested_actions,
    },
    { headers: NO_STORE_HEADERS }
  );
}
