"use client";

import React from "react";
import { Wrench, Fuel, Tag, Sun } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { useI18n } from "@/lib/i18n";

export default function MachineryPage() {
  const { lang } = useI18n();

  const machinery = [
    {
      name_hi: "सुपर सीडर एवं हैप्पी सीडर",
      name_en: "Super Seeder & Happy Seeder",
      image: "/manjusha/zero-till-drill.jpg",
      purpose_hi: "धान की कटाई के बाद बिना पराली जलाए सीधे गेहूँ की बुवाई। सुपर सीडर (2018 से प्रचलित) कूँड़ को ढक कर बीज को पक्षियों व चूहों से बचाता है।",
      purpose_en: "Direct wheat sowing immediately after paddy harvest without burning stubble. Super Seeder covers the furrow after seeding to protect grain from birds and rodents.",
      hp_hi: "Happy Seeder: 35–65 HP | Super Seeder: 60+ HP",
      hp_en: "Happy Seeder: 35–65 HP | Super Seeder: 60+ HP",
      subsidy_hi: "उ.प्र. कृषि यंत्रीकरण एवं पराली प्रबंधन योजना अंतर्गत अनुमन्य अनुदान (अनुमानित यंत्र कीमत ₹2.10 लाख+)।",
      subsidy_en: "Subsidy available under UP Crop Residue Management & Farm Mechanization Token Scheme (approx. unit cost ₹2.10 Lakh+ for Super Seeder).",
      benefits_hi: "पराली जलाने से मुक्ति, मृदा कार्बन व नमी में वृद्धि तथा समय की बचत।",
      benefits_en: "Eliminates stubble burning, improves soil organic carbon and moisture retention, and reduces field turn-around time.",
      source_hi: "कृषि ज्ञान मंजूषा (अध्याय 105), उ.प्र. कृषि विभाग",
      source_en: "Krishi Gyan Manjusha (Ch. 105), UP Dept. of Agriculture",
    },
    {
      name_hi: "रोटावेटर एवं रिवर्सिबल एम.बी. प्लाऊ",
      name_en: "Rotavator & Reversible Hydraulic MB Plough",
      image: "/manjusha/rotavator-tractor.jpg",
      purpose_hi: "फसल अवशेष को मिट्टी में मिलाने एवं 1–2 जुताई में भुरभुरा सीड-बेड तैयार करने हेतु उपयोगी।",
      purpose_en: "Mixes crop residues directly into topsoil and prepares a uniform fine seedbed in 1–2 passes.",
      hp_hi: "35–75 HP ट्रैक्टर",
      hp_en: "35–75 HP Tractor",
      subsidy_hi: "कृषि विभाग टोकन ई-लॉटरी के माध्यम से अनुमन्य राज्य अनुदान।",
      subsidy_en: "Eligible for state mechanization token subsidy via agriculture.up.gov.in.",
      benefits_hi: "खरपतवार व अवशेष का मिट्टी में समावेश, 30% तक ईंधन व समय की बचत।",
      benefits_en: "In-situ weed & residue incorporation with substantial diesel and labor time savings.",
      source_hi: "कृषि ज्ञान मंजूषा (अध्याय 105), उ.प्र. कृषि विभाग",
      source_en: "Krishi Gyan Manjusha (Ch. 105), UP Dept. of Agriculture",
    },
    {
      name_hi: "जीरो टिल सीड कम फर्टिलाइजर ड्रिल एवं सुपर एस.एम.एस.",
      name_en: "Zero Till Drill & Combine Super SMS",
      image: "/manjusha/super-sms-harvester.jpg",
      purpose_hi: "सुपर एस.एम.एस. कम्बाइन हार्वेस्टर पर लगकर पराली को बारीक काटकर खेत में फैलाता है। जीरो टिल ड्रिल बिना जुताई ₹1,500–2,000/एकड़ खर्च बचाकर गेहूँ बोती है।",
      purpose_en: "Super SMS attaches to combine harvesters (unit cost ₹1.20–1.50 Lakh) to chop and spread straw evenly. Zero Till Drill (₹40,000–60,000) sows wheat without tillage, saving ₹1,500–2,000/acre.",
      hp_hi: "35+ HP (Zero Till) | Combine Attachment (Super SMS)",
      hp_en: "35+ HP (Zero Till) | Combine Attachment (Super SMS)",
      subsidy_hi: "जीरो टिल व सीड-कम-फर्टिलाइजर ड्रिल से 15–20% बीज बचत व 12–15% उपज वृद्धि प्रमाणित।",
      subsidy_en: "Proven 15–20% seed saving and 12–15% yield improvement due to uniform seed-fertilizer placement depth.",
      benefits_hi: "खरपतवार (विशेषकर गेहूँ का मामा) कम उगते हैं और नमी संरक्षित रहती है।",
      benefits_en: "Reduces Phalaris minor weed emergence, preserves residual soil moisture, and cuts tillage cost.",
      source_hi: "कृषि ज्ञान मंजूषा (अध्याय 105), उ.प्र. कृषि विभाग",
      source_en: "Krishi Gyan Manjusha (Ch. 105), UP Dept. of Agriculture",
    },
    {
      name_hi: "पीएम-कुसुम सोलर सिंचाई पम्प",
      name_en: "PM-KUSUM Standalone Solar Irrigation Pump",
      image: "/manjusha/solar-pump-kusum.jpg",
      purpose_hi: "विद्युत रहित एवं डीजल पम्प क्षेत्रों में 2 से 10 HP सोलर पम्प स्थापना से आवर्ती डीजल खर्च से पूर्ण मुक्ति।",
      purpose_en: "Replaces recurring diesel pump expenses with clean 2 HP to 10 HP DC/AC surface and submersible solar pumping units.",
      hp_hi: "2 HP, 3 HP, 5 HP, 7.5 HP एवं 10 HP",
      hp_en: "2 HP, 3 HP, 5 HP, 7.5 HP & 10 HP Models",
      subsidy_hi: "उ.प्र. में 2, 3, 5 व 7.5 HP पर 60% अनुदान (30% केन्द्र + 30% राज्य); 10 HP पर 7.5 HP के समतुल्य अनुदान।",
      subsidy_en: "60% subsidy (30% Central + 30% State) on 2, 3, 5 & 7.5 HP units across all UP districts; 10 HP receives the admissible subsidy of 7.5 HP.",
      benefits_hi: "2 HP सरफेस DC पम्प (10m गहराई): 1,98,000 ली./दिन; 5 HP सबमर्सिबल DC (70m): 72,000 ली./दिन सिंचन क्षमता।",
      benefits_en: "High output: 2 HP Surface DC delivers 1,98,000 L/day (~5.5 ha area); 5 HP Submersible DC delivers 72,000 L/day.",
      source_hi: "कृषि ज्ञान मंजूषा (अध्याय 107), उ.प्र. कृषि विभाग",
      source_en: "Krishi Gyan Manjusha (Ch. 107), UP Dept. of Agriculture",
    },
  ];

  const dieselTips = [
    {
      title_en: "1. Proper Maintenance Saves 25% Diesel",
      title_hi: "1. सही रख-रखाव से 25% डीजल बचत",
      detail_en: "Research shows poorly maintained tractors consume up to 25% extra diesel; service regularly at authorized centers.",
      detail_hi: "खराब रख-रखाव वाले ट्रैक्टर 25% अधिक डीजल खाते हैं; समय पर सर्विसिंग कराएं।",
    },
    {
      title_en: "2. Stop Fuel Leaks Immediately",
      title_hi: "2. डीजल रिसाव तुरंत रोकें",
      detail_en: "Even 1 drop leaking per second from the fuel tank, pump, or injector wastes up to 2,000 liters of diesel per year.",
      detail_hi: "हर सेकंड 1 बूँद टपकने से प्रति वर्ष 2,000 लीटर तक डीजल का नुकसान होता है।",
    },
    {
      title_en: "3. Switch Off Idling Engines",
      title_hi: "3. रुकने पर इंजन बंद करें",
      detail_en: "Keeping the tractor idling wastes over 1 liter of diesel every hour. Keep battery, dynamo, and self-starter fit.",
      detail_hi: "रुके हुए ट्रैक्टर का इंजन चालू रखने से प्रति घंटे 1 लीटर से अधिक डीजल व्यर्थ जाता है।",
    },
    {
      title_en: "4. Always Drive in the Right Gear",
      title_hi: "4. हमेशा सही गियर में चलाएं",
      detail_en: "Using the wrong gear raises fuel consumption by up to 30% and cuts working efficiency by up to 50%. Black smoke means overload.",
      detail_hi: "गलत गियर से डीजल खपत 30% तक बढ़ती है और कार्यक्षमता 50% घटती है। धुआँ निकलना अधिक भार का संकेत है।",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      <Breadcrumbs
        items={[{ label: lang === "hi" ? "कृषि यंत्र व अनुदान" : "Farm Machinery" }]}
      />

      <div>
        <SectionHeader
          title={lang === "hi" ? "उन्नत कृषि यंत्र, सोलर पम्प एवं सरकारी अनुदान" : "Improved Farm Machinery, Solar Pumps & Subsidies"}
          subtitle={
            lang === "hi"
              ? "कृषि ज्ञान मंजूषा (अध्याय 105–107) के अनुसार पराली प्रबंधन, शून्य जुताई, डीजल बचत व पीएम-कुसुम सोलर पम्प विवरण"
              : "Technical machinery specifications, stubble-management implements, and PM-KUSUM solar pump data from UP Agriculture's Krishi Gyan Manjusha (Ch. 105–107)"
          }
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {machinery.map((m, idx) => (
          <Card key={idx} className="overflow-hidden flex flex-col justify-between">
            <div>
              <div className="relative h-48 w-full bg-white overflow-hidden border-b border-[#e5e7eb]">
                <img
                  src={m.image}
                  alt={lang === "hi" ? m.name_hi : m.name_en}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3">
                  <Badge variant="outline" className="bg-white/95 backdrop-blur-xs font-bold text-[#14532d]">
                    {lang === "hi" ? m.hp_hi : m.hp_en}
                  </Badge>
                </div>
              </div>

              <CardHeader className="bg-[#f8faf5]">
                <CardTitle className="flex items-center gap-2 text-[#14532d]">
                  {idx === 3 ? <Sun className="size-5 text-[#d97706]" /> : <Wrench className="size-5 text-[#15803d]" />}
                  <span>{lang === "hi" ? m.name_hi : m.name_en}</span>
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-3 pt-4 text-xs sm:text-sm">
                <div>
                  <strong className="text-[#14532d] block">
                    {lang === "hi" ? "उपयोग एवं तकनीकी विवरण:" : "Purpose & Technical Specs:"}
                  </strong>
                  <p className="text-[#374151] mt-0.5 leading-relaxed">{lang === "hi" ? m.purpose_hi : m.purpose_en}</p>
                </div>

                <div className="bg-[#f0fdf4] border border-[#bbf7d0] p-3 rounded-lg">
                  <strong className="text-[#15803d] flex items-center gap-1">
                    <Tag className="size-4" />
                    <span>{lang === "hi" ? "अनुदान एवं आर्थिक विवरण:" : "Subsidy & Cost Guidance:"}</span>
                  </strong>
                  <p className="text-[#14532d] mt-1 font-semibold">
                    {lang === "hi" ? m.subsidy_hi : m.subsidy_en}
                  </p>
                </div>

                <div>
                  <strong className="text-[#14532d] block">
                    {lang === "hi" ? "प्रमुख लाभ व क्षमता:" : "Key Benefits & Capacity:"}
                  </strong>
                  <p className="text-[#4b5563] mt-0.5 leading-relaxed">{lang === "hi" ? m.benefits_hi : m.benefits_en}</p>
                </div>
              </CardContent>
            </div>

            <div className="p-3 bg-[#f8faf5] border-t border-[#e5e7eb]">
              <SourceBadge sourceName={lang === "hi" ? m.source_hi : m.source_en} updatedAt="2026-04-01" />
            </div>
          </Card>
        ))}
      </div>

      {/* Tractor Diesel Saving Rules from Manjusha Ch. 106 */}
      <div className="bg-white rounded-2xl border border-[#e5e7eb] p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Fuel className="size-5 text-[#d97706]" />
          <h2 className="text-lg font-black text-[#14532d]">
            {lang === "hi"
              ? "ट्रैक्टर में डीज़ल बचत के व्यावहारिक सूत्र (मंजूषा अध्याय 106)"
              : "Practical Rules for Saving Tractor Diesel (Manjusha Part II — Ch. 106)"}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {dieselTips.map((tip, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#f8faf5] border border-[#e5e7eb] text-xs sm:text-sm">
              <div className="font-bold text-[#14532d] mb-1">
                {lang === "hi" ? tip.title_hi : tip.title_en}
              </div>
              <p className="text-[#4b5563] leading-relaxed">
                {lang === "hi" ? tip.detail_hi : tip.detail_en}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 bg-[#fffbeb] border border-[#fde68a] rounded-xl text-xs sm:text-sm text-[#92400e]">
        <strong>{lang === "hi" ? "अनुदान हेतु आवेदन: " : "How to Apply for Subsidy Tokens: "}</strong>
        {lang === "hi"
          ? "कृषि यंत्रों व सोलर पम्प पर सरकारी अनुदान हेतु उ.प्र. कृषि विभाग के पोर्टल (agriculture.up.gov.in) पर 'यंत्र टोकन' व्यवस्था द्वारा पारदर्शी ई-लॉटरी के माध्यम से आवेदन किया जाता है।"
          : "Farmers in Uttar Pradesh can apply for farm machinery and PM-KUSUM solar pump subsidies directly via the official UP Agriculture portal (agriculture.up.gov.in) token system."}
      </div>
    </div>
  );
}
