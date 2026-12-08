"use client";

import React, { useEffect, useState } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { Badge } from "@/components/ui/Badge";
import { useI18n } from "@/lib/i18n";

interface ActivityItem {
  crop_en: string;
  crop_hi: string;
  action_en: string;
  action_hi: string;
  priority: "high" | "medium";
}

interface MonthPlan {
  title_en: string;
  title_hi: string;
  season_en: string;
  season_hi: string;
  image: string;
  advisory_en: string;
  advisory_hi: string;
  activities: ActivityItem[];
}

export default function CropCalendarPage() {
  const { lang } = useI18n();
  const [selectedSeason, setSelectedSeason] = useState<"all" | "kharif" | "rabi" | "zaid">("all");
  const [selectedMonth, setSelectedMonth] = useState("november");

  const months = [
    { id: "june", seasonGroup: "kharif" as const, name_hi: "जून", name_en: "June", season_hi: "खरीफ आरंभ", season_en: "Kharif Nursery" },
    { id: "july", seasonGroup: "kharif" as const, name_hi: "जुलाई", name_en: "July", season_hi: "खरीफ रोपाई", season_en: "Transplanting" },
    { id: "august", seasonGroup: "kharif" as const, name_hi: "अगस्त", name_en: "August", season_hi: "निराई-पोषण", season_en: "Top Dressing" },
    { id: "september", seasonGroup: "kharif" as const, name_hi: "सितम्बर", name_en: "September", season_hi: "कीट निगरानी", season_en: "IPM Watch" },
    { id: "october", seasonGroup: "rabi" as const, name_hi: "अक्टूबर", name_en: "October", season_hi: "रबी तैयारी", season_en: "Rabi Prep" },
    { id: "november", seasonGroup: "rabi" as const, name_hi: "नवम्बर", name_en: "November", season_hi: "गेहूँ बुवाई", season_en: "Wheat Sowing" },
    { id: "december", seasonGroup: "rabi" as const, name_hi: "दिसम्बर", name_en: "December", season_hi: "CRI सिंचाई", season_en: "CRI Irrigation" },
    { id: "january", seasonGroup: "rabi" as const, name_hi: "जनवरी", name_en: "January", season_hi: "माहू/रतुआ", season_en: "Aphid & Rust" },
    { id: "february", seasonGroup: "rabi" as const, name_hi: "फरवरी", name_en: "February", season_hi: "बसंत गन्ना", season_en: "Spring Cane" },
    { id: "march", seasonGroup: "zaid" as const, name_hi: "मार्च", name_en: "March", season_hi: "जायद बुवाई", season_en: "Zaid Sowing" },
    { id: "april", seasonGroup: "zaid" as const, name_hi: "अप्रैल", name_en: "April", season_hi: "रबी कटाई", season_en: "Rabi Harvest" },
    { id: "may", seasonGroup: "zaid" as const, name_hi: "मई", name_en: "May", season_hi: "हरी खाद", season_en: "Green Manure" },
  ];

  const seasonTabs = [
    { id: "all" as const, label_hi: "सभी मौसम (12 माह)", label_en: "All Seasons (12 Months)", defaultMonth: "november" },
    { id: "kharif" as const, label_hi: "खरीफ मौसम (जून–सितम्बर)", label_en: "Kharif Season (Jun–Sep)", defaultMonth: "june" },
    { id: "rabi" as const, label_hi: "रबी मौसम (अक्टूबर–फरवरी)", label_en: "Rabi Season (Oct–Feb)", defaultMonth: "november" },
    { id: "zaid" as const, label_hi: "जायद मौसम (मार्च–मई)", label_en: "Zaid Season (Mar–May)", defaultMonth: "march" },
  ];

  const handleSeasonSelect = (seasonId: "all" | "kharif" | "rabi" | "zaid", defaultMonth: string) => {
    setSelectedSeason(seasonId);
    setSelectedMonth(defaultMonth);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const seasonParam = params.get("season")?.toLowerCase();
    const monthParam = params.get("month")?.toLowerCase();
    if (seasonParam && (seasonParam === "kharif" || seasonParam === "rabi" || seasonParam === "zaid" || seasonParam === "all")) {
      const tab = seasonTabs.find((s) => s.id === seasonParam);
      if (tab) {
        setSelectedSeason(tab.id);
        setSelectedMonth(monthParam && monthActivities[monthParam] ? monthParam : tab.defaultMonth);
        return;
      }
    }
    if (monthParam && monthActivities[monthParam]) {
      setSelectedMonth(monthParam);
    }
  }, []);

  const visibleMonths = selectedSeason === "all" ? months : months.filter((m) => m.seasonGroup === selectedSeason);

  const monthActivities: Record<string, MonthPlan> = {
    june: {
      title_en: "June Agricultural Schedule (Kharif Start)",
      title_hi: "जून माह की प्रमुख कृषि गतिविधियाँ",
      season_en: "Kharif Nursery & Sowing",
      season_hi: "खरीफ आरंभ",
      image: "/manjusha/paddy-field-manjusha.jpg",
      activities: [
        {
          crop_en: "Paddy (Rice)",
          crop_hi: "धान",
          action_en: "Raise nursery nurseries between 20 May–20 June using certified NDUAT varieties (Narendra-359, Sarjoo-52, NDR-2064, Kalanamak KN-3). Apply Trichoderma harzianum 2% WP @ 2.5 kg/ha mixed with 60–75 kg FYM during final puddling preparation.",
          action_hi: "20 मई से 20 जून तक प्रमाणित नर्सरी डालें (नरेंद्र-359, सरजू-52, एनडीआर-2064, कालानमक)। भूमि शोधन हेतु 2.5 किग्रा ट्राइकोडर्मा/हे. 60-75 किग्रा गोबर खाद में मिलाएं।",
          priority: "high",
        },
        {
          crop_en: "Pigeon Pea (Arhar) & Maize",
          crop_hi: "अरहर एवं खरीफ मक्का",
          action_en: "Sow long-duration Arhar and early Kharif Maize on raised beds with proper drainage channels before heavy monsoon rains.",
          action_hi: "जलभराव से बचाव हेतु मेड़ों पर अरहर एवं खरीफ मक्का की बुवाई शुरू करें।",
          priority: "medium",
        },
        {
          crop_en: "Sugarcane",
          crop_hi: "गन्ना",
          action_en: "Monitor third-generation Sugarcane Top Borer (June end) and maintain soil moisture before monsoon onset.",
          action_hi: "जून के अंत में गन्ना चोटी बेधक की निगरानी एवं सिंचाई प्रबंधन करें।",
          priority: "medium",
        },
      ],
      advisory_en: "Ensure strong field bunds after summer deep ploughing to conserve early monsoon rainwater, and always treat paddy nursery seed before sowing.",
      advisory_hi: "गर्मी की जुताई के बाद मजबूत मेड़बंदी करें ताकि वर्षा जल संचित रहे और नर्सरी बीज हमेशा उपचारित कर बोएं।",
    },
    july: {
      title_en: "July Agricultural Schedule (Peak Kharif Transplanting)",
      title_hi: "जुलाई माह की प्रमुख कृषि गतिविधियाँ",
      season_en: "Kharif Transplanting",
      season_hi: "खरीफ रोपाई",
      image: "/crops/paddy.jpg",
      activities: [
        {
          crop_en: "Paddy",
          crop_hi: "धान",
          action_en: "Transplant 21–25 day old seedlings maintaining 50–55 hills/sq.m. Apply basal Zinc Sulphate (25 kg/ha) to prevent Khaira disease, and Blue-Green Algae (12.5 kg/ha) 1 week after transplanting.",
          action_hi: "21-25 दिन की पौध की रोपाई करें तथा 50–55 हिल प्रति वर्ग मी. सुनिश्चित करें। खैरा रोकथाम हेतु 25 किग्रा जिंक सल्फेट व रोपाई के 7 दिन बाद 12.5 किग्रा नील हरित शैवाल दें।",
          priority: "high",
        },
        {
          crop_en: "Kharif Pulses & Millets",
          crop_hi: "मूंग, उड़द व श्री अन्न",
          action_en: "Complete sowing of Kharif Moong, Urd, Bajra, Jowar, Ragi, and Kodo millet with Rhizobium/Azotobacter biofertilizer seed treatment.",
          action_hi: "खरीफ मूंग, उड़द, बाजरा, ज्वार, रागी व कोदों की बुवाई जैव उर्वरक बीजोपचार के साथ पूर्ण करें।",
          priority: "high",
        },
      ],
      advisory_en: "Apply Pretilachlor 50% EC within 2–3 days of paddy transplanting for early weed suppression, or apply BGA 3–4 days after any herbicide spray.",
      advisory_hi: "रोपाई के 2-3 दिन के भीतर प्रेटिलाक्लोर द्वारा खरपतवार नियंत्रण करें। नील हरित शैवाल हमेशा खरपतवारनाशी के 3-4 दिन बाद डालें।",
    },
    august: {
      title_en: "August Agricultural Schedule (Top Dressing & Weed Control)",
      title_hi: "अगस्त माह की प्रमुख कृषि गतिविधियाँ",
      season_en: "Kharif Vegetative Phase",
      season_hi: "वानस्पतिक वृद्धि व निराई",
      image: "/manjusha/ipm-pheromone-trap.jpg",
      activities: [
        {
          crop_en: "Paddy & Maize",
          crop_hi: "धान एवं मक्का",
          action_en: "Apply nitrogen top-dressing at active tillering stage; perform hoeing/weeding in Maize and install 5 pheromone traps/acre for Yellow Stem Borer monitoring.",
          action_hi: "कल्ले निकलते समय नत्रजन की टॉप ड्रेसिंग करें; तना छेदक निगरानी हेतु 5 फेरोमोन ट्रैप/एकड़ लगाएं।",
          priority: "high",
        },
        {
          crop_en: "Drainage in Pulses & Vegetables",
          crop_hi: "दलहन व सब्जियाँ",
          action_en: "Drain excess rainwater promptly from Arhar, Groundnut, Soybean, and Kharif vegetable plots to prevent root rot and Bacterial Leaf Blight.",
          action_hi: "अरहर, मूंगफली, सोयाबीन व सब्जी खेतों से अतिरिक्त जल निकासी सुनिश्चित करें।",
          priority: "medium",
        },
      ],
      advisory_en: "Follow Manjusha IPM: conserve beneficial insects like spiders, ladybird beetles, and Trichogramma; avoid unnecessary broad-spectrum pesticide sprays.",
      advisory_hi: "खेत में मित्र कीटों (मकड़ी, लेडीबर्ड बीटल, ट्राइकोग्रामा) का संरक्षण करें और अनावश्यक रसायन छिड़काव से बचें।",
    },
    september: {
      title_en: "September Agricultural Schedule (Panicle & IPM Care)",
      title_hi: "सितम्बर माह की प्रमुख कृषि गतिविधियाँ",
      season_en: "Late Kharif & Early Toria",
      season_hi: "बाली अवस्था व अगेती तोरिया",
      image: "/crops/maize.jpg",
      activities: [
        {
          crop_en: "Paddy (Panicle Initiation / Flowering)",
          crop_hi: "धान (गभोट व बाली अवस्था)",
          action_en: "Maintain adequate moisture during panicle initiation and grain filling. Scout for Bacterial Leaf Blight (BLB), Sheath Blight, and Gundhi Bug.",
          action_hi: "गभोट एवं दाना भरते समय नमी बनाए रखें; शीथ ब्लाइट व गंधी बग की नियमित निगरानी करें।",
          priority: "high",
        },
        {
          crop_en: "Toria (Early Oilseed)",
          crop_hi: "तोरिया (लाही)",
          action_en: "Sow short-duration Toria varieties in vacated early Maize/fodder fields during the first fortnight for profitable Zaid/Rabi double-cropping.",
          action_hi: "सितम्बर के प्रथम पखवाड़े में खाली खेतों में अगेती तोरिया की बुवाई करें।",
          priority: "medium",
        },
      ],
      advisory_en: "Prepare Jeevamrit or Neemastra for sucking pests in early vegetables and avoid urea late application once rice flowers.",
      advisory_hi: "सब्जियों में रस चूसक कीटों पर नीमास्त्र का प्रयोग करें और धान में फूल आने के बाद यूरिया न डालें।",
    },
    october: {
      title_en: "October Agricultural Schedule (Kharif Harvest & Rabi Prep)",
      title_hi: "अक्टूबर माह की प्रमुख कृषि गतिविधियाँ",
      season_en: "Kharif Harvest & Rabi Prep",
      season_hi: "खरीफ कटाई व रबी तैयारी",
      image: "/crops/mustard.jpg",
      activities: [
        {
          crop_en: "Paddy Harvesting & Residue Management",
          crop_hi: "धान कटाई एवं पराली प्रबंधन",
          action_en: "Harvest early/medium paddy varieties when grains turn golden and store below 10–14% moisture. Manage paddy stubble using Combine Super SMS, Happy Seeder, or Super Seeder — never burn straw.",
          action_hi: "अगेती व मध्यम धान की कटाई समय पर करें। पराली कदापि न जलाएं — सुपर एस.एम.एस., हैप्पी सीडर या सुपर सीडर का प्रयोग करें।",
          priority: "high",
        },
        {
          crop_en: "Mustard / Rai & Rainfed Wheat",
          crop_hi: "राई-सरसों व असिंचित गेहूँ",
          action_en: "Sow Rai/Mustard in the first fortnight after Metalaxyl (6 g/kg) seed treatment against White Rust. Sow rainfed wheat (K-8962, K-9465, HDR-77) in the second fortnight.",
          action_hi: "अक्टूबर प्रथम पखवाड़े में सरसों तथा द्वितीय पखवाड़े में असिंचित गेहूँ (के-8962, के-9465) की बुवाई करें।",
          priority: "high",
        },
        {
          crop_en: "Autumn Sugarcane (Sahfasli)",
          crop_hi: "शरदकालीन गन्ना व सहफसली खेती",
          action_en: "Plant autumn sugarcane intercropped with Mustard, Potato, or Lentil (Manjusha Ch. 100) for dual crop returns.",
          action_hi: "शरदकालीन गन्ने की बुवाई सरसों, आलू या मसूर सहफसली के साथ करें।",
          priority: "medium",
        },
      ],
      advisory_en: "Following Manjusha Ch. 93 & 105: in-situ residue incorporation saves soil microbial biodiversity and reduces wheat sowing cost via Zero-Till Drills.",
      advisory_hi: "पराली को मिट्टी में मिलाने व जीरो टिल ड्रिल से गेहूँ बोने पर ₹1,500–2,000 प्रति एकड़ तक की बचत होती है।",
    },
    november: {
      title_en: "November Agricultural Schedule (Timely Wheat Sowing)",
      title_hi: "नवम्बर माह की प्रमुख कृषि गतिविधियाँ",
      season_en: "Rabi Peak Sowing",
      season_hi: "रबी बुवाई मुख्य",
      image: "/crops/wheat.jpg",
      activities: [
        {
          crop_en: "Wheat (Timely Irrigated)",
          crop_hi: "गेहूँ (समय से सिंचित बुवाई)",
          action_en: "Best sowing window (Nov 1–25 across UP zones; Manjusha Ch. 24). Recommended varieties for Eastern UP: K-9107, PBW-343, HD-2967, DBW-187, K-0307 (Shatabdi). Usar soils: KRL-19, KRL-210, KRL-213. Seed rate 100 kg/ha.",
          action_hi: "1–25 नवम्बर समय से बुवाई का सर्वोत्तम समय। पूर्वी उ.प्र. हेतु संस्तुत किस्में: के-9107, पीबीडब्ल्यू-343, एचडी-2967, डीबीडब्ल्यू-187। ऊसर भूमि हेतु के.आर.एल.-19 व 210। बीज दर 100 किग्रा/हे.।",
          priority: "high",
        },
        {
          crop_en: "Gram, Pea & Lentil",
          crop_hi: "चना, मटर एवं मसूर",
          action_en: "Complete sowing of Rabi pulses by mid-November with Rhizobium culture and PSB seed treatment, placing basal Phosphorus/Sulphur in furrows.",
          action_hi: "मध्य नवम्बर तक चना, मटर व मसूर की बुवाई राइजोबियम व पीएसबी उपचारित कर पूर्ण करें।",
          priority: "high",
        },
        {
          crop_en: "Potato & Mustard Thinning",
          crop_hi: "आलू एवं सरसों विरलीकरण",
          action_en: "Finish main-season potato planting by Nov 15 and earth up early potato plots; thin dense mustard seedlings to 10–12 cm plant spacing before 1st irrigation.",
          action_hi: "15 नवम्बर तक मुख्य आलू की बुवाई पूर्ण करें तथा सरसों में पहली सिंचाई से पूर्व 10-12 सेमी अंतराल पर विरलीकरण करें।",
          priority: "medium",
        },
      ],
      advisory_en: "Maintain NPK 4:2:1 balance (120:60:40 kg/ha for timely irrigated wheat) and sow at 4–5 cm depth using Seed-cum-Fertilizer Drill (saves 15–20% seed).",
      advisory_hi: "उर्वरकों का अनुपात 4:2:1 रखें तथा सीड कम फर्टिलाइजर ड्रिल से 4-5 सेमी गहराई पर बुवाई करें (15-20% बीज की बचत)।",
    },
    december: {
      title_en: "December Agricultural Schedule (CRI Irrigation & Late Wheat)",
      title_hi: "दिसम्बर माह की प्रमुख कृषि गतिविधियाँ",
      season_en: "Rabi Early Management",
      season_hi: "CRI सिंचाई व पछेती बुवाई",
      image: "/crops/wheat/wheat0001a.jpeg",
      activities: [
        {
          crop_en: "Wheat First Irrigation (CRI Stage)",
          crop_hi: "गेहूँ में प्रथम सिंचाई (ताज मूल अवस्था)",
          action_en: "Provide critical Crown Root Initiation (CRI) irrigation 20–25 days after sowing along with remaining split Urea top-dressing.",
          action_hi: "बुवाई के 20–25 दिन पर क्राउन रूट (CRI) अवस्था में प्रथम सिंचाई कर शेष यूरिया की पहली किस्त दें।",
          priority: "high",
        },
        {
          crop_en: "Late Sown Wheat (Up to Dec 25)",
          crop_hi: "पछेती गेहूँ बुवाई (25 दिसम्बर तक)",
          action_en: "For fields vacated after Sugarcane/Potato harvest, sow late varieties (DBW-14, Malviya-234, NW-1014, NW-2036, PBW-373) at 125 kg/ha.",
          action_hi: "गन्ना/आलू के बाद खाली खेतों में 25 दिसम्बर तक डीबीडब्ल्यू-14, मालवीय-234, एनडब्ल्यू-1014/2036 पछेती किस्में 125 किग्रा/हे. दर से बोएं।",
          priority: "high",
        },
      ],
      advisory_en: "Control Phalaris minor (Gehun ka Mama) 30–35 days after sowing (after 1st irrigation) using university-recommended herbicides.",
      advisory_hi: "प्रथम सिंचाई के बाद 30–35 दिन की अवस्था पर संकरी पत्ती (गेहूँ का मामा) का समय पर नियंत्रण करें।",
    },
    january: {
      title_en: "January Agricultural Schedule (Frost, Aphid & Rust Vigil)",
      title_hi: "जनवरी माह की प्रमुख कृषि गतिविधियाँ",
      season_en: "Peak Winter Protection",
      season_hi: "पाला, माहू व रतुआ निगरानी",
      image: "/pests/aphids.jpg",
      activities: [
        {
          crop_en: "Mustard (Aphid / Chepa) & White Rust",
          crop_hi: "सरसों में माहू एवं सफेद रतुआ",
          action_en: "Install 10–12 yellow sticky traps/acre and conserve ladybird predators. If aphid threshold crosses 25/plant, follow ICAR/NDUAT IPM measures; monitor abaxial leaves for White Rust pustules.",
          action_hi: "10–12 पीले चिपचिपे कार्ड/एकड़ लगाएं; मित्र कीट लेडीबर्ड बीटल बचाएं तथा सफेद रतुआ/छाछिया लक्षणों पर निगरानी रखें।",
          priority: "high",
        },
        {
          crop_en: "Wheat & Potato (Frost & Early/Late Blight)",
          crop_hi: "गेहूँ व आलू (पाला एवं झुलसा प्रबंधन)",
          action_en: "Give light irrigation if severe frost forecast is issued by IMD. Watch Wheat leaves for Yellow Rust stripes and Potato crops for Late Blight spots during foggy weather.",
          action_hi: "कोहरे व पाले की चेतावनी पर हल्की सिंचाई करें; गेहूँ में पीला रतुआ व आलू में झुलसा रोग की नियमित जाँच करें।",
          priority: "high",
        },
      ],
      advisory_en: "Use cow-based Neemastra or 5% NSKE as first-line botanical protection against early mustard aphid colonies.",
      advisory_hi: "सरसों में माहू की प्रारंभिक अवस्था में नीमास्त्र या 5% नीम आधारित जैविक घोल का छिड़काव उपयोगी रहता है।",
    },
    february: {
      title_en: "February Agricultural Schedule (Grain Filling & Spring Cane)",
      title_hi: "फरवरी माह की प्रमुख कृषि गतिविधियाँ",
      season_en: "Rabi Grain Filling & Spring Sowing",
      season_hi: "दाना भराव एवं बसंत गन्ना",
      image: "/crops/sugarcane.jpg",
      activities: [
        {
          crop_en: "Wheat & Pulses",
          crop_hi: "गेहूँ, चना एवं मटर",
          action_en: "Maintain moisture at heading/milking stages in wheat. Install 15–20 bird T-perches/acre in chickpea/gram fields and scout for Gram Pod Borer (Helicoverpa).",
          action_hi: "गेहूँ की बाली व दूधिया अवस्था में सिंचाई सुनिश्चित करें। चने में फली छेदक हेतु 15–20 टी-खूंटियां लगाएं।",
          priority: "high",
        },
        {
          crop_en: "Spring Sugarcane Planting",
          crop_hi: "बसंतकालीन गन्ना बुवाई",
          action_en: "Plant spring sugarcane in February–March using 2-bud healthy setts treated with fungicide/Trichoderma; intercrop with Zaid Moong or Urd.",
          action_hi: "फरवरी–मार्च में रोगमुक्त बीज द्वारा बसंतकालीन गन्ने की बुवाई कर साथ में मूंग/उड़द की सहफसली बुवाई करें।",
          priority: "medium",
        },
      ],
      advisory_en: "Foliar sprays of 2% Urea/Potash or Nano Urea/Boron in crops showing micronutrient deficiency improve grain weight at milking stage (Manjusha Part I p.11).",
      advisory_hi: "मृदा कमी की स्थिति में दुग्धावस्था पर पोटाश/बोरॉन का पर्णीय छिड़काव दाने की चमक व वजन बढ़ाता है।",
    },
    march: {
      title_en: "March Agricultural Schedule (Zaid Pulses & Mustard Harvest)",
      title_hi: "मार्च माह की प्रमुख कृषि गतिविधियाँ",
      season_en: "Oilseed Harvest & Zaid Sowing",
      season_hi: "तिलहन कटाई व जायद बुवाई",
      image: "/manjusha/zaid-moong-pods.jpg",
      activities: [
        {
          crop_en: "Zaid Moong, Urd & Sunflower",
          crop_hi: "जायद मूंग, उड़द व सूरजमुखी",
          action_en: "As fields empty after Mustard, Potato, and Pea harvest, sow 60–70 day Zaid Moong/Urd and Zaid Sunflower (Manjusha Ch. 36–38) for bonus summer income and nitrogen fixation.",
          action_hi: "सरसों, मटर व आलू की कटाई के तुरंत बाद 60–70 दिन वाली जायद मूंग, उड़द व सूरजमुखी की बुवाई करें।",
          priority: "high",
        },
        {
          crop_en: "Mustard, Gram & Lentil Harvesting",
          crop_hi: "सरसों, चना व मसूर कटाई",
          action_en: "Harvest Mustard when 75–80% pods turn yellow to prevent shattering losses; harvest mature Gram and Masoor.",
          action_hi: "75–80% फलियां पीली पड़ने पर सरसों की समय पर कटाई करें ताकि दाना झड़ने से नुकसान न हो।",
          priority: "medium",
        },
      ],
      advisory_en: "Irrigate Zaid pulses lightly at pre-flowering (25–30 days) and pod-filling stages; avoid deep standing water.",
      advisory_hi: "जायद मूंग/उड़द में फूल आने से पहले व फली बनते समय हल्की सिंचाई करें।",
    },
    april: {
      title_en: "April Agricultural Schedule (Wheat Harvest & Safe Grain Storage)",
      title_hi: "अप्रैल माह की प्रमुख कृषि गतिविधियाँ",
      season_en: "Rabi Harvest & Storage",
      season_hi: "गेहूँ कटाई व सुरक्षित भण्डारण",
      image: "/crops/wheat.jpg",
      activities: [
        {
          crop_en: "Wheat Harvesting & Straw Management",
          crop_hi: "गेहूँ कटाई, मड़ाई एवं भूसा प्रबंधन",
          action_en: "Harvest wheat promptly, dry threshed grain thoroughly in sun until moisture drops to 8–10% (stops storage weevil damage except Khapra beetle; Manjusha Ch. 116), and use Straw Reaper instead of burning.",
          action_hi: "कटाई व मड़ाई उपरांत दाने को धूप में 8–10% नमी तक सुखाकर भण्डारित करें (अध्याय 116)। स्ट्रॉ रीपर से भूसा बनाएं, अवशेष न जलाएं।",
          priority: "high",
        },
        {
          crop_en: "Summer Ploughing & Orchard Care",
          crop_hi: "गर्मी की गहरी जुताई व बागवानी",
          action_en: "Begin deep summer ploughing (soil solarization) immediately after wheat harvest to destroy dormant soil pests, fungal spores, and perennial weed roots.",
          action_hi: "कटाई के तुरंत बाद गर्मी की गहरी जुताई शुरू करें जिससे मिट्टी में छिपे कीट-रोग व खरपतवार नष्ट हों।",
          priority: "medium",
        },
      ],
      advisory_en: "Never use banned grain fumigant packs (10/20-tablet 3g Aluminium Phosphide tubes are prohibited under GOI S.O. 677(E); Manjusha Ch. 117). Dry neem leaves and airtight metal/hermetic bins keep grain safe.",
      advisory_hi: "अनाज भण्डारण में प्रतिबंधित रसायन प्रयोग न करें; 8-10% नमी पर वायुरोधी बिन व सूखी नीम पत्ती का सुरक्षित उपयोग करें।",
    },
    may: {
      title_en: "May Agricultural Schedule (Green Manuring & Soil Testing)",
      title_hi: "मई माह की प्रमुख कृषि गतिविधियाँ",
      season_en: "Soil Health & Nursery Prep",
      season_hi: "हरी खाद व मृदा जाँच",
      image: "/soil/soil-sampling.jpg",
      activities: [
        {
          crop_en: "Green Manure (Dhaincha / Sunhemp)",
          crop_hi: "हरी खाद (ढैंचा / सनई)",
          action_en: "Sow Dhaincha or Sunhemp in early May (with recommended basal Phosphorus; Manjusha Ch. 1) so 45-day green biomass can be ploughed into soil 7–10 days before paddy transplanting.",
          action_hi: "मई में ढैंचा या सनई (फॉस्फोरस के साथ) की बुवाई करें ताकि धान रोपाई से पूर्व हरी खाद पलट कर मिट्टी की उर्वरता बढ़ाई जा सके।",
          priority: "high",
        },
        {
          crop_en: "Pre-Kharif Soil Sampling & Paddy Seed Sourcing",
          crop_hi: "मृदा परीक्षण एवं खरीफ बीज व्यवस्था",
          action_en: "Collect Z-pattern soil samples from fallow fields for Soil Health Card NPK & micronutrient (Zn, Fe, S, B) testing before Kharif fertilizer purchase, and source certified seed by May 20.",
          action_hi: "खाली खेतों से मिट्टी का नमूना लेकर एनपीके व सूक्ष्म पोषक (जिंक, सल्फर, बोरॉन) की जाँच कराएं तथा प्रमाणित बीज क्रय करें।",
          priority: "medium",
        },
      ],
      advisory_en: "Green manuring with Dhaincha supplies substantial organic nitrogen and significantly improves Usar/sodic soil structure across UP.",
      advisory_hi: "ढैंचा की हरी खाद से मिट्टी को प्राकृतिक नाइट्रोजन मिलती है और ऊसर/क्षारीय भूमि में भी भारी सुधार होता है।",
    },
  };

  const current = monthActivities[selectedMonth] || monthActivities.november;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumbs
        items={[{ label: lang === "hi" ? "फसल कैलेंडर" : "Crop Calendar" }]}
      />

      <div className="my-6">
        <SectionHeader
          title={lang === "hi" ? "उत्तर प्रदेश मासिक फसल कैलेंडर" : "UP 12-Month Agricultural Calendar"}
          subtitle={
            lang === "hi"
              ? "कृषि ज्ञान मंजूषा (भाग 1 व 2) और एनडीयूएटी संस्तुतियों पर आधारित पूरे 12 माह की बुवाई, सिंचाई, खाद व फसल रक्षा कार्य-योजना"
              : "Complete January–December agronomic operations, varieties, irrigation, and IPM schedule based on Krishi Gyan Manjusha & NDUAT advisories"
          }
        />
      </div>

      {/* Season Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-4">
        {seasonTabs.map((st) => (
          <button
            key={st.id}
            type="button"
            onClick={() => handleSeasonSelect(st.id, st.defaultMonth)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
              selectedSeason === st.id
                ? "bg-[#14532d] text-white border-[#14532d] shadow-xs"
                : "bg-white text-[#374151] border-[#e5e7eb] hover:bg-[#f0fdf4]"
            }`}
          >
            {lang === "hi" ? st.label_hi : st.label_en}
          </button>
        ))}
      </div>

      {/* Month Selector Grid */}
      <div className={`grid grid-cols-3 sm:grid-cols-4 ${visibleMonths.length <= 5 ? "md:grid-cols-5" : "md:grid-cols-6 lg:grid-cols-12"} gap-2 mb-8`}>
        {visibleMonths.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelectedMonth(m.id)}
            className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col justify-between ${
              selectedMonth === m.id
                ? "bg-[#15803d] text-white border-[#15803d] shadow-sm font-bold scale-105"
                : "bg-white text-[#374151] border-[#e5e7eb] hover:bg-[#f8faf5]"
            }`}
          >
            <span className="text-sm font-bold block">{lang === "hi" ? m.name_hi : m.name_en}</span>
            <span className={`text-[10px] mt-1 line-clamp-1 ${selectedMonth === m.id ? "text-[#fef08a]" : "text-[#6b7280]"}`}>
              {lang === "hi" ? m.season_hi : m.season_en}
            </span>
          </button>
        ))}
      </div>

      {/* Month Activities Detail */}
      <div className="bg-white rounded-2xl border border-[#e5e7eb] shadow-xs mb-8 overflow-hidden">
        <div className="relative h-44 sm:h-52 w-full overflow-hidden">
          <img
            src={current.image}
            alt={lang === "hi" ? current.season_hi : current.season_en}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-end justify-between gap-3 text-white">
            <div>
              <span className="text-xs font-bold bg-[#15803d] text-white px-3 py-1 rounded-full shadow-xs mb-1.5 inline-block">
                {lang === "hi" ? current.season_hi : current.season_en}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                {lang === "hi" ? current.title_hi : current.title_en}
              </h3>
            </div>
            <div className="text-xs text-[#86efac] font-semibold bg-white/10 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-white/20">
              {lang === "hi" ? "कृषि ज्ञान मंजूषा संस्तुति" : "Manjusha Package of Practices"}
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4 mb-6">
            {current.activities.map((act, idx) => (
              <div
                key={idx}
                className="p-4 bg-[#f8faf5] border border-[#e5e7eb] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <span className="text-xs font-bold text-[#15803d] bg-[#dcfce7] px-2.5 py-0.5 rounded">
                    {lang === "hi" ? `फसल: ${act.crop_hi}` : `Crop: ${act.crop_en}`}
                  </span>
                  <p className="text-sm text-[#1f2937] font-medium mt-1.5 leading-relaxed">
                    {lang === "hi" ? act.action_hi : act.action_en}
                  </p>
                </div>
                <Badge variant={act.priority === "high" ? "danger" : "warning"} size="sm" className="shrink-0">
                  {lang === "hi"
                    ? `प्राथमिकता: ${act.priority === "high" ? "उच्च" : "मध्यम"}`
                    : `Priority: ${act.priority === "high" ? "High" : "Medium"}`}
                </Badge>
              </div>
            ))}
          </div>

          <div className="p-4 bg-[#f0fdf4] border border-[#bbf7d0] rounded-xl text-xs sm:text-sm text-[#14532d] leading-relaxed">
            <strong>{lang === "hi" ? "विशेष वैज्ञानिक परामर्श: " : "Technical Field Advisory: "}</strong>
            {lang === "hi" ? current.advisory_hi : current.advisory_en}
          </div>
        </div>
      </div>

      <SourceBadge
        sourceName={
          lang === "hi"
            ? "कृषि ज्ञान मंजूषा (उ.प्र. कृषि विभाग) एवं एनडीयूएटी प्रसार निदेशालय, अयोध्या"
            : "Krishi Gyan Manjusha (UP Dept. of Agriculture) & NDUAT Directorate of Extension, Ayodhya"
        }
        updatedAt="2026-04-01"
      />
    </div>
  );
}
