"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useI18n } from "@/lib/i18n";

export default function FaqPage() {
  const { lang } = useI18n();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q_en: "Is farmer registration on the Narendra Krishi portal completely free?",
      q_hi: "क्या नरेंद्र कृषि पोर्टल पर पंजीकरण करना निःशुल्क है?",
      a_en: "Yes, farmer registration, crop advisories, Manjusha reference guides, and asking agricultural scientists via Ask an Expert or KCC/ATIC helplines are 100% free services.",
      a_hi: "हाँ, किसानों के लिए पंजीकरण, फसल परामर्श एवं वैज्ञानिकों से प्रश्न पूछना पूर्णतः निःशुल्क सेवा है।",
    },
    {
      q_en: "Where do the crop varieties, fertilizer ratios, and IPM doses on this portal come from?",
      q_hi: "पोर्टल पर दी गई फसल किस्में, उर्वरक अनुपात व कीट-रोग उपचार कहाँ से लिए गए हैं?",
      a_en: "Agronomic packages, zone-wise wheat & paddy varieties, nutrient deficiency limits, natural farming recipes (Jeevamrit/Neemastra), and banned chemical lists are sourced directly from the UP Department of Agriculture's 'Krishi Gyan Manjusha' (Parts I & II) and NDUAT Kumarganj extension publications.",
      a_hi: "सभी फसल संस्तुतियाँ, किस्में, एनपीके अनुपात, प्राकृतिक खेती व निषिद्ध रसायन सूची उ.प्र. कृषि विभाग की 'कृषि ज्ञान मंजूषा' (भाग 1 व 2) तथा NDUAT कुमारगंज के प्रकाशनों से संकलित हैं।",
    },
    {
      q_en: "What is the official NDUAT ATIC Farmer Helpline toll-free number?",
      q_hi: "एनडीयूएटी (NDUAT) कृषि तकनीकी सूचना केन्द्र का टोल-फ्री हेल्पलाइन नंबर क्या है?",
      a_en: "Farmers can call NDUAT's Directorate of Extension Agricultural Technology Information Centre (ATIC) toll-free on 1800-180-4229 (launched 04 August 2026) or the national Kisan Call Centre at 1800-180-1551.",
      a_hi: "किसान एनडीयूएटी प्रसार निदेशालय के कृषि तकनीकी सूचना केन्द्र (ATIC) के टोल-फ्री नंबर 1800-180-4229 अथवा किसान कॉल सेंटर 1800-180-1551 पर निःशुल्क सलाह ले सकते हैं।",
    },
    {
      q_en: "How quickly are questions submitted under 'Ask an Expert' answered?",
      q_hi: "विशेषज्ञ से प्रश्न पूछने पर उत्तर कितने समय में प्राप्त होता है?",
      a_en: "Submitted questions receive a tracking ID (UKS-2026-XXXX) and are normally reviewed by agricultural experts within 24–48 working hours. You can monitor the response status inside your Farmer Dashboard.",
      a_hi: "सामान्यतः कार्यदिवसों में 24 से 48 घंटे के भीतर कृषि विशेषज्ञ आपके प्रश्न की समीक्षा कर उत्तर प्रेषित करते हैं, जिसे आप अपने डैशबोर्ड पर देख सकते हैं।",
    },
    {
      q_en: "Is Narendra Krishi an official Government (gov.in) website?",
      q_hi: "क्या यह कोई आधिकारिक सरकारी (gov.in) पोर्टल है?",
      a_en: "No. Narendra Krishi is an independent academic and digital farmer-support platform developed under MCAET / NDUAT Kumarganj, Ayodhya. For scheme applications, it links directly to verified .gov.in and .nic.in portals.",
      a_hi: "नहीं, यह एक स्वतंत्र डिजिटल कृषि सहायता मंच है जिसे MCAET / NDUAT कुमारगंज, अयोध्या के अकादमिक सहयोग से विकसित किया गया है। योजनाओं के आवेदन हेतु यह केवल .gov.in / .nic.in पोर्टलों से जोड़ता है।",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumbs
        items={[{ label: lang === "hi" ? "सामान्य प्रश्न (FAQ)" : "FAQ" }]}
      />

      <div className="my-6">
        <SectionHeader
          title={lang === "hi" ? "अक्सर पूछे जाने वाले प्रश्न (FAQ)" : "Frequently Asked Questions"}
          subtitle={
            lang === "hi"
              ? "नरेंद्र कृषि पोर्टल उपयोग, एनडीयूएटी हेल्पलाइन एवं किसान सेवाओं से संबंधित मुख्य प्रश्न"
              : "Common questions regarding portal access, NDUAT ATIC helpline 1800-180-4229, and agronomic data verification"
          }
        />
      </div>

      <div className="space-y-3 mb-8">
        {faqs.map((f, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className="bg-white border border-[#e5e7eb] rounded-xl overflow-hidden shadow-xs">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full p-4 text-left font-bold text-sm sm:text-base text-[#14532d] flex items-center justify-between gap-3 hover:bg-[#f8faf5] cursor-pointer"
              >
                <span>{lang === "hi" ? f.q_hi : f.q_en}</span>
                {isOpen ? <ChevronUp className="size-5 shrink-0 text-[#15803d]" /> : <ChevronDown className="size-5 shrink-0 text-[#6b7280]" />}
              </button>
              {isOpen && (
                <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-[#4b5563] border-t border-[#f3f4f6] leading-relaxed">
                  {lang === "hi" ? f.a_hi : f.a_en}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
