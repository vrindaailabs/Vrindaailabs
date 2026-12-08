import BACKEND_URL from "@/lib/backend";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import SectionTitle from "@/components/ui/SectionTitle";

import { industryService } from "@/services/industry.service";

import type { Industry } from "@/types/industry";

export const metadata: Metadata = {
  title: "AI Solutions by Industry",
  description:
    "Explore AI, automation, software development, and digital transformation solutions from Vrinda AI Labs for healthcare, manufacturing, retail, financial services, education, logistics, and other industries.",
};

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

export default async function IndustriesPage() {
  let industries: Industry[] = [];

  try {
    const response = await industryService.getAll();

    industries = response.data.filter(
      (industry) => industry.active
    );
  } catch (error) {
    console.error("Failed to load industries:", error);
  }

  return (
    <main className="bg-white">
      {/* =========================
          HERO
      ========================== */}

      <section
        className="border-b bg-gradient-to-b from-blue-50 via-white to-white"
        aria-labelledby="industries-page-title"
      >
        <Container>
          <div className="mx-auto max-w-3xl py-20 text-center sm:py-24">
            <p className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 sm:text-sm">
              Industries
            </p>

            <h1
              id="industries-page-title"
              className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
            >
              Technology for Every Industry
            </h1>

            <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
              We help organizations explore AI,
              automation, modern software, and digital
              transformation opportunities across
              different industries.
            </p>
          </div>
        </Container>
      </section>

      {/* =========================
          INDUSTRIES
      ========================== */}

      <section
        className="py-20 sm:py-24"
        aria-labelledby="industries-list-title"
      >
        <Container>
          <SectionTitle
            title="Industries We Serve"
            subtitle="Explore technology capabilities and solutions aligned with the needs of different industries."
            align="center"
          />

          {industries.length > 0 ? (
            <>
              <div
                className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                aria-labelledby="industries-list-title"
              >
                {industries.map((industry) => {
                  const imageUrl = industry.imageUrl
                    ? getImageUrl(industry.imageUrl)
                    : "";

                  return (
                    <Card
                      key={industry.id}
                      className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      {/* Image */}

                      {imageUrl ? (
                        <div className="relative mb-6 h-56 overflow-hidden rounded-xl bg-slate-100">
                          <Image
                            src={imageUrl}
                            alt={`${industry.name} solutions`}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      ) : (
                        <div
                          className="mb-6 flex h-40 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-slate-100"
                          aria-hidden="true"
                        >
                          <span className="px-6 text-center text-xl font-bold text-blue-600">
                            {industry.name}
                          </span>
                        </div>
                      )}

                      {/* Content */}

                      <div className="flex flex-1 flex-col">
                        <h2 className="text-xl font-bold leading-tight text-slate-900 sm:text-2xl">
                          {industry.name}
                        </h2>

                        <p className="mt-4 flex-grow text-sm leading-7 text-gray-600 sm:text-base">
                          {industry.shortDescription}
                        </p>

                        <Link
                          href={`/industries/${industry.id}`}
                          className="mt-7 inline-flex items-center text-sm font-semibold text-blue-600 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                        >
                          Explore Industry

                          <span
                            aria-hidden="true"
                            className="ml-1 transition-transform group-hover:translate-x-1"
                          >
                            â†’
                          </span>
                        </Link>
                      </div>
                    </Card>
                  );
                })}
              </div>

              {/* CTA */}

              <div className="mt-14 text-center">
                <Link
                  href="/contact"
                  className="inline-flex rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  Discuss Your Industry Needs
                </Link>
              </div>
            </>
          ) : (
            <div className="mt-14 rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
              <h2 className="text-2xl font-semibold text-slate-900">
                No industries available
              </h2>

              <p className="mt-4 text-gray-600">
                Please check back soon for our
                latest industry solutions.
              </p>
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}
