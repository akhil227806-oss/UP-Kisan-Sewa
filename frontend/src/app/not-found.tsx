"use client";

import Link from "next/link";
import { Construction, Home, Sprout } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n";

export default function NotFound() {
  const { lang } = useI18n();

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <div className="size-20 bg-[#fef3c7] text-[#b45309] rounded-full flex items-center justify-center mx-auto mb-6 shadow-xs border border-[#fde68a]">
        <Construction className="size-10" />
      </div>

      <h1 className="text-3xl sm:text-4xl font-black text-[#14532d] mb-3">
        {lang === "hi" ? "पृष्ठ निर्माणाधीन है / उपलब्ध नहीं" : "Page Under Development"}
      </h1>

      <p className="text-base sm:text-lg text-[#4b5563] max-w-lg mx-auto mb-8 leading-relaxed">
        {lang === "hi"
          ? "यह अनुभाग अभी निर्माणाधीन है अथवा इसका पता बदल गया है। कृपया आगामी सुविधाओं की स्थिति देखें या सक्रिय कृषि सेवाओं का उपयोग करें।"
          : "This section is currently under development or has not been published yet. View upcoming modules or explore active services below."}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link href="/under-development">
          <Button variant="primary" size="md">
            <Construction className="size-4" />
            <span>{lang === "hi" ? "निर्माणाधीन स्थिति देखें" : "View Development Status"}</span>
          </Button>
        </Link>
        <Link href="/">
          <Button variant="outline" size="md">
            <Home className="size-4" />
            <span>{lang === "hi" ? "मुख्य पृष्ठ पर जाएँ" : "Back to Home"}</span>
          </Button>
        </Link>
        <Link href="/crops">
          <Button variant="accent" size="md">
            <Sprout className="size-4" />
            <span>{lang === "hi" ? "फसल जानकारी देखें" : "View Crops"}</span>
          </Button>
        </Link>
      </div>

      <div className="mt-12 p-6 bg-white border border-[#e5e7eb] rounded-xl text-left max-w-md mx-auto">
        <h3 className="font-bold text-[#14532d] text-sm mb-2">
          {lang === "hi" ? "लोकप्रिय अनुभाग:" : "Popular Sections:"}
        </h3>
        <ul className="text-xs sm:text-sm space-y-1.5 text-[#15803d]">
          <li>
            <Link href="/crops" className="hover:underline flex items-center gap-1.5">
              <span>• {lang === "hi" ? "फसल जानकारी एवं वैज्ञानिक पैकेज" : "Crop Information & Packages"}</span>
            </Link>
          </li>
          <li>
            <Link href="/schemes" className="hover:underline flex items-center gap-1.5">
              <span>• {lang === "hi" ? "कृषि सरकारी योजनाएँ व अनुदान" : "Government Schemes"}</span>
            </Link>
          </li>
          <li>
            <Link href="/ask-expert" className="hover:underline flex items-center gap-1.5">
              <span>• {lang === "hi" ? "कृषि विशेषज्ञ से सलाह लें" : "Ask an Agriculture Expert"}</span>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
