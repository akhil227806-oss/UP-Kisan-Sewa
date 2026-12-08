"use client";

import React from "react";
import { Phone, Clock, ShieldCheck, Calendar, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Alert } from "@/components/ui/Alert";
import { useI18n } from "@/lib/i18n";

export default function HelplinePage() {
  const { lang } = useI18n();

  const aticServices = [
    {
      en: "Resolution of field & agricultural problems",
      hi: "कृषि सम्बन्धी समस्याओं का समाधान",
    },
    {
      en: "Guidance on improved agricultural technologies",
      hi: "उन्नत कृषि तकनीक की जानकारी",
    },
    {
      en: "Crop protection & disease control advisory",
      hi: "फसल सुरक्षा एवं रोग नियंत्रण सलाह",
    },
    {
      en: "Soil testing & nutrient management guidance",
      hi: "मृदा जाँच एवं पोषण प्रबंधन मार्गदर्शन",
    },
    {
      en: "Direct consultation by university scientists",
      hi: "विशेषज्ञों द्वारा सही परामर्श",
    },
  ];

  const helplines = [
    {
      title_en: "NDUAT ATIC Farmer Helpline (Directorate of Extension)",
      title_hi: "एनडीयूएटी कृषि तकनीकी सूचना केन्द्र (ATIC) कृषक हेल्पलाइन",
      number: "1800-180-4229",
      dial: "18001804229",
      tollFree: true,
      timing_en: "University working hours (Launched 04 August 2026)",
      timing_hi: "विश्वविद्यालय कार्यदिवसों में (शुभारम्भ: 04 अगस्त 2026)",
      scope_en:
        "Crop problem resolution, improved farming practices, crop protection & disease control, soil health & nutrient management, and expert consultation from Acharya Narendra Deva University of Agriculture and Technology (NAAC A++), Kumarganj, Ayodhya - 224229.",
      scope_hi:
        "कृषि समस्याओं का समाधान, उन्नत तकनीक, फसल सुरक्षा व रोग नियंत्रण, मृदा जाँच व पोषण प्रबंधन तथा विशेषज्ञ परामर्श (आचार्य नरेंद्र देव कृषि एवं प्रौद्योगिकी विश्वविद्यालय, कुमारगंज, अयोध्या - 224229)।",
      source_en: "Directorate of Extension, NDUAT Kumarganj, Ayodhya",
      source_hi: "प्रसार निदेशालय, NDUAT कुमारगंज, अयोध्या",
    },
    {
      title_en: "Kisan Call Centre (KCC) — Govt. of India",
      title_hi: "किसान कॉल सेंटर (KCC) भारत सरकार",
      number: "1800-180-1551",
      dial: "18001801551",
      tollFree: true,
      timing_en: "6:00 AM to 10:00 PM (All 7 days of the week)",
      timing_hi: "प्रातः 6:00 बजे से रात्रि 10:00 बजे तक (सप्ताह के सातों दिन)",
      scope_en:
        "Crop diseases, sowing schedules, weather alerts, fertilizers, seeds, and immediate expert advisory in 22 Indian languages including Hindi.",
      scope_hi:
        "फसल रोग, बुवाई सलाह, मौसम, खाद-बीज एवं विशेषज्ञ परामर्श (22 भारतीय भाषाओं में)।",
      source_en: "Ministry of Agriculture & Farmers Welfare, Govt. of India",
      source_hi: "कृषि एवं किसान कल्याण मंत्रालय, भारत सरकार",
    },
    {
      title_en: "UP Agriculture Department Toll-Free Helpline",
      title_hi: "उ.प्र. कृषि विभाग टोल-फ्री हेल्पलाइन",
      number: "1800-120-1044",
      dial: "18001201044",
      tollFree: true,
      timing_en: "10:00 AM to 5:00 PM (Working days)",
      timing_hi: "कार्यदिवसों में 10:00 AM से 5:00 PM",
      scope_en:
        "Farm mechanization token queries, certified seed subsidies, DBT registration assistance, and state agriculture portal support (upagripardarshi.gov.in).",
      scope_hi:
        "कृषि यंत्रीकरण टोकन, बीज वितरण, सरकारी अनुदान व पंजीकरण पूछताछ।",
      source_en: "Department of Agriculture, Uttar Pradesh",
      source_hi: "कृषि विभाग, उत्तर प्रदेश",
    },
    {
      title_en: "PM-KISAN Samman Nidhi Helpline",
      title_hi: "पीएम किसान सम्मान निधि हेल्पलाइन",
      number: "155261 / 011-24300606",
      dial: "155261",
      tollFree: false,
      timing_en: "Office Hours (Mon–Fri)",
      timing_hi: "कार्यालय समय",
      scope_en:
        "Installment tracking, e-KYC status checks, land seeding verification, and bank Aadhaar DBT linking support.",
      scope_hi: "किस्त स्थिति, ई-केवाईसी एवं बैंक खाता आधार सीडिंग सहायता।",
      source_en: "pmkisan.gov.in",
      source_hi: "pmkisan.gov.in",
    },
    {
      title_en: "NDUAT University Extension Switchboard",
      title_hi: "एनडीयूएटी विश्वविद्यालय विस्तार संपर्क सूत्र",
      number: "05270-262024",
      dial: "05270262024",
      tollFree: false,
      timing_en: "9:30 AM to 5:00 PM (Working days)",
      timing_hi: "कार्यदिवसों में 9:30 AM से 5:00 PM",
      scope_en:
        "University research extension office, foundation/certified seed availability, and KVK Kumarganj training schedules.",
      scope_hi: "विश्वविद्यालय वैज्ञानिक सलाह, उन्नत बीज उपलब्धता व केवीके प्रशिक्षण।",
      source_en: "NDUAT Kumarganj, Ayodhya",
      source_hi: "NDUAT कुमारगंज, अयोध्या",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumbs
        items={[{ label: lang === "hi" ? "कृषि हेल्पलाइन" : "Helplines" }]}
      />

      <div className="my-6">
        <SectionHeader
          title={
            lang === "hi"
              ? "सत्यापित कृषि आपातकालीन एवं सहायता हेल्पलाइन"
              : "Verified Agriculture & Farmer Helplines"
          }
          subtitle={
            lang === "hi"
              ? "एनडीयूएटी (ATIC), भारत सरकार एवं उत्तर प्रदेश कृषि विभाग द्वारा संचालित प्रामाणिक किसान सहायता नंबर"
              : "Official toll-free helplines from NDUAT Directorate of Extension (ATIC), Govt. of India (KCC), and Uttar Pradesh Dept. of Agriculture"
          }
        />
      </div>

      {/* Featured NDUAT ATIC Toll-Free Helpline Banner */}
      <div className="bg-white border-2 border-[#15803d]/40 rounded-2xl overflow-hidden shadow-sm mb-8 grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-6 bg-[#fefce8] flex items-center justify-center p-2 border-b md:border-b-0 md:border-r border-[#e5e7eb]">
          <img
            src="/helpline/nduat-atic-helpline.jpg"
            alt="NDUAT Agricultural Technology Information Centre (ATIC) Farmer Helpline 18001804229"
            className="w-full h-auto rounded-xl object-contain"
          />
        </div>
        <div className="md:col-span-6 p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="success" size="sm">
                <ShieldCheck className="size-3.5 mr-1" />
                {lang === "hi" ? "एनडीयूएटी (NAAC A++)" : "NDUAT (NAAC A++)"}
              </Badge>
              <Badge variant="accent" size="sm">
                <Calendar className="size-3 mr-1" />
                {lang === "hi" ? "04 अगस्त 2026 को शुभारम्भ" : "Launched 04 Aug 2026"}
              </Badge>
            </div>

            <h2 className="text-lg sm:text-xl font-black text-[#14532d]">
              {lang === "hi"
                ? "कृषि तकनीकी सूचना केन्द्र (ATIC) — प्रसार निदेशालय"
                : "Agricultural Technology Information Centre (ATIC) — Directorate of Extension"}
            </h2>
            <p className="text-xs text-[#4b5563]">
              {lang === "hi"
                ? "आचार्य नरेंद्र देव कृषि एवं प्रौद्योगिकी विश्वविद्यालय, कुमारगंज, अयोध्या - 224229"
                : "Acharya Narendra Deva University of Agriculture & Technology, Kumarganj, Ayodhya - 224229"}
            </p>

            <ul className="space-y-1.5 pt-1 text-xs text-[#374151]">
              {aticServices.map((srv, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="size-3.5 text-[#15803d] shrink-0 mt-0.5" />
                  <span>{lang === "hi" ? srv.hi : srv.en}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="tel:18001804229"
            className="inline-flex items-center justify-center gap-2 bg-[#14532d] hover:bg-[#15803d] text-white px-5 py-3 rounded-xl font-black text-base shadow-sm transition-colors"
          >
            <Phone className="size-5 text-[#fde047]" />
            <span>
              {lang === "hi" ? "टोल-फ्री कॉल: 1800-180-4229" : "Call ATIC Toll-Free: 1800-180-4229"}
            </span>
          </a>
        </div>
      </div>

      {/* All Official Helplines List */}
      <div className="space-y-4 mb-8">
        {helplines.map((hl, idx) => (
          <Card key={idx} className="p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#f3f4f6] pb-4 mb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-[#14532d]">
                    {lang === "hi" ? hl.title_hi : hl.title_en}
                  </h3>
                  {hl.tollFree && (
                    <Badge variant="success" size="sm">
                      {lang === "hi" ? "निःशुल्क टोल-फ्री" : "Toll-Free"}
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-[#6b7280] flex items-center gap-1.5 mt-1">
                  <Clock className="size-3.5 text-[#f97316]" />
                  <span>
                    {lang === "hi" ? `समय: ${hl.timing_hi}` : `Hours: ${hl.timing_en}`}
                  </span>
                </p>
              </div>

              <a
                href={`tel:${hl.dial}`}
                className="inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#14532d] text-white px-4 py-2.5 rounded-xl font-bold text-sm sm:text-base shadow-xs shrink-0"
              >
                <Phone className="size-4" />
                <span>{hl.number}</span>
              </a>
            </div>

            <p className="text-xs sm:text-sm text-[#374151] leading-relaxed mb-3">
              <strong className="text-[#14532d]">
                {lang === "hi" ? "सहायता क्षेत्र: " : "Scope of Support: "}
              </strong>
              {lang === "hi" ? hl.scope_hi : hl.scope_en}
            </p>

            <SourceBadge sourceName={lang === "hi" ? hl.source_hi : hl.source_en} updatedAt="2026-08-04" />
          </Card>
        ))}
      </div>

      <Alert
        type="warning"
        title={lang === "hi" ? "सावधानी सूचना" : "Security Notice"}
      >
        {lang === "hi"
          ? "किसी भी फर्जी या अनाधिकृत नंबर पर व्यक्तिगत बैंक खाता नंबर, एटीएम पिन या ओटीपी साझा न करें। सभी आधिकारिक कृषि हेल्पलाइन केवल निःशुल्क मार्गदर्शन हेतु हैं।"
          : "Never share bank account numbers, ATM PINs, or OTPs with callers claiming to offer subsidies. All official agricultural helplines provide free advisory only."}
      </Alert>
    </div>
  );
}
