"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Sprout,
  TrendingUp,
  CloudSun,
  FileText,
  ShieldAlert,
  Bug,
  Wrench,
  Layers,
  Calendar,
  GraduationCap,
  HelpCircle,
  Phone,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  BookOpen,
  Video,
  Award,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { useI18n } from "@/lib/i18n";

const HERO_IMAGES = [
  "/hero/hero1.png",
  "/hero/hero2.png",
  "/hero/hero3.png",
  "/hero/hero4.png",
  "/hero/hero5.png",
];

export default function HomePage() {
  const { lang } = useI18n();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
  };

  const services = [
    {
      href: "/crops",
      title_hi: "फसल जानकारी",
      title_en: "Crop Information",
      desc_hi: "खरीफ, रबी व जायद फसलों का प्रामाणिक वैज्ञानिक पैकेज व किस्में।",
      desc_en: "Agronomic packages, certified varieties, and sowing schedules.",
      icon: <Sprout className="size-5 text-[#15803d]" />,
      badge: lang === "hi" ? "सत्यापित" : "Verified",
      image: "/modules/crop-info.jpg",
    },
    {
      href: "/schemes",
      title_hi: "सरकारी योजनाएँ",
      title_en: "Government Schemes",
      desc_hi: "पीएम-किसान, फसल बीमा, कुसुम व राज्य कृषि अनुदान संदर्शिका।",
      desc_en: "Central & UP state farmer welfare schemes and official links.",
      icon: <FileText className="size-5 text-[#0284c7]" />,
      badge: lang === "hi" ? "सरकारी पोर्टल" : "Govt Portal",
      image: "/modules/gov-schemes.jpg",
    },
    {
      href: "/diseases",
      title_hi: "फसल रोग प्रबंधन",
      title_en: "Crop Diseases",
      desc_hi: "कवक, जीवाणु व विषाणु रोगों के लक्षण एवं वैज्ञानिक नियंत्रण।",
      desc_en: "Symptoms, causes, and expert-reviewed disease treatments.",
      icon: <ShieldAlert className="size-5 text-[#dc2626]" />,
      badge: lang === "hi" ? "वैज्ञानिक उपचार" : "Scientific",
      image: "/modules/crop-diseases.jpg",
    },
    {
      href: "/pests",
      title_hi: "कीट नियंत्रण (IPM)",
      title_en: "Pest Management",
      desc_hi: "जैविक व एकीकृत कीट प्रबंधन, फेरोमोन ट्रैप एवं मित्र कीट।",
      desc_en: "Integrated Pest Management, biological control, and safe practices.",
      icon: <Bug className="size-5 text-[#d97706]" />,
      badge: lang === "hi" ? "IPM तकनीक" : "IPM Method",
      image: "/modules/pest-management.jpg",
    },
    {
      href: "/crop-calendar",
      title_hi: "फसल कैलेंडर",
      title_en: "Crop Calendar",
      desc_hi: "माह-वार बुवाई, सिंचाई, खाद प्रबंधन एवं कृषि कार्य योजना।",
      desc_en: "Month-wise agronomic calendar and farming operations.",
      icon: <Calendar className="size-5 text-[#14532d]" />,
      badge: lang === "hi" ? "मासिक" : "Monthly",
      image: "/modules/crop-calendar.jpg",
    },
    {
      href: "/machinery",
      title_hi: "कृषि यंत्र व अनुदान",
      title_en: "Farm Machinery",
      desc_hi: "सुपर सीडर, रोटावेटर एवं कृषि यंत्रों पर 50% तक सरकारी सब्सिडी।",
      desc_en: "Modern farm tools, operational guides, and token subsidies.",
      icon: <Wrench className="size-5 text-[#6b7280]" />,
      badge: lang === "hi" ? "टोकन अनुदान" : "Subsidies",
      image: "/modules/farm-machinery.jpg",
    },
    {
      href: "/kvk",
      title_hi: "केवीके व विश्वविद्यालय",
      title_en: "KVK & Universities",
      desc_hi: "उ.प्र. के कृषि विज्ञान केंद्रों के संपर्क सूत्र, प्रशिक्षण एवं शोध।",
      desc_en: "Krishi Vigyan Kendra directory and university extension cells.",
      icon: <GraduationCap className="size-5 text-[#14532d]" />,
      badge: lang === "hi" ? "NDUAT केंद्र" : "NDUAT Centers",
      image: "/modules/kvk-universities.jpg",
    },
    {
      href: "/knowledge",
      title_hi: "कृषि ज्ञान केंद्र",
      title_en: "Knowledge Center",
      desc_hi: "प्राकृतिक खेती, बागवानी, डेयरी, पशुपालन व मशरूम उत्पादन।",
      desc_en: "Scientific guides on natural farming, dairy, and horticulture.",
      icon: <BookOpen className="size-5 text-[#15803d]" />,
      badge: lang === "hi" ? "मार्गदर्शिका" : "Guides",
      image: "/modules/knowledge-center.jpg",
    },
    {
      href: "/helpline",
      title_hi: "कृषि हेल्पलाइन",
      title_en: "Helplines",
      desc_hi: "किसान कॉल सेंटर (1800-180-1551) व आपातकालीन संपर्क नंबर।",
      desc_en: "Toll-free Kisan Call Centre and emergency department contacts.",
      icon: <Phone className="size-5 text-[#15803d]" />,
      badge: lang === "hi" ? "टोल-फ्री" : "Toll-Free",
      image: "/modules/helpline.jpg",
    },
  ];

  return (
    <div className="space-y-10 sm:space-y-12 overflow-x-hidden">
      {/* Hero Section with Rotating Responsive Background Carousel */}
      <section className="relative overflow-hidden border-b border-[#c9d5cc] pt-8 pb-10 sm:pt-12 sm:pb-14 px-4 sm:px-6 lg:px-10 min-h-[380px] sm:min-h-[460px] lg:min-h-[540px] xl:min-h-[580px] flex items-center">
        {/* Carousel Background Images with Responsive Cover & Crossfade */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {HERO_IMAGES.map((img, idx) => (
            <div
              key={idx}
              className="absolute inset-0 bg-cover bg-center sm:bg-right-top lg:bg-center transition-opacity duration-1000 ease-in-out"
              style={{
                backgroundImage: `url(${img})`,
                opacity: idx === currentSlide ? 1 : 0,
              }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/55 to-white/10 sm:from-white/80 sm:via-white/40 sm:to-transparent" />
        </div>

        {/* Carousel Prev/Next Buttons */}
        <button
          onClick={prevSlide}
          aria-label="Previous Slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 size-10 rounded-full bg-white/90 hover:bg-white text-[#14532d] shadow-lg border border-[#c9d5cc] hidden sm:flex items-center justify-center transition-transform hover:scale-110 cursor-pointer"
        >
          <ChevronLeft className="size-6" />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Next Slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 size-10 rounded-full bg-white/90 hover:bg-white text-[#14532d] shadow-lg border border-[#c9d5cc] hidden sm:flex items-center justify-center transition-transform hover:scale-110 cursor-pointer"
        >
          <ChevronRight className="size-6" />
        </button>

        {/* Content Container - Fluid across all screen sizes */}
        <div className="max-w-7xl mx-auto relative z-10 w-full py-2 sm:py-4">
          <div className="max-w-2xl lg:max-w-3xl space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 bg-white/95 border border-[#86efac] text-[#14532d] px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold shadow-sm backdrop-blur-xs">
              <CheckCircle2 className="size-3.5 sm:size-4 text-[#15803d] shrink-0" />
              <span>
                {lang === "hi"
                  ? "नरेंद्र कृषि • प्रमाणित डिजिटल कृषि मंच"
                  : "Narendra Krishi • Verified Digital Agriculture Platform"}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-[#14532d] tracking-tight leading-tight drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]">
              {lang === "hi" ? "किसान की प्रगति, प्रदेश की समृद्धि" : "Progress of Farmers, Prosperity of UP"}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#1f2937] leading-relaxed font-semibold max-w-2xl drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
              {lang === "hi"
                ? "सम्पूर्ण उत्तर प्रदेश के किसानों के लिए पूर्णतः विश्वसनीय डिजिटल कृषि सहायता मंच। प्रदेश के सभी 75 जनपदों हेतु फसल मार्गदर्शन, रोग प्रबंधन एवं सरकारी योजनाओं की प्रामाणिक जानकारी — वैज्ञानिक संस्तुतियों पर आधारित।"
                : "Complete Digital Agriculture Support Platform for Farmers Across Uttar Pradesh. Verified crop guidance, pest alerts, and government schemes covering all 75 districts."}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3 pt-2">
              <Link href="/crops" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-md justify-center">
                  <Sprout className="size-5" />
                  <span>{lang === "hi" ? "फसल जानकारी देखें" : "Explore Crops"}</span>
                </Button>
              </Link>

              <Link href="/ask-expert" className="w-full sm:w-auto">
                <Button variant="accent" size="lg" className="w-full sm:w-auto shadow-md text-[#14532d] justify-center">
                  <HelpCircle className="size-5" />
                  <span>{lang === "hi" ? "विशेषज्ञ से सलाह लें" : "Consult Expert"}</span>
                </Button>
              </Link>
            </div>

            {/* Quick Helpline Strip - NDUAT ATIC + KCC */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-[#1f2937]">
              <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-[#86efac] shadow-xs">
                <span className="font-bold text-[#14532d] flex items-center gap-1.5">
                  <Phone className="size-4 text-[#15803d]" />
                  {lang === "hi" ? "NDUAT ATIC हेल्पलाइन:" : "NDUAT ATIC Helpline:"}
                </span>
                <a
                  href="tel:18001804229"
                  className="font-extrabold text-[#15803d] hover:underline"
                >
                  {lang === "hi" ? "1800-180-4229 (टोल-फ्री)" : "1800-180-4229 (Toll-Free)"}
                </a>
              </div>
              <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-white/80 shadow-xs">
                <span className="font-bold text-[#14532d] flex items-center gap-1.5">
                  <Phone className="size-4 text-[#15803d]" />
                  {lang === "hi" ? "किसान कॉल सेंटर:" : "KCC:"}
                </span>
                <a
                  href="tel:18001801551"
                  className="font-extrabold text-[#15803d] hover:underline"
                >
                  1800-180-1551
                </a>
              </div>
            </div>
          </div>

          {/* Carousel Slide Indicators */}
          <div className="flex items-center justify-center sm:justify-start gap-2 mt-6">
            {HERO_IMAGES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all rounded-full cursor-pointer ${
                  idx === currentSlide
                    ? "w-8 h-2.5 bg-[#15803d]"
                    : "w-2.5 h-2.5 bg-white/90 hover:bg-white border border-[#c9d5cc]"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-10">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <Badge variant="success" size="md" className="mb-2">
            {lang === "hi" ? "डिजिटल किसान सेवाएँ" : "Digital Farmer Services"}
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-black text-[#14532d]">
            {lang === "hi" ? "उत्तर प्रदेश किसान सहायता पोर्टल सेवाएँ" : "Core Agricultural Modules"}
          </h2>
          <p className="text-sm text-[#4b5563] mt-2">
            {lang === "hi"
              ? "बुवाई से लेकर बाजार में फसल बेचने तक, हर कदम पर प्रामाणिक जानकारी व मार्गदर्शन"
              : "Comprehensive agricultural solutions from seed selection to market prices"}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {services.map((srv, idx) => (
            <Link
              key={idx}
              href={srv.href}
              className="bg-white rounded-2xl border border-[#e5e7eb] overflow-hidden shadow-xs hover:shadow-md hover:border-[#86efac] transition-all flex flex-col justify-between group no-underline"
            >
              <div>
                {/* Visual Cover Banner Image with Floating Badge & Icon */}
                <div className="relative h-36 w-full bg-gray-100 overflow-hidden">
                  <img
                    src={srv.image}
                    alt={lang === "hi" ? srv.title_hi : srv.title_en}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/crops/wheat.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                  {/* Floating Category/Status Badge */}
                  <div className="absolute top-2.5 right-2.5">
                    <span className="bg-white/95 backdrop-blur-xs text-[#14532d] text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/60 shadow-xs">
                      {srv.badge}
                    </span>
                  </div>

                  {/* Floating Icon Pill */}
                  <div className="absolute bottom-2.5 left-2.5 size-8 rounded-xl bg-white/95 backdrop-blur-xs shadow-sm border border-white flex items-center justify-center">
                    {srv.icon}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 sm:p-5">
                  <h3 className="font-black text-base text-[#14532d] group-hover:text-[#15803d] transition-colors mb-1.5">
                    {lang === "hi" ? srv.title_hi : srv.title_en}
                  </h3>

                  <p className="text-xs text-[#4b5563] leading-relaxed line-clamp-2">
                    {lang === "hi" ? srv.desc_hi : srv.desc_en}
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-5 py-3 bg-[#f8faf5] border-t border-[#f3f4f6] flex items-center justify-between text-xs font-bold text-[#15803d]">
                <span>{lang === "hi" ? "विस्तार से देखें" : "Explore"}</span>
                <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
