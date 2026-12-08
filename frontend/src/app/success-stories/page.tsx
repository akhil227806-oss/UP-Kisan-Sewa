"use client";

import React from "react";
import { Award, MapPin, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { useI18n } from "@/lib/i18n";

export default function SuccessStoriesPage() {
  const { lang } = useI18n();

  const stories = [
    {
      farmerName_hi: "कालानमक धान संरक्षण एवं ODOP मॉडल",
      farmerName_en: "Kalanamak Rice Revival & ODOP Model",
      district_hi: "सिद्धार्थनगर (पूर्वांचल)",
      district_en: "Siddharthnagar (Purvanchal)",
      image: "/manjusha/kalanamak-paddy.jpg",
      innovation_hi: "काला नमक KN-3 व बौना काला नमक-101/102 की वैज्ञानिक खेती",
      innovation_en: "Released Dwarfed Cultivars KN-3, Bauna Kalanamak-101 & 102",
      achievement_hi: "विलुप्त होती 3000 वर्ष पुरानी सुगंधित किस्म का 2,000 हे. से पुनः विस्तार एवं भौगोलिक संकेतक (GI) संरक्षण।",
      achievement_en: "Revived historic aromatic Purvanchal rice from <2,000 ha decline through PPV&FRA (2012) registration and ODOP branding.",
      story_hi: "उत्तर प्रदेश सरकार की 'एक जिला एक उत्पाद' नीति व उच्च उपजशील बौनी प्रजातियों (2016 व 2017) के विकास से पूर्वांचल के किसानों को पुनः उच्च बाजार मूल्य मिल रहा है।",
      story_en: "Before 2010, tall Kalanamak plants suffered lodging and low yield. With UP Agriculture notification of Kalanamak KN-3 (2010), Bauna Kalanamak-101 (2016), and 102 (2017), plus organic cultivation, Siddharthnagar farmers regained profitability.",
      verifiedBy_hi: "कृषि ज्ञान मंजूषा भाग-1 (अध्याय 4, पृ. 32)",
      verifiedBy_en: "Krishi Gyan Manjusha Part I (Ch. 4, p. 32)",
    },
    {
      farmerName_hi: "गौ-आधारित प्राकृतिक एवं कम्पोस्ट उद्यम",
      farmerName_en: "Cow-Based Natural Farming & Compost Enterprise",
      district_hi: "अवध एवं मध्य उ.प्र.",
      district_en: "Awadh & Central UP",
      image: "/manjusha/vermicompost.jpg",
      innovation_hi: "जीवामृत, वर्मीकम्पोस्ट एवं गाजर घास (पार्थेनियम) से जैविक खाद",
      innovation_en: "Jeevamrit, Vermicompost & Parthenium Bio-Composting",
      achievement_hi: "प्रति 100 किग्रा गाजर घास से 37–45 किग्रा कम्पोस्ट तथा 5–6 टन/हे. वर्मी कम्पोस्ट से रासायनिक लागत में भारी कमी।",
      achievement_en: "Converts 100 kg harmful Parthenium weed into 37–45 kg clean compost in 4–5 months, alongside 1.0–1.5% N-rich vermicompost units.",
      story_hi: "कृषि विभाग की संस्तुति के अनुसार देशी गाय के गोबर से 1 ग्राम में 300–500 करोड़ लाभदायक सूक्ष्मजीव मिलते हैं। जीवामृत व वर्मी कम्पोस्ट अपनाकर कृषक स्वयं खाद व रोजगार दोनों सृजित कर रहे हैं।",
      story_en: "As documented in Manjusha Ch. 96, 99 & 112, 1 gram of indigenous cow dung hosts 300–500 crore beneficial microbes. Farmers adopting vermicompost sheds and Jeevamrit drums slash synthetic fertilizer bills while selling packaged compost (1–50 kg bags).",
      verifiedBy_hi: "कृषि ज्ञान मंजूषा भाग-2 (अध्याय 96, 99 व 112)",
      verifiedBy_en: "Krishi Gyan Manjusha Part II (Ch. 96, 99 & 112)",
    },
    {
      farmerName_hi: "सूक्ष्म सिंचाई व मशरूम विविधीकरण मॉडल",
      farmerName_en: "Drip Horticulture & Mushroom Value Addition",
      district_hi: "अयोध्या व बाराबंकी",
      district_en: "Ayodhya & Barabanki",
      image: "/manjusha/mushroom-cultivation.jpg",
      innovation_hi: "पराली उपयोग से मशरूम उत्पादन एवं ड्रिप-मल्च आधारित बागवानी",
      innovation_en: "Straw-Based Mushroom Enterprise & Plastic-Mulch Drip Horticulture",
      achievement_hi: "धान-गेहूँ के भूसे से शून्य अपशिष्ट आय तथा स्ट्रॉबेरी/सब्जी खेती में 40% तक सिंचाई जल की बचत।",
      achievement_en: "Zero-waste conversion of cereal straw into high-protein mushroom harvests paired with drip-mulched strawberry & vegetable cultivation.",
      story_hi: "एनडीयूएटी एवं उ.प्र. कृषि विभाग के प्रशिक्षण से लघु एवं महिला स्वयं सहायता समूह समूह पराली जलाने के बजाय उससे मशरूम स्पॉन व कम्पोस्ट द्वारा वर्ष भर अतिरिक्त आय अर्जित कर रहे हैं।",
      story_en: "Supported by KVK training programs, rural self-help groups and smallholder farmers convert surplus paddy and wheat straw into profitable Button & Oyster mushroom beds while adopting plastic mulch and drip fertigation.",
      verifiedBy_hi: "कृषि ज्ञान मंजूषा भाग-2 (अध्याय 78, 85 व 93)",
      verifiedBy_en: "Krishi Gyan Manjusha Part II (Ch. 78, 85 & 93)",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumbs
        items={[{ label: lang === "hi" ? "सफलता के मॉडल" : "Success Models" }]}
      />

      <div className="my-6">
        <SectionHeader
          title={lang === "hi" ? "उत्तर प्रदेश के सफल कृषि एवं नवाचार मॉडल" : "Verified UP Agricultural Success Models"}
          subtitle={
            lang === "hi"
              ? "उ.प्र. कृषि विभाग (कृषि ज्ञान मंजूषा) एवं एनडीयूएटी द्वारा प्रलेखित वास्तविक कृषि नवाचार एवं विविधीकरण मॉडल"
              : "Documented agricultural diversification, GI crop revival, and sustainable farming models from UP Agriculture Department's Krishi Gyan Manjusha"
          }
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stories.map((st, idx) => (
          <Card key={idx} className="flex flex-col justify-between overflow-hidden">
            <div>
              <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                <img
                  src={st.image}
                  alt={lang === "hi" ? st.farmerName_hi : st.farmerName_en}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="success" className="bg-[#15803d] text-white">
                    <MapPin className="size-3 mr-1" />
                    {lang === "hi" ? st.district_hi : st.district_en}
                  </Badge>
                </div>
              </div>

              <CardHeader className="bg-[#f8faf5]">
                <CardTitle className="text-[#14532d] flex items-center gap-1.5">
                  <Award className="size-5 text-[#eab308] shrink-0" />
                  <span>{lang === "hi" ? st.farmerName_hi : st.farmerName_en}</span>
                </CardTitle>
                <p className="text-xs font-semibold text-[#15803d] mt-1">
                  {lang === "hi" ? st.innovation_hi : st.innovation_en}
                </p>
              </CardHeader>

              <CardContent className="space-y-3 pt-4 text-xs sm:text-sm">
                <div className="p-3 bg-[#f0fdf4] border border-[#bbf7d0] rounded-lg">
                  <span className="font-bold text-[#14532d] block text-xs mb-0.5">
                    {lang === "hi" ? "मुख्य परिणाम:" : "Documented Impact:"}
                  </span>
                  <p className="text-[#15803d] font-semibold">
                    {lang === "hi" ? st.achievement_hi : st.achievement_en}
                  </p>
                </div>

                <div>
                  <span className="font-bold text-[#374151] block text-xs mb-0.5">
                    {lang === "hi" ? "मॉडल सारांश:" : "Field Summary:"}
                  </span>
                  <p className="text-[#4b5563] leading-relaxed">
                    {lang === "hi" ? st.story_hi : st.story_en}
                  </p>
                </div>
              </CardContent>
            </div>

            <div className="p-3 bg-[#f8faf5] border-t border-[#e5e7eb] flex items-center justify-between text-[11px] text-[#6b7280]">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="size-3.5 text-[#15803d]" />
                <span>{lang === "hi" ? `स्रोत: ${st.verifiedBy_hi}` : `Source: ${st.verifiedBy_en}`}</span>
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
