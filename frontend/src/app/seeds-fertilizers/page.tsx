"use client";

import React, { useState } from "react";
import { FlaskConical, ShieldCheck, Layers } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { useI18n } from "@/lib/i18n";

export default function SeedsFertilizersPage() {
  const { lang } = useI18n();
  const [tab, setTab] = useState<"seeds" | "fertilizers" | "deficiency">("seeds");

  const seeds = [
    {
      crop_hi: "गेहूँ (जैव संवर्धित)",
      crop_en: "Wheat (Biofortified)",
      variety_hi: "डीबीडब्ल्यू 187 (करन वंदना) व पीबीडब्ल्यू 757",
      variety_en: "DBW 187 (Karan Vandana) & PBW 757",
      breeder_hi: "आईसीएआर / उ.प्र. कृषि विभाग (मंजूषा अध्याय 110)",
      breeder_en: "ICAR / UP Seed Corp (Manjusha Ch. 110)",
      seedRate_hi: "100 किग्रा/हे. (समय से), 125 किग्रा/हे. (पछेती)",
      seedRate_en: "100 kg/ha (timely sown); 125 kg/ha (late sown)",
      treatment_hi: "कार्बेन्डाजिम 2 ग्राम + थीरम 2 ग्राम प्रति किग्रा बीज + एजोटोबैक्टर 2 किग्रा/एकड़",
      treatment_en: "Carbendazim 2g + Thiram 2g per kg seed + Azotobacter biofertilizer @ 2 kg/acre",
      features_hi: "DBW-187 (2021) में आयरन 43.1 ppm व औसत उपज 48.8–61 कुंतल/हे.; PBW-757 में जिंक 42.3 ppm; ऊसर हेतु KRL-19 व KRL-210।",
      features_en: "DBW-187 (2021) delivers 43.1 ppm Iron & 48.8–61 q/ha yield; PBW-757 provides 42.3 ppm Zinc; KRL-19 & KRL-210 for sodic soils.",
      source_hi: "कृषि ज्ञान मंजूषा भाग-1 (अध्याय 24) व भाग-2 (अध्याय 110)",
      source_en: "Krishi Gyan Manjusha Part I (Ch. 24) & Part II (Ch. 110)",
    },
    {
      crop_hi: "धान व कालानमक",
      crop_en: "Paddy & Kalanamak",
      variety_hi: "नरेंद्र धान 359, सरजू-52 व बौना कालानमक-101/102",
      variety_en: "Narendra Dhan 359, Sarjoo-52 & Bauna Kalanamak-101/102",
      breeder_hi: "NDUAT कुमारगंज, अयोध्या व उ.प्र. कृषि विभाग",
      breeder_en: "NDUAT Kumarganj, Ayodhya & UP Agriculture Dept",
      seedRate_hi: "30-35 किग्रा/हे. (रोपाई); संकर: 15-20 किग्रा/हे.",
      seedRate_en: "30–35 kg/ha (transplanting); Hybrids: 15–20 kg/ha",
      treatment_hi: "स्ट्रेप्टोसाइक्लिन 1 ग्राम + थीरम 25 ग्राम (25 किग्रा बीज) + 1.5 किग्रा एजोटोबैक्टर जड़ उपचार",
      treatment_en: "Streptocycline 1g + Thiram 25g (25 kg seed); seedling root dip in 1.5 kg biofertilizer/4 L water per acre",
      features_hi: "NDR-359 व सरजू-52 मध्यम अवधि (120–140 दिन, 55–60 कुंतल/हे.)। कालानमक KN-3 व बौना-101 सिद्धार्थनगर ODOP सुगंधित किस्में।",
      features_en: "NDR-359 & Sarjoo-52 mature in 120–140 days (55–60 q/ha). Kalanamak KN-3 & Bauna-101/102 are notified GI/ODOP aromatic varieties.",
      source_hi: "कृषि ज्ञान मंजूषा भाग-1 (अध्याय 1 व 4)",
      source_en: "Krishi Gyan Manjusha Part I (Ch. 1 & 4)",
    },
    {
      crop_hi: "सरसों / राई",
      crop_en: "Mustard / Rai",
      variety_hi: "नरेंद्र राई 1 (NDR 8501) व बायो-संवर्धित पूसा मस्टर्ड",
      variety_en: "Narendra Rai 1 (NDR 8501)",
      breeder_hi: "NDUAT कुमारगंज, अयोध्या",
      breeder_en: "NDUAT Kumarganj, Ayodhya",
      seedRate_hi: "4–5 किग्रा/हेक्टेयर",
      seedRate_en: "4–5 kg/ha",
      treatment_hi: "मेटालेक्सिल 6 ग्राम/किग्रा बीज (सफेद रतुआ रोधी) + 200 ग्राम एजोटोबैक्टर/एकड़",
      treatment_en: "Metalaxyl 6g/kg seed (White Rust) + Azotobacter 200g/acre seed coat",
      features_hi: "अवधि 120–125 दिन, तेल 40–41%, सफेद रतुआ सहनशील, उपज 20–22 कुंतल/हे.।",
      features_en: "Maturity 120–125 days, 40–41% oil content, white rust tolerant, yield 20–22 q/ha.",
      source_hi: "NDUAT तिलहन अनुभाग व मंजूषा भाग-1",
      source_en: "NDUAT Oilseeds Section & Manjusha Part I",
    },
  ];

  // Verified chemical fertilizer table from Krishi Gyan Manjusha Part II, Ch. 118 (p. 450)
  const chemicalFactors = [
    { name: "Urea (यूरिया)", n: "46%", p: "—", k: "—", zn: "—", factor: "2.2 kg Urea per 1 kg N" },
    { name: "Calcium Ammonium Nitrate (CAN)", n: "25%", p: "—", k: "—", zn: "—", factor: "4.0 kg CAN per 1 kg N" },
    { name: "Ammonium Sulphate", n: "20%", p: "—", k: "—", zn: "—", factor: "5.0 kg AS per 1 kg N" },
    { name: "Single Super Phosphate (SSP)", n: "—", p: "16%", k: "—", zn: "—", factor: "6.25 kg SSP per 1 kg P2O5" },
    { name: "Muriate of Potash (MOP)", n: "—", p: "—", k: "60%", zn: "—", factor: "1.7 kg MOP per 1 kg K2O" },
    { name: "Di-Ammonium Phosphate (DAP)", n: "18%", p: "46%", k: "—", zn: "—", factor: "5.5 (N) / 2.2 (P) per 1 kg" },
    { name: "NPK 15:15:15", n: "15%", p: "15%", k: "15%", zn: "—", factor: "6.7 kg per 1 kg N/P/K" },
    { name: "NPK 12:32:16", n: "12%", p: "32%", k: "16%", zn: "—", factor: "8.3 (N) / 3.1 (P) / 6.25 (K)" },
    { name: "Zinc Sulphate (जिंक सल्फेट)", n: "—", p: "—", k: "—", zn: "21%", factor: "5.0 kg per 1 kg Zn" },
    { name: "Chelated Zinc (चिलेटेड जिंक)", n: "—", p: "—", k: "—", zn: "12%", factor: "8.0 kg per 1 kg Zn" },
  ];

  // Critical Soil Limits & Micronutrient Recommendations from Manjusha Part I p. 11
  const criticalLimits = [
    { nutrient_en: "Sulphur (S)", nutrient_hi: "सल्फर (गंधक)", lowLimit: "< 10 ppm", marginal: "10–15 ppm", rec_en: "200 kg Gypsum/ha (Low), 100 kg Gypsum/ha (Marginal)" },
    { nutrient_en: "Zinc (Zn)", nutrient_hi: "जिंक (जस्ता)", lowLimit: "< 0.6 ppm", marginal: "0.6–1.2 ppm", rec_en: "50 kg Zinc Sulphate/ha (Low), 25 kg/ha (Marginal); halve dose for oilseeds" },
    { nutrient_en: "Iron (Fe)", nutrient_hi: "लोहा (आयरन)", lowLimit: "< 4.0 ppm", marginal: "4.0–8.0 ppm", rec_en: "50 kg Ferrous Sulphate/ha (Low), or 3 foliar sprays of 1% solution at 7–10 day intervals" },
    { nutrient_en: "Copper (Cu)", nutrient_hi: "ताँबा (कॉपर)", lowLimit: "< 0.2 ppm", marginal: "0.2–0.4 ppm", rec_en: "5 kg Copper Sulphate/ha (Low), 2.5 kg/ha (Marginal)" },
    { nutrient_en: "Manganese (Mn)", nutrient_hi: "मैंगनीज", lowLimit: "< 2.0 ppm", marginal: "2.0–4.0 ppm", rec_en: "20 kg MnSO4/ha (Low), or 3 foliar sprays of 1% solution from tillering" },
    { nutrient_en: "Boron (B)", nutrient_hi: "बोरॉन", lowLimit: "< 0.25 ppm", marginal: "0.25–0.5 ppm", rec_en: "10 kg Borax/ha (Low), 5 kg/ha (Marginal); foliar spray in wheat milk stage" },
    { nutrient_en: "Molybdenum (Mo)", nutrient_hi: "मॉलिब्डेनम", lowLimit: "< 0.05 ppm", marginal: "Deficient", rec_en: "1–2 kg Sodium or Ammonium Molybdate/ha" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumbs
        items={[{ label: lang === "hi" ? "बीज एवं उर्वरक" : "Seeds & Fertilizers" }]}
      />

      <div className="my-6">
        <SectionHeader
          title={lang === "hi" ? "प्रमाणित बीज, जैव उर्वरक एवं संतुलित पोषण" : "Certified Seeds, Biofertilizers & Nutrient Management"}
          subtitle={
            lang === "hi"
              ? "कृषि ज्ञान मंजूषा (भाग 1 व 2) और NDUAT पर आधारित किस्में, उर्वरक प्रतिशत गुणांक, नैनो उर्वरक व मृदा क्रांतिक सीमाएं"
              : "Varieties, biofertilizer seed doses, chemical nutrient conversion factors, and UP critical soil limits from Krishi Gyan Manjusha (Parts I & II)"
          }
        />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#e5e7eb] mb-6">
        <button
          type="button"
          onClick={() => setTab("seeds")}
          className={`px-4 py-2.5 font-bold text-sm border-b-2 transition-colors cursor-pointer ${
            tab === "seeds" ? "border-[#15803d] text-[#15803d]" : "border-transparent text-[#6b7280] hover:text-[#1f2937]"
          }`}
        >
          {lang === "hi" ? "प्रमाणित एवं जैव संवर्धित बीज" : "Certified & Biofortified Seeds"}
        </button>
        <button
          type="button"
          onClick={() => setTab("fertilizers")}
          className={`px-4 py-2.5 font-bold text-sm border-b-2 transition-colors cursor-pointer ${
            tab === "fertilizers" ? "border-[#15803d] text-[#15803d]" : "border-transparent text-[#6b7280] hover:text-[#1f2937]"
          }`}
        >
          {lang === "hi" ? "उर्वरक गुणांक, जैव व नैनो उर्वरक" : "Fertilizer Factors, Bio & Nano Inputs"}
        </button>
        <button
          type="button"
          onClick={() => setTab("deficiency")}
          className={`px-4 py-2.5 font-bold text-sm border-b-2 transition-colors cursor-pointer ${
            tab === "deficiency" ? "border-[#15803d] text-[#15803d]" : "border-transparent text-[#6b7280] hover:text-[#1f2937]"
          }`}
        >
          {lang === "hi" ? "पोषक तत्व कमी व क्रांतिक सीमा" : "Nutrient Deficiency & Critical Limits"}
        </button>
      </div>

      {/* Visual Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="relative rounded-2xl overflow-hidden h-44 shadow-xs border border-[#e5e7eb]">
          <img src="/seeds/seed-treatment.jpg" alt="Seed Treatment" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 flex flex-col justify-end text-white">
            <span className="text-[11px] font-bold text-[#86efac] uppercase tracking-wider">
              {lang === "hi" ? "बीजोपचार व जैव उर्वरक" : "Seed & Biofertilizer Treatment"}
            </span>
            <h4 className="text-base font-black">
              {lang === "hi" ? "कवकनाशी + एजोटोबैक्टर व बी.जी.ए. उपचार" : "Fungicide + Azotobacter & BGA Inoculation"}
            </h4>
            <p className="text-xs text-white/85 line-clamp-1">
              {lang === "hi"
                ? "गेहूँ में 2 किग्रा, मक्का में 500 ग्राम, सरसों में 200 ग्राम एजोटोबैक्टर/एकड़ (अध्याय 97)"
                : "Wheat: 2 kg/acre, Maize: 500 g/acre, Mustard: 200 g/acre Azotobacter; Paddy: 12.5 kg/ha BGA"}
            </p>
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden h-44 shadow-xs border border-[#e5e7eb]">
          <img src="/manjusha/nano-precision-fertilizer.jpg" alt="Precision Fertilizers" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 flex flex-col justify-end text-white">
            <span className="text-[11px] font-bold text-[#fef08a] uppercase tracking-wider">
              {lang === "hi" ? "संतुलित पोषण (4:2:1 NPK)" : "Balanced Nutrition (4:2:1 NPK)"}
            </span>
            <h4 className="text-base font-black">
              {lang === "hi" ? "सॉइल टेस्ट व नैनो फर्टिलाइजर समन्वय (अध्याय 111)" : "Soil-Test NPK & Nano Fertilizers (Ch. 111)"}
            </h4>
            <p className="text-xs text-white/85 line-clamp-1">
              {lang === "hi"
                ? "कम उर्वरक में भी N:P:K का अनुपात 4:2:1 बनाए रखें तथा वर्मी कम्पोस्ट (5–6 टन/हे.) जोड़ें"
                : "Maintain 4:2:1 N:P:K ratio even at reduced doses and supplement with 5–6 t/ha vermicompost"}
            </p>
          </div>
        </div>
      </div>

      {tab === "seeds" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {seeds.map((s, idx) => (
            <Card key={idx}>
              <CardHeader className="bg-[#f0fdf4]">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-[#14532d] text-base">
                    {lang === "hi" ? s.variety_hi : s.variety_en}
                  </CardTitle>
                  <Badge variant="success">{lang === "hi" ? s.crop_hi : s.crop_en}</Badge>
                </div>
                <p className="text-xs text-[#15803d] font-semibold mt-1">
                  {lang === "hi" ? s.breeder_hi : s.breeder_en}
                </p>
              </CardHeader>
              <CardContent className="space-y-3 pt-4 text-xs sm:text-sm">
                <div>
                  <strong className="text-[#14532d] block">
                    {lang === "hi" ? "अनुशंसित बीज दर:" : "Recommended Seed Rate:"}
                  </strong>
                  <span className="text-[#374151]">{lang === "hi" ? s.seedRate_hi : s.seedRate_en}</span>
                </div>
                <div>
                  <strong className="text-[#14532d] block">
                    {lang === "hi" ? "बीज एवं जैव उपचार:" : "Seed & Bio-Treatment:"}
                  </strong>
                  <span className="text-[#374151] bg-[#f8faf5] p-2 rounded block border border-[#e5e7eb] mt-0.5">
                    {lang === "hi" ? s.treatment_hi : s.treatment_en}
                  </span>
                </div>
                <div>
                  <strong className="text-[#14532d] block">
                    {lang === "hi" ? "प्रमुख विशेषताएं:" : "Key Agronomic Traits:"}
                  </strong>
                  <p className="text-[#4b5563] leading-relaxed mt-0.5">
                    {lang === "hi" ? s.features_hi : s.features_en}
                  </p>
                </div>
              </CardContent>
              <div className="p-3 bg-[#f8faf5] border-t border-[#e5e7eb]">
                <SourceBadge sourceName={lang === "hi" ? s.source_hi : s.source_en} updatedAt="2026-04-01" />
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === "fertilizers" && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-[#e5e7eb] overflow-hidden shadow-xs">
            <div className="p-4 sm:p-5 bg-[#f8faf5] border-b border-[#e5e7eb]">
              <h3 className="font-black text-[#14532d] text-base sm:text-lg flex items-center gap-2">
                <FlaskConical className="size-5 text-[#15803d]" />
                <span>
                  {lang === "hi"
                    ? "प्रमुख रासायनिक उर्वरकों में पोषक तत्व (%) एवं 1 किग्रा तत्व गुणांक (मंजूषा अध्याय 118)"
                    : "Chemical Fertilizers Nutrient % & Conversion Factor per 1 kg Nutrient (Manjusha Ch. 118, p. 450)"}
                </span>
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-[#f0fdf4] text-[#14532d] font-bold">
                  <tr>
                    <th className="p-3">Fertilizer</th>
                    <th className="p-3">N %</th>
                    <th className="p-3">P2O5 %</th>
                    <th className="p-3">K2O %</th>
                    <th className="p-3">Zn %</th>
                    <th className="p-3">Conversion Factor (to supply 1 kg nutrient)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f3f4f6]">
                  {chemicalFactors.map((row, i) => (
                    <tr key={i} className="hover:bg-[#f8faf5]">
                      <td className="p-3 font-semibold text-[#1f2937]">{row.name}</td>
                      <td className="p-3">{row.n}</td>
                      <td className="p-3">{row.p}</td>
                      <td className="p-3">{row.k}</td>
                      <td className="p-3">{row.zn}</td>
                      <td className="p-3 font-medium text-[#15803d]">{row.factor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-4 bg-[#f0fdf4] border border-[#bbf7d0] rounded-xl text-xs sm:text-sm text-[#14532d] leading-relaxed">
            <strong>{lang === "hi" ? "जैव उर्वरक उपयोग नियम (अध्याय 97): " : "Biofertilizer Field Precautions (Manjusha Ch. 97, p. 360): "}</strong>
            {lang === "hi"
              ? "जैव उर्वरक या उससे उपचारित बीजों को कभी भी रासायनिक उर्वरकों या रसायनों के साथ न मिलाएं। यदि फफूंदनाशी से बीज उपचार करना हो तो पहले फफूंदनाशी लगाएं और फिर दोगुनी मात्रा में जैव उर्वरक से उपचारित करें। धान में 12.5 किग्रा नील हरित शैवाल (BGA)/हे. रोपाई के 7 दिन बाद (3–4 सेमी पानी में) प्रयोग करें।"
              : "Never mix Azotobacter/Azospirillum/PSB directly with chemical fertilizers. If fungicide seed dressing is needed, treat seeds with fungicide first and then apply double biofertilizer dose before shade-drying. In paddy, apply Blue-Green Algae (BGA) @ 12.5 kg/ha 1 week after transplanting in 3–4 cm standing water (3–4 days after any herbicide)."}
          </div>
        </div>
      )}

      {tab === "deficiency" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 bg-white p-3 rounded-2xl border border-[#e5e7eb] shadow-xs">
              <img
                src="/manjusha/nutrient-deficiency-chart.png"
                alt="Plant Nutrient Deficiency Symptom Chart (UP Agriculture)"
                className="w-full h-auto rounded-xl"
              />
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#e5e7eb] overflow-hidden shadow-xs">
              <div className="p-4 bg-[#f8faf5] border-b border-[#e5e7eb]">
                <h3 className="font-black text-[#14532d] text-base">
                  {lang === "hi"
                    ? "उ.प्र. में पोषक तत्वों की क्रांतिक सीमाएं एवं सुधार संस्तुति (मंजूषा भाग-1, पृ. 11)"
                    : "UP Soil Nutrient Critical Limits & Corrective Dosages (Manjusha Part I, p. 11)"}
                </h3>
                <p className="text-xs text-[#6b7280] mt-0.5">
                  {lang === "hi"
                    ? "प्रदेश में सामान्यतः कैल्शियम एवं मैग्नीशियम की कमी परिलक्षित नहीं हुई है। मुख्य पोषक (N, P, K) की संस्तुति मृदा जाँच पर आधारित होती है।"
                    : "Calcium and Magnesium deficiencies are generally not observed in UP soils; NPK rates follow Soil Health Card ratings."}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-[#f0fdf4] text-[#14532d] font-bold">
                    <tr>
                      <th className="p-3">Nutrient</th>
                      <th className="p-3">Low Limit</th>
                      <th className="p-3">Marginal</th>
                      <th className="p-3">UP Agriculture Recommendation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f3f4f6]">
                    {criticalLimits.map((c, i) => (
                      <tr key={i} className="hover:bg-[#f8faf5]">
                        <td className="p-3 font-bold text-[#14532d]">{lang === "hi" ? c.nutrient_hi : c.nutrient_en}</td>
                        <td className="p-3 text-red-700 font-semibold">{c.lowLimit}</td>
                        <td className="p-3 text-amber-700">{c.marginal}</td>
                        <td className="p-3 text-[#374151]">{c.rec_en}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
