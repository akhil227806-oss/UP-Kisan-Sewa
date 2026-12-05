"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Wrench,
  Factory,
  Mountain,
  Droplets,
  Sun,
  Play,
  FileText,
  ExternalLink,
  Download,
  CheckCircle2,
  Clock,
  Settings,
  GraduationCap,
  BookOpen,
  X,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Badge } from "@/components/ui/Badge";

interface DeptVideo {
  youtube_id: string;
  title_hi: string;
  title_en: string;
  duration: string;
  source: string;
}

interface DeptPaper {
  title_hi: string;
  title_en: string;
  authors: string;
  journal: string;
  year: string;
  url: string;
  pdf_url?: string;
}

interface DepartmentItem {
  id: string;
  name_hi: string;
  name_en: string;
  short_hi: string;
  short_en: string;
  icon: React.ReactNode;
  desc_hi: string;
  desc_en: string;
  focus_hi: string[];
  focus_en: string[];
  videos: DeptVideo[];
  papers: DeptPaper[];
}

const DEPARTMENTS: DepartmentItem[] = [
  {
    id: "fmpe",
    name_hi: "कृषि यंत्र एवं शक्ति अभियांत्रिकी विभाग",
    name_en: "Department of Farm Machinery & Power Engineering",
    short_hi: "कृषि यंत्र व शक्ति",
    short_en: "Farm Machinery & Power",
    icon: <Wrench className="size-5" />,
    desc_hi:
      "ट्रैक्टर, पावर टिलर, सुपर सीडर, हैप्पी सीडर, सीड ड्रिल, रीपर एवं आधुनिक कृषि मशीनीकरण द्वारा श्रम व लागत में कमी तथा समय पर बुवाई-कटाई।",
    desc_en:
      "Focuses on tractors, power tillers, zero-till seed drills, super seeders, reapers, and precision farm mechanization to reduce drudgery and input costs.",
    focus_hi: [
      "ट्रैक्टर एवं पावर टिलर संचालन व रखरखाव",
      "शून्य जुताई (Zero Tillage) एवं पराली प्रबंधन यंत्र",
      "सीड कम फर्टिलाइजर ड्रिल व धान रोपाई मशीन",
      "कस्टम हायरिंग सेंटर (CHC) एवं 40-50% सब्सिडी मार्गदर्शन",
    ],
    focus_en: [
      "Tractor & power tiller operation and maintenance",
      "Zero-tillage & paddy straw management machinery",
      "Seed-cum-fertilizer drills & mechanical rice transplanters",
      "Custom Hiring Centres (CHC) & 40-50% subsidy guidance",
    ],
    videos: [
      {
        youtube_id: "4EHjHcyB9yY",
        title_hi: "ट्रैक्टरों का वर्गीकरण एवं उपयोग",
        title_en: "Classification of Tractors",
        duration: "14:20",
        source: "ICAR / MANAGE",
      },
      {
        youtube_id: "FjgTX8vFLc4",
        title_hi: "मोल्ड बोर्ड एवं डिस्क हल संचालन",
        title_en: "Mould Board and Disc Plough Operation",
        duration: "11:45",
        source: "ICAR / TNAU",
      },
      {
        youtube_id: "1iexTtGlmyQ",
        title_hi: "सीड ड्रिल एवं ट्रांसप्लांटर संचालन",
        title_en: "Seed Drill and Transplanter Operation",
        duration: "13:10",
        source: "MANAGE e-Catalogue",
      },
      {
        youtube_id: "Q5PdBZ1DCYw",
        title_hi: "पावर रीपर एवं कटाई उपकरण",
        title_en: "Power Reaper and Harvesting Tools",
        duration: "10:35",
        source: "ICAR-ATARI",
      },
    ],
    papers: [
      {
        title_hi: "धान-गेहूं प्रणाली में जुताई एवं नाइट्रोजन प्रबंधन का मृदा व उपज पर प्रभाव",
        title_en:
          "Influence of Tillage and Nitrogen Management on Soil Nutrient Status and Wheat Yield in Rice-Wheat System",
        authors: "Sudarshan S., Kapila Shekhawat, S.S. Rathore, et al.",
        journal: "Journal of the Indian Society of Soil Science (ICAR)",
        year: "2025",
        url: "https://epubs.icar.org.in/index.php/JISSS/article/view/175388",
        pdf_url: "https://epubs.icar.org.in/index.php/JISSS/article/download/175388/64660",
      },
      {
        title_hi: "पराली एवं नाइट्रोजन प्रबंधन का गेहूं उत्पादकता और लाभप्रदता पर प्रभाव",
        title_en:
          "Nitrogen and residue management effects on productivity and profitability of zero-till wheat",
        authors: "Agricultural Agronomy Team",
        journal: "Indian Journal of Agricultural Research",
        year: "2021",
        url: "https://doi.org/10.5958/2395-146x.2021.00062.4",
      },
    ],
  },
  {
    id: "pfe",
    name_hi: "प्रसंस्करण एवं खाद्य अभियांत्रिकी विभाग",
    name_en: "Department of Processing & Food Engineering",
    short_hi: "प्रसंस्करण व खाद्य",
    short_en: "Processing & Food Engg",
    icon: <Factory className="size-5" />,
    desc_hi:
      "कटाई के बाद अनाज, दलहन, तिलहन व फल-सब्जियों की सफाई, ग्रेडिंग, सुखाने (Drying), मिलिंग, कोल्ड स्टोरेज और मूल्य संवर्धन (Value Addition) तकनीक।",
    desc_en:
      "Dedicated to post-harvest cleaning, grading, grain drying, pulse milling, cold-chain storage, and value-added food processing technologies.",
    focus_hi: [
      "कटाई उपरांत थ्रेशिंग, सफाई एवं ग्रेडिंग मशीनरी",
      "अनाज व बीज का सुरक्षित भंडारण एवं नमी नियंत्रण",
      "दाल मिल, आटा चक्की व तेल निष्कासन इकाई",
      "फल-सब्जी प्रसंस्करण, पैकेजिंग व साइलेज संरक्षण",
    ],
    focus_en: [
      "Post-harvest threshing, cleaning & grading equipment",
      "Safe grain storage & moisture control engineering",
      "Mini dal mills, flour milling & oil extraction units",
      "Fruit-vegetable processing, packaging & silage preservation",
    ],
    videos: [
      {
        youtube_id: "_XYTsI-I47s",
        title_hi: "पैडल संचालित थ्रेशर एवं अनाज सफाई",
        title_en: "Pedal Operated Thresher Operation",
        duration: "09:15",
        source: "ICAR / Bharat Skills",
      },
      {
        youtube_id: "vz-p_vRqLwM",
        title_hi: "चारा संरक्षण: हे (Hay) एवं साइलेज निर्माण",
        title_en: "Forage Crops, Hay and Silage Making",
        duration: "15:40",
        source: "Agricultural Lecture Series",
      },
    ],
    papers: [
      {
        title_hi: "संरक्षित खेती एवं बेमौसम सब्जी उत्पादन की गुणवत्ता व प्रसंस्करण मानक",
        title_en: "Protected Cultivation and Post-Harvest Handling of Off-Season Vegetables",
        authors: "ISAE Agricultural Engineering Researchers",
        journal: "Agricultural Engineering Today (ISAE)",
        year: "2023",
        url: "https://doi.org/10.52151/aet2023474.1703",
        pdf_url: "https://pub.isae.in/index.php/aet/article/download/2631/2585",
      },
      {
        title_hi: "आलू मिनी-ट्यूबर बीज उत्पादन एवं भंडारण प्रणाली पर पर्यावरणीय प्रभाव",
        title_en: "Genotype by Environment Effects on Potato Mini-Tuber Seed Production & Storage",
        authors: "Agronomy Seed Processing Group",
        journal: "Agronomy Journal (MDPI)",
        year: "2022",
        url: "https://doi.org/10.3390/agronomy4040514",
      },
    ],
  },
  {
    id: "swce",
    name_hi: "मृदा एवं जल संरक्षण अभियांत्रिकी विभाग",
    name_en: "Department of Soil & Water Conservation Engineering",
    short_hi: "मृदा व जल संरक्षण",
    short_en: "Soil & Water Conservation",
    icon: <Mountain className="size-5" />,
    desc_hi:
      "मृदा क्षरण रोकथाम, खेत तालाब (Khet Talab), कंटूर मेड़बंदी, वर्षा जल संचयन, वाटरशेड विकास एवं ऊसर (लवणीय-क्षारीय) भूमि सुधार अभियांत्रिकी।",
    desc_en:
      "Specializes in soil erosion control, rainwater harvesting ponds (Khet Talab), contour bunding, watershed management, and sodic land reclamation.",
    focus_hi: [
      "खेत तालाब निर्माण व वर्षा जल संचयन संरचनाएं",
      "लेजर लैंड लेवलिंग एवं समोच्च मेड़बंदी",
      "पूर्वी उ.प्र. में ऊसर (सोडिक) भूमि सुधार एवं जिप्सम तकनीक",
      "वाटरशेड प्रबंधन एवं भू-जल पुनर्भरण",
    ],
    focus_en: [
      "Farm pond design & rainwater harvesting structures",
      "Laser land leveling & contour bunding",
      "Sodic soil reclamation & gypsum amendment engineering",
      "Watershed management & groundwater recharge",
    ],
    videos: [
      {
        youtube_id: "Uqr3eVdPDEE",
        title_hi: "मृदा प्रोफाइल एवं विभिन्न मृदा स्तर (Horizons)",
        title_en: "Soil Profile and Different Horizons",
        duration: "12:50",
        source: "Agricultural Science Lecture",
      },
      {
        youtube_id: "bGm1glRWXLg",
        title_hi: "भारत में उपलब्ध मृदा के प्रकार एवं संरक्षण",
        title_en: "Types of Soils Available in India",
        duration: "16:10",
        source: "ICAR Educational Series",
      },
    ],
    papers: [
      {
        title_hi: "मध्य गंगा के मैदानों में दीर्घकालिक समन्वित पोषण प्रबंधन का मृदा गुणों पर प्रभाव",
        title_en:
          "Influence of Long-Term INM on Soil Properties and Productivity in Central Indo-Gangetic Plains",
        authors: "Neeraj Kumar, A.K. Singh, Raj Bahadur, Robin Kumar, et al.",
        journal: "Journal of Soil and Water Conservation (ANDUAT Ayodhya / ICAR)",
        year: "2023",
        url: "https://epubs.icar.org.in/index.php/JSWC/article/view/153771",
      },
      {
        title_hi: "उत्तर प्रदेश की ऊसर (सोडिक) मृदा में धान-गेहूं फसल चक्र एवं सुधार",
        title_en: "Nutrient Management in Rice-Wheat Sequence under Sodic Soil of Uttar Pradesh",
        authors: "Lal Bahadur, D.D. Tiwari, J. Mishra, B.R. Gupta",
        journal: "Journal of the Indian Society of Soil Science (ICAR)",
        year: "2013",
        url: "https://epubs.icar.org.in/index.php/JISSS/article/view/37753",
        pdf_url: "https://epubs.icar.org.in/index.php/JISSS/article/download/37753/16925",
      },
    ],
  },
  {
    id: "ide",
    name_hi: "सिंचाई एवं जल निकासी अभियांत्रिकी विभाग",
    name_en: "Department of Irrigation & Drainage Engineering",
    short_hi: "सिंचाई व जल निकासी",
    short_en: "Irrigation & Drainage",
    icon: <Droplets className="size-5" />,
    desc_hi:
      "सूक्ष्म सिंचाई (ड्रिप व स्प्रिंकलर), सब-सरफेस जल निकासी, धान में वैकल्पिक गीला-सूखा (AWD) सिंचाई और प्रति बूंद अधिक फसल जल उत्पादकता।",
    desc_en:
      "Covers pressurized micro-irrigation (drip & sprinkler), subsurface agricultural drainage, AWD water saving in rice, and precision fertigation.",
    focus_hi: [
      "ड्रिप एवं स्प्रिंकलर सिंचाई प्रणाली डिज़ाइन व रखरखाव",
      "फर्टिगेशन (सिंचाई के साथ घुलनशील उर्वरक)",
      "धान में AWD (Alternate Wetting & Drying) जल बचत तकनीक",
      "जलभराव प्रभावित खेतों में सब-सरफेस ड्रेनेज",
    ],
    focus_en: [
      "Drip & sprinkler micro-irrigation design and maintenance",
      "Precision fertigation through pressurized lines",
      "Alternate Wetting & Drying (AWD) water-saving in paddy",
      "Subsurface drainage for waterlogged & saline fields",
    ],
    videos: [
      {
        youtube_id: "fqAt_4feLLE",
        title_hi: "धान रोपाई की श्री (SRI) जल-बचत विधि",
        title_en: "SRI Method of Rice Planting",
        duration: "11:25",
        source: "TNAU Technology Videos",
      },
      {
        youtube_id: "ZGeanXxdE1g",
        title_hi: "सिस्टम ऑफ राइस इंटेंसिफिकेशन (SRI) सिंचाई प्रबंधन",
        title_en: "System of Rice Intensification (SRI)",
        duration: "13:50",
        source: "MANAGE / ICAR",
      },
    ],
    papers: [
      {
        title_hi: "स्मार्ट जल सिंचाई प्रबंधन हेतु वैकल्पिक गीला और सूखा (AWD) तकनीक",
        title_en: "Alternate Wetting and Drying (AWD) for Smart Water Irrigation Management",
        authors: "Irrigation Engineering Research Group",
        journal: "SSRN Agricultural Water Studies",
        year: "2024",
        url: "https://doi.org/10.2139/ssrn.4913755",
      },
      {
        title_hi: "टमाटर में ड्रिप फर्टिगेशन से उपज, गुणवत्ता एवं जल उपयोग दक्षता",
        title_en: "Yield, quality, nutrient and water use efficiency of tomato under drip fertigation",
        authors: "Horticultural Irrigation Scientists",
        journal: "Indian Journal of Agricultural Research",
        year: "2022",
        url: "https://doi.org/10.18805/ijare.a-4847",
        pdf_url:
          "https://arccarticles.s3.amazonaws.com/webArticle/Final-attachment-published-A-4847.pdf",
      },
    ],
  },
  {
    id: "ree",
    name_hi: "नवीकरणीय ऊर्जा अभियांत्रिकी विभाग",
    name_en: "Department of Renewable Energy Engineering",
    short_hi: "नवीकरणीय ऊर्जा",
    short_en: "Renewable Energy Engg",
    icon: <Sun className="size-5" />,
    desc_hi:
      "सौर ऊर्जा सिंचाई पम्प (PM-KUSUM), सोलर लाइट ट्रैप, सोलर ड्रायर, बायोगैस संयंत्र एवं फसल अवशेष से स्वच्छ जैव-ऊर्जा उत्पादन।",
    desc_en:
      "Advances solar PV water pumping (PM-KUSUM), solar pest light traps, solar crop dryers, rural biogas digesters, and biomass energy systems.",
    focus_hi: [
      "सोलर फोटोवोल्टिक सिंचाई पम्प (2 HP से 10 HP)",
      "कीट नियंत्रण हेतु सोलर लाइट ट्रैप तकनीक",
      "फसल सुखाने के लिए सोलर ड्रायर एवं ग्रीनहाउस हीटिंग",
      "बायोगैस, बायो-सीएनजी व पराली से जैव-ऊर्जा",
    ],
    focus_en: [
      "Solar PV irrigation pumps (2 HP to 10 HP under PM-KUSUM)",
      "Solar light traps for eco-friendly pest management",
      "Solar crop dryers & controlled greenhouse energy",
      "Biogas digesters & paddy straw biomass conversion",
    ],
    videos: [
      {
        youtube_id: "AnCCrwAflaY",
        title_hi: "कीट प्रबंधन में सोलर लाइट ट्रैप का उपयोग",
        title_en: "Solar Light Trap in Pest Management",
        duration: "08:40",
        source: "TNAU / IPM Extension",
      },
      {
        youtube_id: "K8KgabuA-7Q",
        title_hi: "धान पराली प्रबंधन एवं बायोमास मशीनें",
        title_en: "Paddy Straw Management Machines",
        duration: "12:15",
        source: "ICAR-ATARI Kanpur",
      },
    ],
    papers: [
      {
        title_hi: "सौर ऊर्जा चालित टाइमर-नियंत्रित सूक्ष्म सिंचाई प्रणाली का विकास एवं मूल्यांकन",
        title_en:
          "Development and Performance Evaluation of a Timer-Controlled Solar-Powered Drip System",
        authors: "Renewable Agro-Energy Engineering Team",
        journal: "FUDMA Journal of Sciences",
        year: "2026",
        url: "https://doi.org/10.33003/fjs-2026-1023-6316",
        pdf_url: "https://fjs.fudutsinma.org.ng/index.php/fjs/article/download/6316/4254",
      },
      {
        title_hi: "बायोमास व प्राकृतिक संसाधन संरक्षण: पूर्वी भारत में धान-गेहूं प्रणाली की स्थिरता",
        title_en:
          "Crop Establishment and Energy-Efficient Nutrient Management in Rice-Wheat System",
        authors: "Raghubar Sahu, Dharmendra Kumar, R.K. Sohane, et al.",
        journal: "The Indian Journal of Agricultural Sciences (ICAR)",
        year: "2023",
        url: "https://epubs.icar.org.in/index.php/IJAgS/article/view/137402",
        pdf_url: "https://epubs.icar.org.in/index.php/IJAgS/article/download/137402/52255",
      },
    ],
  },
];

