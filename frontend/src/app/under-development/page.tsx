"use client";

import React from "react";
import Link from "next/link";
import {
  Construction,
  Home,
  ArrowLeft,
  Sprout,
  Clock,
  CheckCircle2,
  BookOpen,
  CloudSun,
  FileText,
  HelpCircle,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useI18n } from "@/lib/i18n";

export default function UnderDevelopmentPage() {
  const { lang } = useI18n();

  const upcomingModules = [
    {
      title_hi: "किसान प्रशिक्षण कार्यक्रम पंजीकरण",
      title_en: "Farmer Training Program Registration",
      desc_hi: "केवीके एवं विश्वविद्यालय स्तर के आगामी प्रशिक्षण शिविरों के लिए ऑनलाइन पंजीकरण।",
      desc_en: "Online seat booking for upcoming KVK and university field training workshops.",
      progress: 75,
    },
    {
      title_hi: "एआई आधारित पत्ती रोग पहचान स्कैनर",
      title_en: "AI Leaf Disease Photo Scanner",
      desc_hi: "फसल की पत्ती की फोटो अपलोड कर त्वरित रोग पहचान एवं उपचार सुझाव।",
      desc_en: "Instant crop disease diagnosis and dosage guidance from uploaded leaf photos.",
      progress: 60,
    },
    {
      title_hi: "जिला-वार लाइव कृषि मौसम रडार",
      title_en: "District-Wise Live Agro-Weather Radar",
      desc_hi: "तहसील व ब्लॉक स्तर पर वर्षा एवं तापमान का वास्तविक समय मानचित्र।",
      desc_en: "Real-time block-level rainfall and temperature mapping for UP districts.",
      progress: 50,
    },
  ];

  const activeLinks = [
    { href: "/crops", label: lang === "hi" ? "फसल जानकारी" : "Crop Information", icon: <Sprout className="size-4" /> },
    { href: "/schemes", label: lang === "hi" ? "सरकारी योजनाएँ" : "Government Schemes", icon: <FileText className="size-4" /> },
    { href: "/articles", label: lang === "hi" ? "शोध पुस्तकालय" : "Research Library", icon: <BookOpen className="size-4" /> },
    { href: "/ask-expert", label: lang === "hi" ? "विशेषज्ञ से पूछें" : "Ask an Expert", icon: <HelpCircle className="size-4" /> },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumbs
        items={[{ label: lang === "hi" ? "निर्माणाधीन अनुभाग" : "Under Development" }]}
      />

      <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 sm:p-10 shadow-xs text-center my-6 space-y-6">
        <div className="size-20 bg-[#fef3c7] text-[#b45309] rounded-2xl flex items-center justify-center mx-auto border border-[#fde68a] shadow-xs">
          <Construction className="size-10" />
        </div>

        <div className="space-y-2 max-w-2xl mx-auto">
          <Badge variant="warning" size="md">
            <Clock className="size-3.5 mr-1" />
            <span>{lang === "hi" ? "विकास कार्य प्रगति पर है" : "Module Under Development"}</span>
          </Badge>

          <h1 className="text-2xl sm:text-4xl font-black text-[#14532d] pt-1">
            {lang === "hi"
              ? "यह पृष्ठ अभी निर्माणाधीन है"
              : "This Page is Currently Under Development"}
          </h1>

          <p className="text-sm sm:text-base text-[#4b5563] leading-relaxed">
            {lang === "hi"
              ? "हमारी तकनीकी टीम इस डिजिटल कृषि सेवा को आपके लिए तैयार कर रही है। शीघ्र ही यह सुविधा पूर्ण सत्यापित डेटा के साथ उपलब्ध होगी।"
              : "Our engineering and agronomy team is actively building this module. It will be launched soon with verified institutional data."}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/">
            <Button variant="primary" size="md">
              <Home className="size-4" />
              <span>{lang === "hi" ? "होम पेज पर जाएं" : "Back to Home"}</span>
            </Button>
          </Link>
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="size-4" />
            <span>{lang === "hi" ? "पिछले पेज पर लौटें" : "Go Back"}</span>
          </Button>
        </div>

        {/* Upcoming Modules Progress */}
        <div className="pt-8 border-t border-[#f3f4f6] text-left">
          <h2 className="text-base sm:text-lg font-black text-[#14532d] mb-4">
            {lang === "hi" ? "आगामी सुविधाएँ (प्रगति स्थिति)" : "Upcoming Features in Progress"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {upcomingModules.map((mod, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#f8faf5] border border-[#e5e7eb] space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#b45309] bg-[#fef3c7] px-2 py-0.5 rounded-full">
                    {mod.progress}% {lang === "hi" ? "पूर्ण" : "Ready"}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-[#14532d]">
                  {lang === "hi" ? mod.title_hi : mod.title_en}
                </h3>
                <p className="text-xs text-[#4b5563] leading-relaxed">
                  {lang === "hi" ? mod.desc_hi : mod.desc_en}
                </p>
                <div className="w-full h-1.5 bg-[#e5e7eb] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#15803d] rounded-full"
                    style={{ width: `${mod.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Modules Available Now */}
        <div className="pt-6 border-t border-[#f3f4f6] text-left">
          <h3 className="text-sm font-bold text-[#14532d] mb-3 flex items-center gap-1.5">
            <CheckCircle2 className="size-4 text-[#15803d]" />
            <span>{lang === "hi" ? "उपलब्ध सक्रिय सेवाएँ:" : "Available Active Services:"}</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {activeLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#f0fdf4] hover:bg-[#dcfce7] border border-[#bbf7d0] text-[#14532d] text-xs font-bold transition-colors"
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
