import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CONTACT, PROFILE, SOCIAL_LINKS, STACK } from "@/constants/profile";

const SITE_URL = "https://novacode.jdmcx.com";

const SITE_TITLE =
  "NOVACODE | Juan Diego Mahecha Camargo — Desarrollo Web Full Stack en Bogotá";

const SITE_DESCRIPTION =
  "Experiencia 3D interactiva de Juan Diego Mahecha Camargo: desarrollador web full stack en Bogotá. Next.js, React, TypeScript, Node.js y WordPress a medida. Aplicaciones web y SaaS en producción con enfoque en WPO y SEO técnico.";

/* ============================================================
 *  METADATOS SEO / OpenGraph — novacode.jdmcx.com
 * ============================================================ */

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | NOVACODE 3D Experience",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "desarrollo web Bogotá",
    "desarrollador full stack Bogotá",
    "Juan Diego Mahecha Camargo",
    "Novacode",
    "Next.js Colombia",
    "React",
    "TypeScript",
    "Node.js",
    "WordPress a medida",
    "WPO",
    "SEO técnico",
    "experiencia 3D web",
    "Three.js",
    "Supabase",
    "PostgreSQL",
  ],
  authors: [
    {
      name: PROFILE.name,
      url: PROFILE.portfolioUrl,
    },
  ],
  creator: PROFILE.name,
  publisher: "NOVACODE",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: SITE_URL,
    siteName: "NOVACODE",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

/* ============================================================
 *  DATOS ESTRUCTURADOS (Schema.org) — Person + WebSite
 * ============================================================ */

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: PROFILE.name,
      jobTitle: "Desarrollador Web Full Stack",
      description: PROFILE.headline,
      url: PROFILE.portfolioUrl,
      email: `mailto:${CONTACT.email}`,
      telephone: `+${CONTACT.phoneIntl}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bogotá",
        addressCountry: "CO",
      },
      sameAs: [
        ...SOCIAL_LINKS
          .filter((link) => !link.url.startsWith("mailto:"))
          .map((link) => link.url),
        PROFILE.demoSaaSUrl,
      ],
      knowsAbout: STACK.flatMap((category) => category.items),
    },
    {
      "@type": "WebSite",
      name: "NOVACODE — 3D Experience",
      url: SITE_URL,
      inLanguage: "es-CO",
      author: {
        "@type": "Person",
        name: PROFILE.name,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}