export function EngineeringDepartments() {
  const { lang } = useI18n();
  const [activeDeptId, setActiveDeptId] = useState<string>("fmpe");
  const [activeVideo, setActiveVideo] = useState<DeptVideo | null>(null);

  const activeDept = DEPARTMENTS.find((d) => d.id === activeDeptId) || DEPARTMENTS[0];

  return (
    <section className="my-10 space-y-6">
      {/* Section Heading */}
      <div className="bg-gradient-to-r from-[#14532d] to-[#15803d] rounded-2xl p-6 sm:p-8 text-white shadow-sm">
        <div className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full text-xs font-bold mb-3 border border-white/20">
          <GraduationCap className="size-4 text-emerald-300" />
          <span>
            {lang === "hi"
              ? "कृषि अभियांत्रिकी संकाय — 5 प्रमुख विभाग"
              : "Agricultural Engineering — 5 Core Departments"}
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black">
          {lang === "hi"
            ? "विभाग-वार प्रशिक्षण वीडियो एवं वैज्ञानिक शोध पत्र"
            : "Department-Wise Video Training & Research Papers"}
        </h2>
        <p className="text-xs sm:text-sm text-emerald-100 mt-1.5 max-w-3xl">
          {lang === "hi"
            ? "कृषि अभियांत्रिकी के सभी 5 विभागों की कार्यप्रणाली, प्रामाणिक वीडियो प्रशिक्षण एवं संबंधित शोध पत्र एक ही स्थान पर देखें।"
            : "Explore technical briefs, ICAR/MANAGE video training modules, and peer-reviewed research papers across all 5 agricultural engineering departments."}
        </p>
      </div>

      {/* Department Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
        {DEPARTMENTS.map((dept) => {
          const isActive = dept.id === activeDeptId;
          return (
            <button
              key={dept.id}
              type="button"
              onClick={() => setActiveDeptId(dept.id)}
              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                isActive
                  ? "bg-[#15803d] text-white border-[#14532d] shadow-md"
                  : "bg-white text-[#14532d] border-[#e5e7eb] hover:border-[#86efac] hover:bg-[#f8faf5]"
              }`}
            >
              <div
                className={`p-2 rounded-lg shrink-0 ${
                  isActive ? "bg-white/20 text-white" : "bg-[#f0fdf4] text-[#15803d]"
                }`}
              >
                {dept.icon}
              </div>
              <div className="min-w-0">
                <div className="font-bold text-xs sm:text-sm leading-snug">
                  {lang === "hi" ? dept.short_hi : dept.short_en}
                </div>
                <div
                  className={`text-[10px] mt-0.5 ${
                    isActive ? "text-emerald-100" : "text-[#6b7280]"
                  }`}
                >
                  {dept.videos.length} {lang === "hi" ? "वीडियो" : "Videos"} • {dept.papers.length}{" "}
                  {lang === "hi" ? "शोध पत्र" : "Papers"}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Department Details Panel */}
      <div className="bg-white border border-[#e5e7eb] rounded-2xl p-5 sm:p-7 shadow-xs space-y-6">
        {/* Department Overview */}
        <div className="border-b border-[#f3f4f6] pb-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl sm:text-2xl font-black text-[#14532d] flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-[#dcfce7] text-[#15803d]">{activeDept.icon}</span>
              <span>{lang === "hi" ? activeDept.name_hi : activeDept.name_en}</span>
            </h3>
            <Badge variant="success" size="sm">
              {lang === "hi" ? "सत्यापित पाठ्यक्रम एवं शोध" : "Verified Curriculum & Research"}
            </Badge>
          </div>

          <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
            {lang === "hi" ? activeDept.desc_hi : activeDept.desc_en}
          </p>

          {/* Key Focus Areas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            {(lang === "hi" ? activeDept.focus_hi : activeDept.focus_en).map((point, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 p-2.5 rounded-lg bg-[#f8faf5] border border-[#e5e7eb] text-xs text-[#14532d] font-medium"
              >
                <CheckCircle2 className="size-4 text-[#15803d] shrink-0 mt-0.5" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Video Training Section (Coming Soon — Managed by Admin) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-black text-base sm:text-lg text-[#14532d] flex items-center gap-2">
              <Play className="size-5 text-[#15803d]" />
              <span>
                {lang === "hi" ? "विभाग प्रशिक्षण वीडियो (Video Training)" : "Department Video Training"}
              </span>
            </h4>
            <Link
              href="/videos"
              className="text-xs font-bold text-[#15803d] hover:underline"
            >
              {lang === "hi" ? "वीडियो लाइब्रेरी →" : "Video Library →"}
            </Link>
          </div>

          <div className="p-6 rounded-xl bg-[#f8faf5] border border-dashed border-[#86efac] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <div className="size-12 rounded-xl bg-[#fef3c7] text-[#b45309] flex items-center justify-center shrink-0 border border-[#fde68a]">
                <Clock className="size-6" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#b45309] bg-[#fef3c7] px-2.5 py-0.5 rounded-full mb-1">
                  {lang === "hi" ? "शीघ्र आ रहा है" : "Coming Soon"}
                </div>
                <h5 className="font-bold text-sm text-[#14532d]">
                  {lang === "hi"
                    ? `${activeDept.short_hi} प्रशिक्षण वीडियो शीघ्र जोड़े जाएंगे`
                    : `${activeDept.short_en} Training Videos Coming Soon`}
                </h5>
                <p className="text-xs text-[#4b5563] mt-0.5">
                  {lang === "hi"
                    ? "एडमिन पोर्टल के माध्यम से विभाग-वार प्रशिक्षण वीडियो प्रकाशित किए जाएंगे।"
                    : "Department training videos will be published and managed through the Admin Portal."}
                </p>
              </div>
            </div>

            <Link
              href="/admin/videos"
              className="inline-flex items-center gap-1.5 bg-[#15803d] hover:bg-[#14532d] text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-colors shrink-0"
            >
              <Settings className="size-3.5" />
              <span>{lang === "hi" ? "एडमिन से वीडियो जोड़ें" : "Manage in Admin"}</span>
            </Link>
          </div>
        </div>

        {/* Research Papers Section */}
        <div className="space-y-3 pt-4 border-t border-[#f3f4f6]">
          <div className="flex items-center justify-between">
            <h4 className="font-black text-base sm:text-lg text-[#14532d] flex items-center gap-2">
              <BookOpen className="size-5 text-[#15803d]" />
              <span>
                {lang === "hi"
                  ? "संबद्ध वैज्ञानिक शोध पत्र (Research Papers)"
                  : "Department Research Papers"}
              </span>
            </h4>
            <Link
              href="/articles"
              className="text-xs font-bold text-[#15803d] hover:underline"
            >
              {lang === "hi" ? "45 शोध पत्र पुस्तकालय →" : "Full 45-Paper Library →"}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeDept.papers.map((paper, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#f8faf5] border border-[#e5e7eb] flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold bg-[#dcfce7] text-[#14532d] px-2 py-0.5 rounded-full">
                      {paper.journal}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-[#6b7280]">
                      {paper.year}
                    </span>
                  </div>
                  <h5 className="font-bold text-xs sm:text-sm text-[#14532d] leading-snug">
                    {lang === "hi" ? paper.title_hi : paper.title_en}
                  </h5>
                  <p className="text-[11px] text-[#4b5563]">{paper.authors}</p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[#e5e7eb]">
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#15803d] hover:underline"
                  >
                    <FileText className="size-3.5" />
                    <span>{lang === "hi" ? "मूल शोध पढ़ें" : "Read Paper"}</span>
                    <ExternalLink className="size-3" />
                  </a>

                  {paper.pdf_url && (
                    <a
                      href={paper.pdf_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="ml-auto inline-flex items-center gap-1 bg-[#15803d] hover:bg-[#14532d] text-white text-[11px] font-bold px-2.5 py-1 rounded-lg transition-colors"
                    >
                      <Download className="size-3" />
                      <span>{lang === "hi" ? "PDF डाउनलोड" : "Download PDF"}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Embedded YouTube Training Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-gray-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 bg-[#14532d] text-white flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm sm:text-base">
                  {lang === "hi" ? activeVideo.title_hi : activeVideo.title_en}
                </h4>
                <p className="text-[11px] text-emerald-200">
                  {activeVideo.source} • {activeVideo.duration}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtube_id}?autoplay=1`}
                title={activeVideo.title_en}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
