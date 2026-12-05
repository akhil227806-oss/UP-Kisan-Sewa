"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Play,
  Search,
  Clock,
  Eye,
  X,
  ExternalLink,
  ShieldCheck,
  Video,
  Construction,
  Settings,
  BookOpen,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n";

interface VideoItem {
  id: string;
  youtube_id: string;
  title: string;
  title_hi?: string;
  channel: string;
  category: string;
  category_en?: string;
  duration: string;
  description: string;
  description_en?: string;
  views?: string;
  source: string;
  status?: string;
}

export default function VideosPage() {
  const { lang } = useI18n();
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("/api/v1/videos?limit=100")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setVideos(data.filter((v: VideoItem) => v.status !== "draft"));
        } else {
          // Check if admin added videos locally
          const local = localStorage.getItem("admin_videos");
          if (local) {
            try {
              const parsed = JSON.parse(local);
              if (Array.isArray(parsed)) {
                setVideos(parsed.filter((v: VideoItem) => v.status !== "draft"));
              }
            } catch {
              // ignore
            }
          }
        }
      })
      .catch(() => {
        const local = localStorage.getItem("admin_videos");
        if (local) {
          try {
            const parsed = JSON.parse(local);
            if (Array.isArray(parsed)) {
              setVideos(parsed.filter((v: VideoItem) => v.status !== "draft"));
            }
          } catch {
            // ignore
          }
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    return [
      { id: "all", label_hi: `सभी वीडियो (${videos.length})`, label_en: `All Videos (${videos.length})` },
      { id: "कृषि यंत्रीकरण", label_hi: "कृषि यंत्रीकरण", label_en: "Farm Machinery" },
      { id: "फसल उत्पादन", label_hi: "फसल उत्पादन", label_en: "Crop Production" },
      { id: "कीट व रोग नियंत्रण", label_hi: "कीट व रोग नियंत्रण", label_en: "Pest Management" },
      { id: "मृदा स्वास्थ्य व व्याख्यान", label_hi: "मृदा स्वास्थ्य व व्याख्यान", label_en: "Soil Health & Lectures" },
    ];
  }, [videos.length]);

  const filtered = useMemo(() => {
    return videos.filter((v) => {
      const matchCat =
        category === "all" ||
        v.category === category ||
        (v.category_en && v.category_en.toLowerCase().includes(category.toLowerCase()));
      const matchSearch =
        search === "" ||
        v.title.toLowerCase().includes(search.toLowerCase()) ||
        (v.title_hi && v.title_hi.toLowerCase().includes(search.toLowerCase())) ||
        v.description?.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [videos, category, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <Breadcrumbs
        items={[{ label: lang === "hi" ? "कृषि वीडियो लाइब्रेरी" : "Video Library" }]}
      />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <SectionHeader
            title={lang === "hi" ? "कृषि वैज्ञानिक एवं यंत्रीकरण वीडियो लाइब्रेरी" : "Official Agricultural Video Library"}
            subtitle={
              lang === "hi"
                ? "एडमिन पोर्टल द्वारा प्रबंधित एवं सत्यापित कृषि प्रशिक्षण वीडियो संग्रह"
                : "Admin-managed agricultural training video library for farmers and engineering students"
            }
          />
        </div>

        {/* Search Bar */}
        {videos.length > 0 && (
          <div className="relative w-full md:w-80">
            <Search className="size-4 text-[#9ca3af] absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === "hi" ? "वीडियो या विषय खोजें..." : "Search videos or topics..."}
              className="w-full pl-9 pr-3 py-2 border border-[#d1d5db] rounded-xl text-xs sm:text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#15803d]"
            />
          </div>
        )}
      </div>

      {/* Official Libraries Institutional Banner */}
      <div className="bg-[#f0fdf4] border border-[#86efac] rounded-2xl p-4 sm:p-5 shadow-xs">
        <div className="flex items-center gap-2 mb-2.5">
          <ShieldCheck className="size-5 text-[#15803d]" />
          <span className="text-xs font-black text-[#14532d] uppercase tracking-wider">
            {lang === "hi" ? "अधिकृत सरकारी एवं विश्वविद्यालय वीडियो स्रोत (Official Repositories)" : "Official Verified Repositories"}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <a
            href="https://www.manage.gov.in/misc/e-Catalogue.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-2.5 rounded-xl border border-[#bbf7d0] hover:border-[#15803d] transition-all flex items-center justify-between group shadow-xs"
          >
            <div>
              <span className="font-bold text-[#14532d] block">MANAGE Video Catalogue</span>
              <span className="text-[10px] text-[#6b7280]">manage.gov.in</span>
            </div>
            <ExternalLink className="size-3.5 text-[#15803d] group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="https://agritech.tnau.ac.in/technologivideostnau.html"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-2.5 rounded-xl border border-[#bbf7d0] hover:border-[#15803d] transition-all flex items-center justify-between group shadow-xs"
          >
            <div>
              <span className="font-bold text-[#14532d] block">TNAU Agritech Videos</span>
              <span className="text-[10px] text-[#6b7280]">agritech.tnau.ac.in</span>
            </div>
            <ExternalLink className="size-3.5 text-[#15803d] group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="https://atarikanpur.org.in/video-gallery.php"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-2.5 rounded-xl border border-[#bbf7d0] hover:border-[#15803d] transition-all flex items-center justify-between group shadow-xs"
          >
            <div>
              <span className="font-bold text-[#14532d] block">ICAR-ATARI Kanpur</span>
              <span className="text-[10px] text-[#6b7280]">atarikanpur.org.in</span>
            </div>
            <ExternalLink className="size-3.5 text-[#15803d] group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="https://bharatskill.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-2.5 rounded-xl border border-[#bbf7d0] hover:border-[#15803d] transition-all flex items-center justify-between group shadow-xs"
          >
            <div>
              <span className="font-bold text-[#14532d] block">Bharat Skills Agri</span>
              <span className="text-[10px] text-[#6b7280]">bharatskill.gov.in</span>
            </div>
            <ExternalLink className="size-3.5 text-[#15803d] group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>

      {/* Coming Soon State when no videos are published by Admin */}
      {!loading && videos.length === 0 ? (
        <div className="bg-white border border-[#e5e7eb] rounded-2xl p-8 sm:p-12 text-center shadow-xs space-y-5">
          <div className="size-20 bg-[#fef3c7] text-[#b45309] rounded-2xl flex items-center justify-center mx-auto border border-[#fde68a] shadow-xs">
            <Video className="size-10" />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <Badge variant="warning" size="md">
              <Clock className="size-3.5 mr-1" />
              <span>{lang === "hi" ? "शीघ्र आ रहा है" : "Coming Soon"}</span>
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-black text-[#14532d]">
              {lang === "hi"
                ? "प्रशिक्षण वीडियो लाइब्रेरी — शीघ्र आ रहा है"
                : "Agricultural Video Tutorials — Coming Soon"}
            </h2>
            <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
              {lang === "hi"
                ? "किसानों एवं छात्रों के लिए सत्यापित कृषि प्रशिक्षण वीडियो शीघ्र ही यहाँ प्रकाशित किए जाएंगे। एडमिन पैनल से नए वीडियो सीधे जोड़े व प्रबंधित किए जा सकते हैं।"
                : "Curated agricultural engineering and farming video tutorials are coming soon. Portal administrators can upload and publish videos directly from the Admin Console."}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link href="/admin/videos">
              <Button variant="primary" size="md">
                <Settings className="size-4" />
                <span>{lang === "hi" ? "एडमिन पैनल से वीडियो जोड़ें" : "Add Videos via Admin Portal"}</span>
              </Button>
            </Link>
            <Link href="/knowledge">
              <Button variant="outline" size="md">
                <BookOpen className="size-4" />
                <span>{lang === "hi" ? "कृषि ज्ञान केंद्र देखें" : "Explore Knowledge Center"}</span>
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  category === c.id
                    ? "bg-[#14532d] text-white shadow-sm scale-102"
                    : "bg-white text-[#4b5563] border border-[#d1d5db] hover:border-[#15803d] hover:bg-[#f8faf5]"
                }`}
              >
                {lang === "hi" ? c.label_hi : c.label_en}
              </button>
            ))}
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((vid) => (
              <div
                key={vid.id}
                onClick={() => setSelectedVideo(vid)}
                className="bg-white border border-[#e5e7eb] rounded-2xl overflow-hidden hover:border-[#15803d] transition-all shadow-xs hover:shadow-lg cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="h-48 w-full bg-black relative overflow-hidden">
                    <img
                      src={`https://img.youtube.com/vi/${vid.youtube_id}/hqdefault.jpg`}
                      alt={vid.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = "none";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="size-13 rounded-full bg-red-600 group-hover:bg-[#15803d] text-white flex items-center justify-center group-hover:scale-110 transition-all shadow-xl">
                        <Play className="size-6 fill-current ml-1" />
                      </div>
                    </div>
                    <span className="absolute bottom-2.5 right-2.5 bg-black/80 text-white text-[11px] px-2 py-0.5 rounded-md flex items-center gap-1 font-semibold">
                      <Clock className="size-3" />
                      {vid.duration}
                    </span>
                    <span className="absolute top-2.5 left-2.5 bg-[#14532d]/90 backdrop-blur-xs text-[#86efac] text-[10px] px-2.5 py-0.5 rounded-full font-bold shadow-xs">
                      {lang === "hi" ? vid.category : vid.category_en || vid.category}
                    </span>
                  </div>

                  <div className="p-4 space-y-1.5">
                    <h3 className="font-extrabold text-sm sm:text-base text-[#14532d] group-hover:text-[#15803d] transition-colors line-clamp-2 leading-snug">
                      {lang === "hi" ? vid.title_hi || vid.title : vid.title}
                    </h3>
                    <p className="text-xs text-[#6b7280] font-medium flex items-center gap-1.5">
                      <span>{vid.channel}</span>
                      <span>•</span>
                      <span className="text-[#15803d] font-semibold">{vid.source}</span>
                    </p>
                    <p className="text-xs text-[#4b5563] line-clamp-2 leading-relaxed pt-1">
                      {lang === "hi" ? vid.description : vid.description_en || vid.description}
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-[#f8faf5] border-t border-[#e5e7eb] flex items-center justify-between text-xs">
                  <span className="text-[11px] text-[#6b7280] font-medium flex items-center gap-1">
                    <Eye className="size-3" />
                    {vid.views || "New"} {lang === "hi" ? "देखा गया" : "views"}
                  </span>
                  <span className="font-bold text-[#15803d] group-hover:underline flex items-center gap-1">
                    <span>{lang === "hi" ? "वीडियो चलाएं" : "Watch Video"}</span>
                    <span>→</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="p-12 bg-white rounded-2xl border border-[#e5e7eb] text-center text-xs text-[#6b7280]">
              {lang === "hi" ? "कोई वीडियो नहीं मिला" : "No videos found"}
            </div>
          )}
        </>
      )}

      {/* YouTube Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-white/20">
            <div className="p-4 bg-[#14532d] text-white flex items-center justify-between">
              <div>
                <span className="text-[11px] text-[#86efac] font-semibold block">
                  {selectedVideo.source} • {selectedVideo.channel}
                </span>
                <h3 className="font-bold text-sm sm:text-base line-clamp-1">
                  {lang === "hi" ? selectedVideo.title_hi || selectedVideo.title : selectedVideo.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedVideo(null)}
                className="size-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-lg font-bold transition-colors cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.youtube_id}?autoplay=1`}
                title={selectedVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-4 bg-[#f8faf5] border-t border-[#e5e7eb] text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#14532d] text-sm">
                  {lang === "hi" ? selectedVideo.category : selectedVideo.category_en || selectedVideo.category}
                </span>
                <span className="text-[#6b7280] font-semibold">{selectedVideo.duration}</span>
              </div>
              <p className="text-[#374151] leading-relaxed">
                {lang === "hi" ? selectedVideo.description : selectedVideo.description_en || selectedVideo.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
