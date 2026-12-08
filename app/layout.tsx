import type { Metadata } from "next";

import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/ui/ScrollToTop";

import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();

  const companyName =
    settings?.companyName?.trim() ||
    "Vrinda AI Labs";

  const seoTitle =
    settings?.seoTitle?.trim() ||
    companyName;

  const description =
    settings?.seoDescription?.trim() ||
    "Vrinda AI Labs builds practical AI, intelligent automation, enterprise software, and digital solutions for modern businesses.";

  const keywords =
    settings?.seoKeywords
      ?.split(",")
      .map((keyword) => keyword.trim())
      .filter(Boolean) || [];

  const finalKeywords =
    keywords.length > 0
      ? keywords
      : [
          "Artificial Intelligence",
          "AI Solutions",
          "Machine Learning",
          "Intelligent Automation",
          "Enterprise Software",
          "Software Development",
          "Digital Transformation",
          "Vrinda AI Labs",
        ];

  const logoUrl =
    settings?.logoUrl?.trim() ||
    "/images/logo.png";

  const faviconUrl =
    settings?.faviconUrl?.trim() ||
    "/favicon.ico";

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    "https://www.vrindaailabs.com";

  return {
    metadataBase: new URL(siteUrl),

    title: {
      default: companyName,
      template: `%s | ${companyName}`,
    },

    description,

    keywords: finalKeywords,

    authors: [
      {
        name: companyName,
      },
    ],

    creator: companyName,
    publisher: companyName,

    robots: {
      index: true,
      follow: true,
    },

    icons: {
      icon: faviconUrl,
      apple: "/apple-touch-icon.png",
    },

    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: companyName,
      title: seoTitle,
      description,
      url: siteUrl,
      images: [
        {
          url: logoUrl,
          alt: `${companyName} logo`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description,
      images: [logoUrl],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  const companyName =
    settings?.companyName?.trim() ||
    "Vrinda AI Labs";

  const description =
    settings?.seoDescription?.trim() ||
    "Vrinda AI Labs builds practical AI, intelligent automation, enterprise software, and digital solutions for modern businesses.";

  const logoUrl =
    settings?.logoUrl?.trim() ||
    "/images/logo.png";

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    "https://www.vrindaailabs.com";

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: companyName,
    url: siteUrl,
    logo: new URL(logoUrl, siteUrl).toString(),
    description,
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: companyName,
    url: siteUrl,
    description,
  };

  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              organizationSchema
            ),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              websiteSchema
            ),
          }}
        />

        <Header settings={settings} />

        <main>{children}</main>

        <Footer settings={settings} />

        <ScrollToTop />
      </body>
    </html>
  );
}