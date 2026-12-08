import BACKEND_URL from "@/lib/backend";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import Container from "@/components/ui/Container";

import { industryService } from "@/services/industry.service";

import type { Industry } from "@/types/industry";

interface IndustryDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

function getImageUrl(imageUrl: string): string {
  if (!imageUrl) {
    return "";
  }

  const backendUrl = BACKEND_URL;

  if (imageUrl.startsWith(`${backendUrl}/uploads/`)) {
    return imageUrl.replace(backendUrl, "");
  }

  return imageUrl;
}

export async function generateMetadata({
  params,
}: IndustryDetailPageProps): Promise<Metadata> {
  const { id } = await params;

  const industryId = Number(id);

  if (!Number.isInteger(industryId) || industryId <= 0) {
    return {
      title: "Industry Not Found | Vrinda AI Labs",
      description:
        "The requested industry could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  try {
    const response =
      await industryService.getById(industryId);

    const industry = response.data;

    if (!industry || !industry.active) {
      return {
        title: "Industry Not Found | Vrinda AI Labs",
        description:
          "The requested industry could not be found.",
        robots: {
          index: false,
          follow: false,
        },
      };
    }

    const title = `${industry.name} | Vrinda AI Labs`;
    const description = industry.shortDescription;

    return {
      title,
      description,
      alternates: {
        canonical: `/industries/${industry.id}`,
      },
      openGraph: {
        type: "website",
        title,
        description,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  } catch (error) {
    console.error(
      "Failed to generate industry metadata:",
      error
    );

    return {
      title: "Industry Not Found | Vrinda AI Labs",
      description:
        "The requested industry could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }
}

export default async function IndustryDetailPage({
  params,
}: IndustryDetailPageProps) {
  const { id } = await params;

  const industryId = Number(id);

  if (!Number.isInteger(industryId) || industryId <= 0) {
    notFound();
  }

  let industry: Industry | null = null;

  try {
    const response =
      await industryService.getById(industryId);

    if (response.data?.active) {
      industry = response.data;
    }
  } catch (error) {
    console.error(
      "Failed to load industry:",
      error
    );
  }

  if (!industry) {
    notFound();
  }

  const imageUrl = industry.imageUrl
    ? getImageUrl(industry.imageUrl)
    : "";

  return (
    <main className="min-h-screen bg-white">
      {/* =========================
          HERO
      ========================== */}

      <section
        className="border-b bg-gradient-to-b from-blue-50 via-white to-white"
        aria-labelledby="industry-detail-title"
      >
        <Container>
          <div className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
            {/* Information */}

            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
                Industry
              </p>

              <h1
                id="industry-detail-title"
                className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
              >
                {industry.name}
              </h1>

              <p className="mt-6 text-lg leading-8 text-gray-600 sm:text-xl">
                {industry.shortDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  Talk to Us
                </Link>

                <Link
                  href="/industries"
                  className="inline-flex rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  All Industries
                </Link>
              </div>
            </div>

            {/* Image */}

            <div className="overflow-hidden rounded-3xl bg-slate-100 shadow-xl">
              {imageUrl ? (
                <div className="relative h-[320px] sm:h-[400px] lg:h-[450px]">
                  <Image
                    src={imageUrl}
                    alt={`${industry.name} solutions`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div
                  className="flex h-[320px] items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 sm:h-[400px] lg:h-[450px]"
                  aria-hidden="true"
                >
                  <span className="px-8 text-center text-2xl font-bold text-blue-600">
                    {industry.name}
                  </span>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* =========================
          DESCRIPTION
      ========================== */}

      <section
        className="py-16 sm:py-20 lg:py-24"
        aria-labelledby="industry-description-title"
      >
        <Container>
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
              Industry Overview
            </p>

            <h2
              id="industry-description-title"
              className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              About {industry.name}
            </h2>

            <div className="mt-8 whitespace-pre-line text-base leading-8 text-gray-600 sm:text-lg">
              {industry.description}
            </div>

            {/* CTA */}

            <div className="mt-12 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Talk to Us
              </Link>

              <Link
                href="/industries"
                className="inline-flex rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Explore All Industries
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}