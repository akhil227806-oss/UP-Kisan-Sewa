"use client";

import React from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Alert } from "@/components/ui/Alert";
import { useI18n } from "@/lib/i18n";

export default function DisclaimerPage() {
  const { lang } = useI18n();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumbs
        items={[{ label: lang === "hi" ? "अस्वीकरण (Disclaimer)" : "Disclaimer" }]}
      />

      <div className="my-6">
        <SectionHeader
          title={lang === "hi" ? "अस्वीकरण एवं कानूनी स्थिति" : "Legal Disclaimer & Status"}
          subtitle={
            lang === "hi"
              ? "नरेंद्र कृषि की संवैधानिक एवं विधिक स्थिति"
              : "Scope of Information & Institutional Attribution"
          }
        />
      </div>

      <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6 text-sm sm:text-base text-[#374151] leading-relaxed">
        <Alert
          type="warning"
          title={lang === "hi" ? "स्वतंत्र डिजिटल कृषि मंच (Independent Platform)" : "Independent Academic Digital Agriculture Platform"}
        >
          {lang === "hi"
            ? "नरेंद्र कृषि एक स्वतंत्र डिजिटल कृषि सहायता मंच है। यह भारत सरकार अथवा उत्तर प्रदेश सरकार की आधिकारिक सरकारी (gov.in) वेबसाइट नहीं है।"
            : "Narendra Krishi is an independent academic agricultural information portal developed at MCAET / NDUAT, Kumarganj, Ayodhya. It is not an official government (gov.in) portal."}
        </Alert>

        <div>
          <h3 className="font-bold text-[#14532d] text-lg mb-1">
            {lang === "hi" ? "1. सरकारी प्रतीकों का अनाधिकृत प्रयोग न करना" : "1. Non-Use of State Emblems"}
          </h3>
          <p>
            {lang === "hi"
              ? "यह मंच भारत के राज्य प्रतीक (State Emblem of India) अथवा 'सरकारी' शब्द का अनाधिकृत प्रयोग नहीं करता है। यह आचार्य नरेंद्र देव कृषि एवं प्रौद्योगिकी विश्वविद्यालय (NDUAT), कुमारगंज, अयोध्या के शैक्षणिक परिवेश में विकसित किसान सूचना संदर्शिका है।"
              : "This platform does not display the State Emblem of India or represent itself as a statutory government authority. It serves purely as a curated digital extension guide inspired by DBIM/GIGW accessibility principles."}
          </p>
        </div>

        <div>
          <h3 className="font-bold text-[#14532d] text-lg mb-1">
            {lang === "hi" ? "2. कृषि परामर्श की प्रकृति" : "2. Nature of Agronomic Advisory"}
          </h3>
          <p>
            {lang === "hi"
              ? "इस मंच पर उपलब्ध सभी फसल संस्तुतियाँ एवं रोग निदान उ.प्र. कृषि विभाग (कृषि ज्ञान मंजूषा भाग 1 व 2) व एनडीयूएटी प्रकाशनों से संकलित हैं। रसायनों के बड़े पैमाने पर प्रयोग से पूर्व स्थानीय कृषि रक्षा इकाई अथवा टोल-फ्री हेल्पलाइन 1800-180-4229 से परामर्श अवश्य लें।"
              : "All crop packages, soil nutrient limits, and pest management schedules are compiled from UP Agriculture Department's Krishi Gyan Manjusha (Parts I & II) and NDUAT publications. Before large-scale chemical application, always verify local field conditions with your block plant-protection unit or call NDUAT ATIC Toll-Free 1800-180-4229."}
          </p>
        </div>

        <div>
          <h3 className="font-bold text-[#14532d] text-lg mb-1">
            {lang === "hi" ? "3. बाह्य सरकारी पोर्टल लिंक" : "3. Outbound Official Government Portals"}
          </h3>
          <p>
            {lang === "hi"
              ? "सभी सरकारी योजनाओं (जैसे पीएम-किसान, पीएम फसल बीमा, कुसुम आदि) के लिए दिए गए आवेदन लिंक उपयोगकर्ताओं की सुविधा हेतु केवल सत्यापित .gov.in / .nic.in / nduat.org पोर्टलों पर ले जाते हैं।"
              : "All welfare scheme and mandi application links route strictly to verified .gov.in, .nic.in, or nduat.org websites so farmers submit applications only on authentic official portals."}
          </p>
        </div>
      </div>
    </div>
  );
}
