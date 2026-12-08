"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  Send,
  CheckCircle2,
  GraduationCap,
  ExternalLink,
  Code,
  Building,
  AlertCircle,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useI18n } from "@/lib/i18n";

export default function ContactPage() {
  const { lang } = useI18n();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/v1/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || "Submission failed");
      }
      setRefId(data.reference_id || "NK-CNT-OK");
    } catch (err: any) {
      setError(err?.message || "Could not send message.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <Breadcrumbs
        items={[{ label: lang === "hi" ? "संपर्क करें" : "Contact Us" }]}
      />

      <div className="my-6">
        <SectionHeader
          title={lang === "hi" ? "संपर्क एवं सहायता केंद्र (Contact Us)" : "Contact & Technical Support"}
          subtitle={
            lang === "hi"
              ? "नरेंद्र कृषि परियोजना दल, अकादमिक मेंटर एवं एनडीयूएटी तकनीकी सहायता केंद्र"
              : "Narendra Krishi Project Team, Academic Mentorship & NDUAT Support Desk (Toll-Free ATIC Helpline: 1800-180-4229)"
          }
        />
      </div>

      {/* Leadership & Development Team Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        {/* Project Lead */}
        <div className="bg-white border-2 border-[#15803d]/40 hover:border-[#15803d] rounded-2xl p-6 sm:p-7 shadow-md hover:shadow-lg transition-all flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#dcfce7]/40 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-5">
              <Badge variant="success" size="md">
                {lang === "hi" ? "परियोजना प्रमुख एवं अकादमिक मेंटर" : "Project Lead & Academic Mentor"}
              </Badge>
              <div className="size-9 rounded-full bg-[#dcfce7] flex items-center justify-center text-[#15803d]">
                <GraduationCap className="size-5" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-5">
              <div className="relative shrink-0">
                <div className="size-28 sm:size-32 rounded-2xl overflow-hidden border-3 border-[#15803d] shadow-md p-1 bg-gradient-to-br from-[#15803d] via-[#86efac] to-[#eab308]">
                  <img
                    src="/contactus/neeraj.png"
                    alt="Dr. Neeraj Kumar Singh"
                    className="w-full h-full object-cover rounded-xl bg-white"
                  />
                </div>
                <span className="absolute -bottom-2 -right-1 bg-[#15803d] text-white text-[10px] font-bold px-2 py-0.5 rounded-full border border-white shadow-xs">
                  Mentor
                </span>
              </div>

              <div className="text-center sm:text-left flex-1">
                <h3 className="text-xl sm:text-2xl font-black text-[#14532d] mb-1">
                  Dr. Neeraj Kumar Singh
                </h3>
                <p className="text-sm font-bold text-[#15803d]">
                  {lang === "hi" ? "सहायक प्राध्यापक (Assistant Professor)" : "Assistant Professor"}
                </p>
                <p className="text-xs text-[#4b5563] mt-0.5">
                  Specialization: <strong className="text-[#14532d]">Renewable Energy Engineering</strong>
                </p>
                <p className="text-xs text-[#059669] font-medium mt-1">
                  {lang === "hi"
                    ? "महामाया कृषि अभियांत्रिकी एवं प्रौद्योगिकी महाविद्यालय (MCAET), NDUAT"
                    : "Mahamaya College of Agricultural Engineering & Technology (MCAET), NDUAT"}
                </p>

                <p className="text-[11px] sm:text-xs text-[#4b5563] leading-relaxed mt-2.5 bg-[#f0fdf4] p-2.5 rounded-lg border border-[#86efac]/40">
                  {lang === "hi"
                    ? "अकादमिक मेंटर एवं परियोजना प्रमुख — नवीकरणीय ऊर्जा, स्मार्ट फार्मिंग एवं कृषि यंत्रीकरण अनुसंधान में मार्गदर्शन।"
                    : "Academic Mentor & Project Guide — guiding renewable energy integration, farm mechanization research, and extension outreach for farmers."}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm bg-[#f8faf5] p-4 rounded-xl border border-[#e5e7eb]">
              <div className="flex items-center gap-2.5 text-[#374151]">
                <Phone className="size-4 text-[#15803d] shrink-0" />
                <span className="font-semibold">{lang === "hi" ? "फ़ोन:" : "Phone:"} </span>
                <a href="tel:+918329321490" className="text-[#14532d] font-bold hover:underline">
                  +91 8329321490
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#374151]">
                <Mail className="size-4 text-[#0284c7] shrink-0" />
                <span className="font-semibold">{lang === "hi" ? "ईमेल:" : "Email:"} </span>
                <a href="mailto:linknrjanduat@gmail.com" className="text-[#0284c7] font-bold hover:underline break-all">
                  linknrjanduat@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2.5 text-[#4b5563] pt-1.5 border-t border-[#e5e7eb]">
                <Building className="size-4 text-[#6b7280] shrink-0 mt-0.5" />
                <span>
                  {lang === "hi"
                    ? "विभाग: नवीकरणीय ऊर्जा अभियांत्रिकी, MCAET (NDUAT, अयोध्या)"
                    : "Dept. of Renewable Energy Engineering, MCAET (NDUAT, Ayodhya)"}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#e5e7eb] flex flex-wrap items-center justify-between gap-3">
            <a
              href="https://www.linkedin.com/in/linknrj?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0077b5] hover:bg-[#005f93] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-lg shadow-xs transition-all cursor-pointer"
            >
              <span>{lang === "hi" ? "LinkedIn प्रोफाइल देखें" : "View LinkedIn Profile"}</span>
              <ExternalLink className="size-3.5" />
            </a>

            <a
              href="tel:+918329321490"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803d] hover:underline"
            >
              <Phone className="size-3.5" />
              <span>{lang === "hi" ? "कॉल करें" : "Call Now"}</span>
            </a>
          </div>
        </div>

        {/* Lead Developer */}
        <div className="bg-white border-2 border-[#eab308]/50 hover:border-[#eab308] rounded-2xl p-6 sm:p-7 shadow-md hover:shadow-lg transition-all flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#fef08a]/30 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-5">
              <Badge variant="accent" size="md">
                {lang === "hi" ? "मुख्य डेवलपर एवं सिस्टम आर्किटेक्ट" : "Lead Developer & System Architect"}
              </Badge>
              <div className="size-9 rounded-full bg-[#fef9c3] flex items-center justify-center text-[#ca8a04]">
                <Code className="size-5" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-5">
              <div className="relative shrink-0">
                <div className="size-28 sm:size-32 rounded-2xl overflow-hidden border-3 border-[#eab308] shadow-md p-1 bg-gradient-to-br from-[#eab308] via-[#fde047] to-[#15803d]">
                  <img
                    src="/contactus/Akhil.png"
                    alt="Akhil Yadav"
                    className="w-full h-full object-cover rounded-xl bg-white"
                  />
                </div>
                <span className="absolute -bottom-2 -right-1 bg-[#ca8a04] text-white text-[10px] font-bold px-2 py-0.5 rounded-full border border-white shadow-xs">
                  Lead Dev
                </span>
              </div>

              <div className="text-center sm:text-left flex-1">
                <h3 className="text-xl sm:text-2xl font-black text-[#14532d] mb-1">
                  Akhil Yadav
                </h3>
                <p className="text-sm font-bold text-[#15803d]">B.Tech Final Year Student</p>
                <p className="text-xs text-[#4b5563] mt-0.5">
                  Specialization: <strong className="text-[#14532d]">Computer Science & Engineering</strong>
                </p>
                <p className="text-xs text-[#ca8a04] font-semibold mt-1">
                  {lang === "hi"
                    ? "महामाया कृषि अभियांत्रिकी एवं प्रौद्योगिकी महाविद्यालय (MCAET), NDUAT"
                    : "Mahamaya College of Agricultural Engineering & Technology (MCAET), NDUAT"}
                </p>

                <p className="text-[11px] sm:text-xs text-[#4b5563] leading-relaxed mt-2.5 bg-[#fefce8] p-2.5 rounded-lg border border-[#fef08a]">
                  {lang === "hi"
                    ? "फुल-स्टैक वेब आर्किटेक्चर, फास्टएपीआई व मोंगोडीबी बैकएंड तथा किसान-केंद्रित द्विभाषी यूजर इंटरफेस का विकास।"
                    : "Full-stack system design, FastAPI & MongoDB engineering, SMTP email verification workflows, and farmer-first bilingual UX."}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm bg-[#f8faf5] p-4 rounded-xl border border-[#e5e7eb]">
              <div className="flex items-center gap-2.5 text-[#374151]">
                <Phone className="size-4 text-[#15803d] shrink-0" />
                <span className="font-semibold">{lang === "hi" ? "फ़ोन:" : "Phone:"} </span>
                <a href="tel:9794945167" className="text-[#14532d] font-bold hover:underline">
                  +91 97949 45167
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#374151]">
                <Mail className="size-4 text-[#0284c7] shrink-0" />
                <span className="font-semibold">{lang === "hi" ? "ईमेल:" : "Email:"} </span>
                <a href="mailto:akhil78026@gmail.com" className="text-[#0284c7] font-bold hover:underline break-all">
                  akhil78026@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2.5 text-[#4b5563] pt-1.5 border-t border-[#e5e7eb]">
                <Building className="size-4 text-[#6b7280] shrink-0 mt-0.5" />
                <span>
                  {lang === "hi"
                    ? "विभाग: कंप्यूटर साइंस एंड इंजीनियरिंग, MCAET (NDUAT, अयोध्या)"
                    : "Dept. of Computer Science & Engineering, MCAET (NDUAT, Ayodhya)"}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#e5e7eb] flex flex-wrap items-center justify-between gap-3">
            <a
              href="https://www.linkedin.com/in/akhil-yadav-4ba586266?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0077b5] hover:bg-[#005f93] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-lg shadow-xs transition-all cursor-pointer"
            >
              <span>{lang === "hi" ? "LinkedIn प्रोफाइल देखें" : "View LinkedIn Profile"}</span>
              <ExternalLink className="size-3.5" />
            </a>

            <a
              href="tel:9794945167"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803d] hover:underline"
            >
              <Phone className="size-3.5" />
              <span>{lang === "hi" ? "कॉल करें" : "Call Now"}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Institutional Details */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e5e7eb] shadow-xs mb-8">
        <h3 className="text-lg font-black text-[#14532d] mb-4 flex items-center gap-2">
          <GraduationCap className="size-6 text-[#15803d]" />
          <span>
            {lang === "hi"
              ? "संबद्ध शैक्षणिक संस्थान एवं आधिकारिक पोर्टल"
              : "Affiliated Academic Institutions"}
          </span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-[#f8faf5] rounded-xl border border-[#e5e7eb]">
            <h4 className="font-bold text-[#14532d] text-base mb-1">
              {lang === "hi"
                ? "आचार्य नरेंद्र देव कृषि एवं प्रौद्योगिकी विश्वविद्यालय (ANDUAT)"
                : "Acharya Narendra Deva University of Agriculture & Technology (ANDUAT)"}
            </h4>
            <p className="text-xs text-[#4b5563] leading-relaxed mb-3">
              {lang === "hi"
                ? "कुमारगंज, अयोध्या - 224229 (NAAC A++)। ATIC कृषक हेल्पलाइन टोल-फ्री: 1800-180-4229।"
                : "Kumarganj, Ayodhya - 224229, Uttar Pradesh (NAAC A++). Directorate of Extension ATIC Farmer Helpline: 1800-180-4229."}
            </p>
            <a
              href="https://www.nduat.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803d] hover:underline"
            >
              <span>https://www.nduat.org/</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>

          <div className="p-4 bg-[#f8faf5] rounded-xl border border-[#e5e7eb]">
            <h4 className="font-bold text-[#14532d] text-base mb-1">
              {lang === "hi"
                ? "महामाया कृषि अभियांत्रिकी एवं प्रौद्योगिकी महाविद्यालय (MCAET)"
                : "Mahamaya College of Agricultural Engineering & Technology (MCAET)"}
            </h4>
            <p className="text-xs text-[#4b5563] leading-relaxed mb-3">
              {lang === "hi"
                ? "अकबरपुर, अम्बेडकर नगर, उत्तर प्रदेश — कृषि यंत्रीकरण, नवीकरणीय ऊर्जा एवं कंप्यूटर अनुप्रयोग संकाय।"
                : "Akbarpur, Ambedkar Nagar, UP — Constituent engineering faculty of NDUAT specializing in Farm Machinery, Renewable Energy & CSE."}
            </p>
            <a
              href="https://mcaet.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803d] hover:underline"
            >
              <span>https://mcaet.vercel.app/</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Live Inquiry Form wired to /api/v1/contact */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#e5e7eb] shadow-xs">
        <h3 className="font-bold text-[#14532d] text-lg mb-2">
          {lang === "hi" ? "सीधा संपर्क अथवा सुझाव प्रेषित करें" : "Send Direct Inquiry or Feedback"}
        </h3>
        <p className="text-xs text-[#6b7280] mb-6">
          {lang === "hi"
            ? "पोर्टल अथवा कृषि तकनीकी सुधार संबंधी सुझाव के लिए नीचे दिया गया फॉर्म भरें (सीधे परियोजना ईमेल पर प्रेषित होता है):"
            : "Submit feedback or technical inquiries below; messages are logged and emailed to upkisansewa@gmail.com."}
        </p>

        {refId ? (
          <div className="text-center py-8 space-y-2">
            <CheckCircle2 className="size-12 text-[#15803d] mx-auto" />
            <h4 className="font-bold text-[#14532d] text-lg">
              {lang === "hi" ? "आपका संदेश सफलतापूर्वक प्राप्त हुआ!" : "Inquiry Received Successfully!"}
            </h4>
            <p className="text-xs text-[#4b5563]">
              {lang === "hi" ? `संदर्भ संख्या: ${refId}` : `Reference ID: ${refId}`}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-lg text-xs flex items-center gap-2">
                <AlertCircle className="size-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#14532d] mb-1">
                  {lang === "hi" ? "आपका नाम *" : "Your Name *"}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === "hi" ? "अपना पूरा नाम लिखें" : "Full Name"}
                  className="w-full px-3 py-2 border border-[#d1d5db] rounded-lg text-sm outline-none focus:border-[#15803d]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#14532d] mb-1">
                  {lang === "hi" ? "मोबाइल नंबर *" : "Mobile Number *"}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={lang === "hi" ? "10-अंकीय मोबाइल नंबर" : "10-digit mobile number"}
                  className="w-full px-3 py-2 border border-[#d1d5db] rounded-lg text-sm outline-none focus:border-[#15803d]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#14532d] mb-1">
                {lang === "hi" ? "संदेश विषय *" : "Subject *"}
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={lang === "hi" ? "उदा. फसल परामर्श / तकनीकी सुझाव" : "e.g. Crop advisory or portal feedback"}
                className="w-full px-3 py-2 border border-[#d1d5db] rounded-lg text-sm outline-none focus:border-[#15803d]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#14532d] mb-1">
                {lang === "hi" ? "संदेश का विवरण *" : "Message *"}
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={lang === "hi" ? "अपना संदेश यहाँ लिखें..." : "Write your message here..."}
                className="w-full px-3 py-2 border border-[#d1d5db] rounded-lg text-sm outline-none focus:border-[#15803d]"
              />
            </div>

            <Button type="submit" variant="primary" size="md" disabled={submitting}>
              <Send className="size-4" />
              <span>
                {submitting
                  ? lang === "hi" ? "भेजा जा रहा है..." : "Sending..."
                  : lang === "hi" ? "संदेश भेजें" : "Send Message"}
              </span>
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
