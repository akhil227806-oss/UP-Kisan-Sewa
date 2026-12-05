import type { Metadata, Viewport } from "next";
import { I18nProvider } from "@/lib/i18n";
import { AuthProvider } from "@/lib/auth";
import { SiteChrome } from "@/components/layout/SiteChrome";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#15803d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "Narendra Krishi | Digital Farmer Support Platform for UP",
    template: "%s | Narendra Krishi",
  },
  description:
    "Digital agriculture support platform for farmers of Uttar Pradesh — verified crop packages, government schemes, and expert consultation.",
  keywords: [
    "Narendra Krishi",
    "Kisan Seva UP",
    "UP Agriculture Support",
    "UP Agriculture Schemes",
    "Crop Advisory UP",
  ],
  authors: [{ name: "Narendra Krishi Project Team" }],
  openGraph: {
    title: "Narendra Krishi — Digital Agriculture Support Platform",
    description: "Farmer's Progress, State's Prosperity — Certified crop guidance, agro-weather advisories & government schemes",
    siteName: "Narendra Krishi",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-font-size="md">
      <body className="min-h-screen bg-[#f8faf5] text-[#1f2937] font-sans antialiased">
        <I18nProvider>
          <AuthProvider>
            <SiteChrome>{children}</SiteChrome>
          </AuthProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
