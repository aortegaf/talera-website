import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Geist } from "next/font/google";
import { site, locations } from "@/lib/content";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Talera",
    template: "%s — Talera",
  },
  description:
    "Talera is the nearshore operating engine that runs your finance, marketing, data, engineering and support functions. U.S.-led strategy, LATAM-delivered execution, 30–50% lower cost than in-house hiring.",
  keywords: [
    "Operations-as-a-Service",
    "OaaS",
    "nearshore operations",
    "LATAM talent",
    "AI-ready operations",
    "nearshore staffing",
    "FP&A outsourcing",
    "data operations",
    "financial modeling",
    "Colombia talent",
    "Mexico talent",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "Talera — Operations-as-a-Service for the AI Era",
    description:
      "The nearshore operating engine that improves execution, reduces cost, and prepares your workflows for AI. U.S.-led, LATAM-delivered.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Talera — Operations-as-a-Service for the AI Era",
    description:
      "The nearshore operating engine that improves execution, reduces cost, and prepares your workflows for AI.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description:
    "Operations-as-a-Service. U.S.-led strategy, LATAM-delivered execution across finance, marketing, data & AI, engineering and support.",
  email: site.email,
  slogan: site.tagline,
  areaServed: "US",
  address: locations.map((city) => ({ "@type": "PostalAddress", addressLocality: city })),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${geistSans.variable}`}
    >
      <body>
        {/* Fallback: if JS never runs, motion elements must not stay hidden */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
