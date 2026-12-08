import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation Services",
  description:
    "Discover AI automation services from Vrinda AI Labs, designed to streamline workflows, improve efficiency, and build intelligent business solutions.",
  alternates: {
    canonical: "/services/ai-automation",
  },
  openGraph: {
    type: "website",
    title: "AI Automation Services | Vrinda AI Labs",
    description:
      "Discover AI automation services from Vrinda AI Labs, designed to streamline workflows, improve efficiency, and build intelligent business solutions.",
    url: "/services/ai-automation",
    siteName: "Vrinda AI Labs",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "AI Automation Services | Vrinda AI Labs",
    description:
      "Discover AI automation services from Vrinda AI Labs, designed to streamline workflows, improve efficiency, and build intelligent business solutions.",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}