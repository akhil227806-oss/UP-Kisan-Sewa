"use client";

import React from "react";
import { ExternalLink, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { useI18n } from "@/lib/i18n";

export default function SourcesPage() {
  const { lang } = useI18n();

  const dataSources = [
    {
      name_en: "Krishi Gyan Manjusha (Parts I & II) — UP Dept. of Agriculture",
      name_hi: "कृषि ज्ञान मंजूषा (भाग-1 व भाग-2) — कृषि विभाग, उत्तर प्रदेश",
      url: "https://agriculture.up.gov.in/",
      purpose_en: "120 official technical chapters covering UP 9 agro-climatic zone crop varieties, NPK & micronutrient critical limits, fertilizer conversion tables, biofertilizers, natural farming, machinery, PM-KUSUM, IPM, and banned chemicals.",
      purpose_hi: "उ.प्र. के 9 कृषि जलवायु क्षेत्रों की फसल किस्में, पोषक तत्व सीमाएं, उर्वरक गुणांक, प्राकृतिक खेती, कृषि यंत्र, पीएम-कुसुम, आईपीएम व प्रतिबंधित रसायन सूची।",
      refresh_en: "Official Reference Compendium",
      refresh_hi: "आधिकारिक कृषि संदर्शिका",
    },
    {
      name_en: "Acharya Narendra Deva University of Agriculture & Technology (NDUAT)",
      name_hi: "आचार्य नरेंद्र देव कृषि एवं प्रौद्योगिकी विश्वविद्यालय (NDUAT)",
      url: "https://www.nduat.org/",
      purpose_en: "University crop recommendations (Narendra Dhan-359, NDR-2064, NDR-8501), KVK extension directory, and ATIC Farmer Helpline (1800-180-4229).",
      purpose_hi: "फसल पैकेज, उन्नत किस्में, केवीके डायरेक्टरी एवं ATIC किसान हेल्पलाइन (1800-180-4229)।",
      refresh_en: "Weekly / Seasonal Review",
      refresh_hi: "साप्ताहिक / मौसमी समीक्षा",
    },
    {
      name_en: "India Meteorological Department (IMD Mausam)",
      name_hi: "भारत मौसम विज्ञान विभाग (IMD Mausam)",
      url: "https://mausam.imd.gov.in/",
      purpose_en: "District-wise temperature, rainfall alerts, and Gramin Krishi Mausam Sewa (GKMS) bulletins.",
      purpose_hi: "जनपद-वार तापमान, वर्षा व कृषि मौसम बुलेटिन।",
      refresh_en: "Daily (24 hours)",
      refresh_hi: "दैनिक",
    },
    {
      name_en: "PM-KISAN Official Portal",
      name_hi: "पीएम-किसान आधिकारिक पोर्टल",
      url: "https://pmkisan.gov.in/",
      purpose_en: "PM Kisan Samman Nidhi eligibility criteria, Aadhaar DBT installment status, and e-KYC guidelines.",
      purpose_hi: "प्रधानमंत्री किसान सम्मान निधि पात्रता, ई-केवाईसी एवं हेल्पलाइन।",
      refresh_en: "Regular Verification",
      refresh_hi: "नियमित सत्यापन",
    },
    {
      name_en: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
      name_hi: "प्रधानमंत्री फसल बीमा योजना (PMFBY)",
      url: "https://pmfby.gov.in/",
      purpose_en: "Notified crop insurance premium rates (Kharif 2%, Rabi 1.5%, Horticulture 5%) and claim procedures.",
      purpose_hi: "फसल बीमा प्रीमियम दरें व दावा प्रक्रिया।",
      refresh_en: "Seasonal Notifications",
      refresh_hi: "मौसमी अधिसूचना",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumbs
        items={[{ label: lang === "hi" ? "डेटा स्रोत एवं सत्यापन नीति" : "Data Sources & Verification" }]}
      />

      <div className="my-6">
        <SectionHeader
          title={lang === "hi" ? "डेटा स्रोत एवं सत्यापन नीति" : "Data Sources & Verification Policy"}
          subtitle={
            lang === "hi"
              ? "पारदर्शिता, विश्वसनीयता एवं प्रामाणिक कृषि जानकारी का संकल्प"
              : "Our Commitment to Institutional Transparency, Authenticity & Verified Agronomic References"
          }
        />
      </div>

      <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6 text-sm sm:text-base text-[#374151] leading-relaxed mb-8">
        <div>
          <h3 className="font-bold text-[#14532d] text-lg mb-2">
            {lang === "hi" ? "सत्यापन नीति के मूल सिद्धांत" : "Core Principles of Data Governance"}
          </h3>
          <p>
            {lang === "hi"
              ? "नरेंद्र कृषि का नियम है कि कोई भी मनगढ़ंत या असत्यापित कीटनाशक डोज अथवा सरकारी योजना की जानकारी प्रकाशित नहीं की जाएगी। प्रत्येक सार्वजनिक पृष्ठ पर स्रोत संस्थान का नाम, आधिकारिक लिंक एवं समीक्षा तिथि प्रदर्शित की जाती है।"
              : "Narendra Krishi enforces strict content governance: no speculative pesticide dosages, synthetic farm stories, or unverified scheme rules are published. Crop recommendations, NPK rates, banned chemical advisories, and field photographs are grounded in UP Department of Agriculture (Krishi Gyan Manjusha Parts I & II) and NDUAT publications."}
          </p>
        </div>

        <div className="space-y-4">
          {dataSources.map((ds, idx) => (
            <div key={idx} className="p-4 bg-[#f8faf5] border border-[#e5e7eb] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="font-bold text-sm text-[#14532d] flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-[#15803d] shrink-0" />
                  <span>{lang === "hi" ? ds.name_hi : ds.name_en}</span>
                </h4>
                <p className="text-xs text-[#4b5563] mt-1">{lang === "hi" ? ds.purpose_hi : ds.purpose_en}</p>
                <span className="text-[11px] text-[#6b7280] block mt-0.5">
                  {lang === "hi" ? "अद्यतन आवृत्ति: " : "Update Frequency: "}
                  {lang === "hi" ? ds.refresh_hi : ds.refresh_en}
                </span>
              </div>
              <a
                href={ds.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#15803d] hover:underline shrink-0"
              >
                <span>{lang === "hi" ? "आधिकारिक वेबसाइट" : "Official Website"}</span>
                <ExternalLink className="size-3.5" />
              </a>
            </div>
          ))}
        </div>

        <SourceBadge
          sourceName={lang === "hi" ? "नरेंद्र कृषि संपादकीय व तकनीकी प्रकोष्ठ" : "Narendra Krishi Editorial & Agronomy Review"}
          updatedAt="2026-04-01"
        />
      </div>
    </div>
  );
}
