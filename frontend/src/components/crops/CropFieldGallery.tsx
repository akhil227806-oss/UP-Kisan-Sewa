"use client";

import React, { useState, useMemo } from "react";
import { Images, Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import cropGalleryData from "@/data/crop_gallery.json";

type CropFolder = "wheat" | "rice" | "maize" | "sugarcane" | "specialty";

const CROP_LABELS: Record<CropFolder, { hi: string; en: string }> = {
  wheat: { hi: "गेहूँ", en: "Wheat" },
  rice: { hi: "धान", en: "Rice" },
  maize: { hi: "मक्का", en: "Maize" },
  sugarcane: { hi: "गन्ना", en: "Sugarcane" },
  specialty: { hi: "दलहन, तिलहन व श्री अन्न", en: "Pulses, Kalanamak & Millets" },
};

interface CropFieldGalleryProps {
  /** Optional: lock gallery to a single crop folder (used on /crops/[slug]) */
  fixedCrop?: CropFolder;
  initialLimit?: number;
}

export function CropFieldGallery({ fixedCrop, initialLimit = 12 }: CropFieldGalleryProps) {
  const { lang } = useI18n();
  const [selectedCrop, setSelectedCrop] = useState<"all" | CropFolder>(fixedCrop || "all");
  const [visibleCount, setVisibleCount] = useState(initialLimit);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const allItems = useMemo(() => {
    const folders: CropFolder[] = fixedCrop
      ? [fixedCrop]
      : ["wheat", "rice", "maize", "sugarcane", "specialty"];

    const list: { src: string; crop: CropFolder; index: number }[] = [];
    folders.forEach((folder) => {
      const files = (cropGalleryData as Record<CropFolder, string[]>)[folder] || [];
      files.forEach((src, i) => {
        list.push({ src, crop: folder, index: i + 1 });
      });
    });
    return list;
  }, [fixedCrop]);

  const filteredItems = useMemo(() => {
    if (selectedCrop === "all") return allItems;
    return allItems.filter((item) => item.crop === selectedCrop);
  }, [allItems, selectedCrop]);

  const displayedItems = useMemo(() => {
    return filteredItems.slice(0, visibleCount);
  }, [filteredItems, visibleCount]);

  const handleCropChange = (crop: "all" | CropFolder) => {
    setSelectedCrop(crop);
    setVisibleCount(initialLimit);
    setLightboxIdx(null);
  };

  const activeLightboxItem =
    lightboxIdx !== null && filteredItems[lightboxIdx] ? filteredItems[lightboxIdx] : null;

  return (
    <section className="bg-white border border-[#e5e7eb] rounded-2xl p-5 sm:p-8 shadow-xs space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#f3f4f6] pb-4">
        <div>
          <Badge variant="success" size="sm" className="mb-1.5">
            <Images className="size-3.5 mr-1" />
            <span>
              {lang === "hi"
                ? `${allItems.length} क्षेत्रीय फसल चित्र`
                : `${allItems.length} Verified Field Images`}
            </span>
          </Badge>
          <h2 className="text-xl sm:text-2xl font-black text-[#14532d]">
            {fixedCrop
              ? lang === "hi"
                ? `${CROP_LABELS[fixedCrop].hi} — फसल क्षेत्र चित्र दीर्घा`
                : `${CROP_LABELS[fixedCrop].en} — Field Image Gallery`
              : lang === "hi"
              ? "फसल क्षेत्र एवं अवस्था चित्र दीर्घा"
              : "Crop Field & Growth Stage Gallery"}
          </h2>
          <p className="text-xs sm:text-sm text-[#4b5563] mt-1">
            {lang === "hi"
              ? "विभिन्न फसलों की वास्तविक खेत अवस्थाओं, पत्तियों एवं दानों के उच्च-गुणवत्ता चित्र (बड़ा देखने के लिए क्लिक करें)"
              : "Real field photographs across growth stages for visual crop identification (click any photo to enlarge)"}
          </p>
        </div>
      </div>

      {/* Filter Tabs (hidden if fixedCrop is provided) */}
      {!fixedCrop && (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleCropChange("all")}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              selectedCrop === "all"
                ? "bg-[#15803d] text-white shadow-xs"
                : "bg-[#f8faf5] text-[#374151] border border-[#d1d5db] hover:bg-[#dcfce7]"
            }`}
          >
            {lang === "hi" ? `सभी फसलें (${allItems.length})` : `All Crops (${allItems.length})`}
          </button>
          {(Object.keys(CROP_LABELS) as CropFolder[]).map((folder) => {
            const count = (cropGalleryData as Record<CropFolder, string[]>)[folder]?.length || 0;
            const isActive = selectedCrop === folder;
            return (
              <button
                key={folder}
                type="button"
                onClick={() => handleCropChange(folder)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#15803d] text-white shadow-xs"
                    : "bg-[#f8faf5] text-[#374151] border border-[#d1d5db] hover:bg-[#dcfce7]"
                }`}
              >
                {lang === "hi"
                  ? `${CROP_LABELS[folder].hi} (${count})`
                  : `${CROP_LABELS[folder].en} (${count})`}
              </button>
            );
          })}
        </div>
      )}

      {/* Image Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
        {displayedItems.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 border border-[#e5e7eb] hover:border-[#15803d] transition-all cursor-pointer text-left"
          >
            <img
              src={item.src}
              alt={`${CROP_LABELS[item.crop].en} field sample ${item.index}`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="bg-black/65 text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                <Maximize2 className="size-3" />
                <span>{lang === "hi" ? "देखें" : "Zoom"}</span>
              </span>
            </div>
            <span className="absolute bottom-2 left-2 bg-black/65 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded">
              {lang === "hi" ? CROP_LABELS[item.crop].hi : CROP_LABELS[item.crop].en} #{item.index}
            </span>
          </button>
        ))}
      </div>

      {/* Load More Button */}
      {visibleCount < filteredItems.length && (
        <div className="text-center pt-2">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => setVisibleCount((prev) => prev + 16)}
          >
            <span>
              {lang === "hi"
                ? `और चित्र देखें (${filteredItems.length - visibleCount} शेष)`
                : `Load More Photos (${filteredItems.length - visibleCount} remaining)`}
            </span>
          </Button>
        </div>
      )}

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-gray-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-black flex items-center justify-center max-h-[70vh]">
              <img
                src={activeLightboxItem.src}
                alt={`${CROP_LABELS[activeLightboxItem.crop].en} #${activeLightboxItem.index}`}
                className="max-h-[70vh] w-auto object-contain mx-auto"
              />

              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="absolute top-3 right-3 bg-black/60 hover:bg-black text-white p-1.5 rounded-full cursor-pointer"
              >
                <X className="size-5" />
              </button>

              {lightboxIdx > 0 && (
                <button
                  type="button"
                  onClick={() => setLightboxIdx(lightboxIdx - 1)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black text-white p-2 rounded-full cursor-pointer"
                >
                  <ChevronLeft className="size-5" />
                </button>
              )}

              {lightboxIdx < filteredItems.length - 1 && (
                <button
                  type="button"
                  onClick={() => setLightboxIdx(lightboxIdx + 1)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black text-white p-2 rounded-full cursor-pointer"
                >
                  <ChevronRight className="size-5" />
                </button>
              )}
            </div>

            <div className="p-4 flex items-center justify-between bg-white text-xs sm:text-sm">
              <div>
                <span className="font-black text-[#14532d]">
                  {lang === "hi"
                    ? `${CROP_LABELS[activeLightboxItem.crop].hi} — क्षेत्र नमूना #${activeLightboxItem.index}`
                    : `${CROP_LABELS[activeLightboxItem.crop].en} — Field Sample #${activeLightboxItem.index}`}
                </span>
                <p className="text-[11px] text-[#6b7280] font-mono mt-0.5">
                  {activeLightboxItem.src}
                </p>
              </div>
              <span className="text-xs font-bold text-[#15803d] bg-[#dcfce7] px-2.5 py-1 rounded-full">
                {lightboxIdx + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
