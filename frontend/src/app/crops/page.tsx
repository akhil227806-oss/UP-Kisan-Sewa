"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sprout, Search, Filter, Calendar, MapPin, ChevronRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { CropFieldGallery } from "@/components/crops/CropFieldGallery";
import { useI18n } from "@/lib/i18n";

const CROP_IMAGES: Record<string, string> = {
  "gehu-sample": "/crops/wheat.jpg",
  "dhan-sample": "/crops/paddy.jpg",
  "sarson-sample": "/crops/mustard.jpg",
  "arhar-sample": "/crops/arhar.jpg",
  "ganna-sample": "/crops/sugarcane.jpg",
  "aloo-sample": "/crops/potato.jpg",
  "chana-sample": "/crops/gram.jpg",
  "makka-sample": "/crops/maize.jpg",
  "moong-sample": "/manjusha/zaid-moong-pods.jpg",
  "kalanamak-sample": "/manjusha/kalanamak-paddy.jpg",
  "millets-sample": "/manjusha/shree-anna-ramdana.jpg",
};

export default function CropsPage() {
  const { lang } = useI18n();
  const [activeSeason, setActiveSeason] = useState("all");
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [liveCrops, setLiveCrops] = useState<any[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const seasonParam = params.get("season")?.toLowerCase();
      if (seasonParam && ["all", "kharif", "rabi", "zaid", "annual"].includes(seasonParam)) {
        setActiveSeason(seasonParam);
      }
      const qParam = params.get("q");
      if (qParam) {
        setSearch(qParam);
      }
    }

    fetch("/api/v1/crops?page_size=50", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.items) && data.items.length > 0) {
          const mapped = data.items.map((c: any) => {
            const seasonList = Array.isArray(c.seasons) && c.seasons.length > 0 ? c.seasons : ["rabi"];
            return {
              slug: c.slug,
              name_hi: c.name_hi,
              name_en: c.name_en,
              botanical: c.botanical || "",
              category_hi: c.category_hi || "अनाज",
              category_en: c.category_en || "Cereals",
              category_id: c.category || "cereal",
              season_hi: c.season_hi || (seasonList[0] === "kharif" ? "खरीफ" : seasonList[0] === "zaid" ? "जायद" : seasonList[0] === "annual" ? "वार्षिक" : "रबी"),
              season_en: c.season_en || seasonList.map((s: string) => s.charAt(0).toUpperCase() + s.slice(1)).join(" / "),
              season_id: seasonList[0],
              seasons: seasonList,
              duration: c.duration || "120 दिन",
              duration_en: c.duration_en || (c.duration ? c.duration.replace("दिन", "Days").replace("माह", "Months") : "120 Days"),
              sowing: c.sowing_period || "समय से बुवाई",
              sowing_en: c.sowing_period_en || "Recommended regional sowing window",
              zones: ["समस्त उत्तर प्रदेश"],
              zones_en: ["All UP Agro-Climatic Zones"],
              summary_hi: c.suitable_climate || "",
              summary_en: c.suitable_climate_en || `Recommended UP agronomy package for ${c.name_en || c.name_hi} sourced from Krishi Gyan Manjusha & NDUAT.`,
              source: c.source || "NDUAT Kumarganj / Manjusha",
              updatedAt: "2026-04-01",
            };
          });
          setLiveCrops(mapped);
        }
      })
      .catch(() => {});
  }, []);

  const seasons = [
    { id: "all", label_hi: "सभी मौसम", label_en: "All Seasons" },
    { id: "kharif", label_hi: "खरीफ", label_en: "Kharif" },
    { id: "rabi", label_hi: "रबी", label_en: "Rabi" },
    { id: "zaid", label_hi: "जायद", label_en: "Zaid" },
    { id: "annual", label_hi: "वार्षिक", label_en: "Annual" },
  ];

  const categories = [
    { id: "all", label_hi: "सभी श्रेणियां", label_en: "All Categories" },
    { id: "cereal", label_hi: "अनाज", label_en: "Cereals" },
    { id: "pulse", label_hi: "दलहन", label_en: "Pulses" },
    { id: "oilseed", label_hi: "तिलहन", label_en: "Oilseeds" },
    { id: "vegetable", label_hi: "सब्जियां", label_en: "Vegetables" },
    { id: "fruit", label_hi: "फल", label_en: "Fruits" },
    { id: "commercial", label_hi: "व्यावसायिक", label_en: "Commercial" },
  ];

  const sampleCrops = [
    {
      slug: "gehu-sample",
      name_hi: "गेहूँ",
      name_en: "Wheat",
      botanical: "Triticum aestivum",
      category_hi: "अनाज",
      category_en: "Cereals",
      category_id: "cereal",
      season_hi: "रबी",
      season_en: "Rabi",
      season_id: "rabi",
      duration: "115-130 दिन",
      duration_en: "115–130 Days",
      sowing: "15 नवम्बर - 15 दिसम्बर",
      sowing_en: "15 Nov – 15 Dec (Timely)",
      zones: ["पूर्वी मैदानी क्षेत्र", "मध्य क्षेत्र"],
      zones_en: ["All 9 UP Zones (K-9107, DBW-187, KRL-19)"],
      summary_hi: "उ.प्र. की प्रमुख खाद्यान्न रबी फसल। समशीतोष्ण जलवायु, दोमट व बलुई दोमट मिट्टी उपयुक्त।",
      summary_en: "UP's primary Rabi grain crop. Zone-matched varieties include DBW-187, HD-2967, PBW-343, and KRL-19/210 for sodic soils.",
      source: "NDUAT / Directorate of Extension",
      updatedAt: "2026-03-15",
    },
    {
      slug: "dhan-sample",
      name_hi: "धान",
      name_en: "Paddy / Rice",
      botanical: "Oryza sativa",
      category_hi: "अनाज",
      category_en: "Cereals",
      category_id: "cereal",
      season_hi: "खरीफ",
      season_en: "Kharif",
      season_id: "kharif",
      duration: "120-140 दिन",
      duration_en: "120–140 Days",
      sowing: "15 जून - 15 जुलाई",
      sowing_en: "20 May–20 Jun (Nursery) / Jun–Jul (Transplant)",
      zones: ["समस्त उत्तर प्रदेश"],
      zones_en: ["Eastern, North-Eastern & Tarai Zones"],
      summary_hi: "खरीफ मौसम की मुख्य खाद्यान्न फसल। नरेंद्र-359, सरजू-52 व एनडीआर-2064 प्रमुख किस्में।",
      summary_en: "Primary Kharif staple grain. Recommended varieties include Narendra-359, Sarjoo-52, NDR-2064, and Shushk Samrat.",
      source: "NDUAT / Directorate of Extension",
      updatedAt: "2026-03-10",
    },
    {
      slug: "arhar-sample",
      name_hi: "अरहर (तूर)",
      name_en: "Pigeon Pea",
      botanical: "Cajanus cajan",
      category_hi: "दलहन",
      category_en: "Pulses",
      category_id: "pulse",
      season_hi: "खरीफ",
      season_en: "Kharif",
      season_id: "kharif",
      duration: "150-180 दिन",
      duration_en: "150–180 Days",
      sowing: "जून का दूसरा पखवाड़ा",
      sowing_en: "Late June – July",
      zones: ["बुंदेलखंड", "पूर्वी उ.प्र."],
      zones_en: ["Bundelkhand, Central & Eastern UP"],
      summary_hi: "प्रमुख दलहनी फसल जो मिट्टी में नाइट्रोजन स्थिरीकरण कर उर्वरता बढ़ाती है।",
      summary_en: "Major Kharif pulse crop that fixes atmospheric nitrogen and thrives across Central, Eastern & Bundelkhand belts.",
      source: "ICAR-IIPR / NDUAT",
      updatedAt: "2026-02-28",
    },
    {
      slug: "sarson-sample",
      name_hi: "सरसों / राई",
      name_en: "Mustard",
      botanical: "Brassica juncea",
      category_hi: "तिलहन",
      category_en: "Oilseeds",
      category_id: "oilseed",
      season_hi: "रबी",
      season_en: "Rabi",
      season_id: "rabi",
      duration: "105-125 दिन",
      duration_en: "105–125 Days",
      sowing: "अक्टूबर प्रथम पखवाड़ा",
      sowing_en: "1–15 October",
      zones: ["पश्चिमी उ.प्र.", "मध्य क्षेत्र"],
      zones_en: ["Western, Central & Eastern Plains"],
      summary_hi: "रबी मौसम की सबसे महत्वपूर्ण तिलहनी फसल। नरेंद्र राई-1 (40-41% तेल)।",
      summary_en: "Leading Rabi oilseed crop of UP (40–41% oil). Metalaxyl (6g/kg) seed dressing prevents White Rust.",
      source: "NDUAT Directorate of Research",
      updatedAt: "2026-03-01",
    },
    {
      slug: "ganna-sample",
      name_hi: "गन्ना",
      name_en: "Sugarcane",
      botanical: "Saccharum officinarum",
      category_hi: "व्यावसायिक",
      category_en: "Commercial",
      category_id: "commercial",
      season_hi: "वार्षिक",
      season_en: "Annual",
      season_id: "kharif",
      duration: "10-12 माह",
      duration_en: "10–12 Months",
      sowing: "फरवरी-मार्च / अक्टूबर",
      sowing_en: "Feb–Mar (Spring) / Oct (Autumn Sahfasli)",
      zones: ["तराई क्षेत्र", "पश्चिमी व पूर्वी उ.प्र."],
      zones_en: ["Tarai, Western & Eastern UP"],
      summary_hi: "उत्तर प्रदेश की प्रमुख नकदी फसल। शरदकालीन गन्ने के साथ सरसों, मसूर व आलू सहफसली लाभकारी।",
      summary_en: "UP's premier commercial crop. Intercropping autumn cane with lentil, mustard, or potato multiplies farm income.",
      source: "UP Council of Sugarcane Research / NDUAT",
      updatedAt: "2026-03-05",
    },
    {
      slug: "moong-sample",
      name_hi: "मूंग",
      name_en: "Green Gram",
      botanical: "Vigna radiata",
      category_hi: "दलहन",
      category_en: "Pulses",
      category_id: "pulse",
      season_hi: "जायद",
      season_en: "Zaid",
      season_id: "zaid",
      duration: "60-65 दिन",
      duration_en: "60–65 Days",
      sowing: "मार्च से अप्रैल",
      sowing_en: "March – April",
      zones: ["समस्त उत्तर प्रदेश"],
      zones_en: ["All UP Zones"],
      summary_hi: "गेहूँ कटाई के बाद जायद में ली जाने वाली 60 दिन की अल्पावधि दलहनी फसल।",
      summary_en: "Short-duration (60–65 day) Zaid pulse sown after wheat/mustard harvest to fix soil nitrogen.",
      source: "NDUAT Extension Bulletin",
      updatedAt: "2026-03-12",
    },
    {
      slug: "kalanamak-sample",
      name_hi: "कालानमक धान",
      name_en: "Kalanamak Aromatic Rice",
      botanical: "Oryza sativa (ODOP / GI)",
      category_hi: "अनाज",
      category_en: "Cereals",
      category_id: "cereal",
      season_hi: "खरीफ",
      season_en: "Kharif",
      season_id: "kharif",
      duration: "135-145 दिन",
      duration_en: "135–145 Days",
      sowing: "जून-जुलाई",
      sowing_en: "June – July (Nursery / Transplant)",
      zones: ["सिद्धार्थनगर", "उत्तर-पूर्वी मैदानी क्षेत्र"],
      zones_en: ["Siddharthnagar & Purvanchal Zone"],
      summary_hi: "पूर्वांचल की ऐतिहासिक सुगंधित व औषधीय किस्म। प्रमुख अधिसूचित प्रजातियाँ: KN-3, बौना कालानमक-101 व 102।",
      summary_en: "Purvanchal's historic GI-protected aromatic rice (Siddharthnagar ODOP). Notified varieties: Kalanamak KN-3, Bauna Kalanamak-101 & 102.",
      source: "Krishi Gyan Manjusha Part I (Ch. 4)",
      updatedAt: "2026-04-01",
    },
  ];

  const allCrops = React.useMemo(() => {
    const bySlug = new Map<string, any>();
    sampleCrops.forEach((c) =>
      bySlug.set(c.slug, { ...c, seasons: (c as any).seasons || [c.season_id] })
    );
    liveCrops.forEach((c) => {
      const existing = bySlug.get(c.slug);
      bySlug.set(c.slug, existing ? { ...existing, ...c, seasons: c.seasons || existing.seasons } : c);
    });
    return Array.from(bySlug.values());
  }, [liveCrops]);

  const filteredCrops = allCrops.filter((crop) => {
    const cropSeasons: string[] = Array.isArray(crop.seasons) ? crop.seasons : [crop.season_id];
    const matchSeason =
      activeSeason === "all" ||
      cropSeasons.includes(activeSeason) ||
      (activeSeason === "kharif" && cropSeasons.includes("annual"));
    const matchCategory = activeCategory === "all" || crop.category_id === activeCategory;
    const q = search.trim().toLowerCase();
    const matchSearch =
      q === "" ||
      crop.name_hi.toLowerCase().includes(q) ||
      crop.name_en.toLowerCase().includes(q) ||
      (crop.summary_en && crop.summary_en.toLowerCase().includes(q));
    return matchSeason && matchCategory && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumbs
        items={[{ label: lang === "hi" ? "फसल जानकारी" : "Crop Information" }]}
      />

      <div className="my-6">
        <SectionHeader
          title={lang === "hi" ? "उत्तर प्रदेश फसल मार्गदर्शिका" : "Uttar Pradesh Crop Guide"}
          subtitle={
            lang === "hi"
              ? "एनडीयूएटी एवं कृषि वैज्ञानिकों द्वारा अनुशंसित फसल पैकेज, बुवाई समय, उपयुक्त किस्में एवं उन्नत तकनीक"
              : "Scientifically verified crop management packages, suitable varieties, and agronomic practices by NDUAT"
          }
        />
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#e5e7eb] shadow-xs mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 size-4 text-[#9ca3af]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === "hi" ? "फसल का नाम खोजें (उदा. गेहूँ, धान, सरसों)..." : "Search crop by name..."}
              className="w-full pl-9 pr-4 py-2 border border-[#d1d5db] rounded-lg text-sm outline-none focus:border-[#15803d] focus:ring-1 focus:ring-[#15803d]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {seasons.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSeason(s.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeSeason === s.id
                    ? "bg-[#15803d] text-white shadow-xs"
                    : "bg-[#f3f4f6] text-[#374151] hover:bg-[#e5e7eb]"
                }`}
              >
                {lang === "hi" ? s.label_hi : s.label_en}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#f3f4f6]">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveCategory(c.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                activeCategory === c.id
                  ? "bg-[#dcfce7] text-[#14532d] border border-[#86efac]"
                  : "bg-white text-[#4b5563] border border-[#e5e7eb] hover:bg-[#f9fafb]"
              }`}
            >
              {lang === "hi" ? c.label_hi : c.label_en}
            </button>
          ))}
        </div>
      </div>

      {/* Crop Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCrops.map((crop) => {
          const cropImg = CROP_IMAGES[crop.slug] || "/crops/wheat.jpg";
          return (
            <Card key={crop.slug} className="flex flex-col justify-between overflow-hidden group">
              <div>
                <div className="relative h-44 w-full overflow-hidden bg-[#e5e7eb]">
                  <img
                    src={cropImg}
                    alt={crop.name_hi}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3">
                    <Badge variant="accent" size="sm" className="shadow-md">
                      {lang === "hi" ? crop.season_hi : crop.season_en}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="font-black text-lg drop-shadow-md">
                      {lang === "hi" ? `${crop.name_hi} (${crop.name_en})` : crop.name_en}
                    </h3>
                    <p className="text-[11px] italic text-[#fef08a] drop-shadow-xs">
                      {crop.botanical}
                    </p>
                  </div>
                </div>

                <CardContent className="space-y-3 pt-4">
                  <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
                    {lang === "hi" ? crop.summary_hi : crop.summary_en}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-xs bg-[#f8faf5] p-3 rounded-lg border border-[#e5e7eb]">
                    <div>
                      <span className="text-[#6b7280] block">
                        {lang === "hi" ? "बुवाई समय:" : "Sowing Window:"}
                      </span>
                      <span className="font-semibold text-[#14532d]">
                        {lang === "hi" ? crop.sowing : (crop.sowing_en || crop.sowing)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#6b7280] block">
                        {lang === "hi" ? "फसल अवधि:" : "Duration:"}
                      </span>
                      <span className="font-semibold text-[#14532d]">
                        {lang === "hi" ? crop.duration : (crop.duration_en || crop.duration)}
                      </span>
                    </div>
                  </div>

                  <div className="text-[11px] text-[#4b5563]">
                    <span className="font-semibold text-[#14532d]">
                      {lang === "hi" ? "उपयुक्त क्षेत्र: " : "Suitable Zones: "}
                    </span>
                    {(lang === "hi" ? crop.zones : (crop.zones_en || crop.zones)).join(", ")}
                  </div>
                </CardContent>
              </div>

            <div className="p-4 bg-[#f8faf5] border-t border-[#e5e7eb] flex flex-col gap-2">
              <SourceBadge sourceName={crop.source} updatedAt={crop.updatedAt} />
              <Link
                href={`/crops/${crop.slug}`}
                className="mt-1 w-full inline-flex items-center justify-center gap-1.5 bg-[#15803d] hover:bg-[#14532d] text-white text-xs sm:text-sm font-bold py-2 rounded-lg transition-colors"
              >
                <span>{lang === "hi" ? "सम्पूर्ण पैकेज एवं उन्नत विधियाँ देखें" : "View Full Advisory Package"}</span>
                <ChevronRight className="size-4" />
              </Link>
            </div>
          </Card>
        );
      })}
      </div>

      {filteredCrops.length === 0 && (
        <div className="text-center py-16 bg-white border border-[#e5e7eb] rounded-xl my-6">
          <Sprout className="size-12 text-[#9ca3af] mx-auto mb-3" />
          <h3 className="text-lg font-bold text-[#14532d]">
            {lang === "hi" ? "कोई फसल नहीं मिली" : "No crops match your filter"}
          </h3>
          <p className="text-sm text-[#6b7280] mt-1">
            {lang === "hi" ? "कृपया अन्य फ़िल्टर अथवा खोज शब्द का चयन करें।" : "Try clearing your search or season filters."}
          </p>
        </div>
      )}

      {/* Newly Added 201 Crop Field Image Gallery */}
      <div className="mt-10">
        <CropFieldGallery initialLimit={12} />
      </div>
    </div>
  );
}
