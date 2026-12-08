import BACKEND_URL from "@/lib/backend";
import Link from "next/link";
import Image from "next/image";

import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

import { industryService } from "@/services/industry.service";

import type { Industry } from "@/types/industry";

function getImageUrl(
  imageUrl: string
): string {
  if (!imageUrl) {
    return "";
  }

  const backendUrl =
    BACKEND_URL;

  if (
    imageUrl.startsWith(
      `${backendUrl}/uploads/`
    )
  ) {
    return imageUrl.replace(
      backendUrl,
      ""
    );
  }

  return imageUrl;
}

export default async function Industries() {
  let industries: Industry[] = [];

  try {
    const response =
      await industryService.getAll();

    industries =
      response.data.filter(
        (industry) => industry.active
      );
  } catch (error) {
    console.error(
      "Failed to load industries:",
      error
    );
  }

  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <Container>

        <SectionTitle
          title="Industries We Serve"
          subtitle="Technology solutions designed around the unique challenges, workflows, and opportunities across different industries."
          align="center"
        />

        {industries.length > 0 ? (
          <>
            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

              {industries.map((industry) => {
                const imageUrl =
                  industry.imageUrl
                    ? getImageUrl(
                        industry.imageUrl
                      )
                    : "";

                return (
                  <Card
                    key={industry.id}
                    className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >

                    {/* Industry Image */}

                    {imageUrl ? (
                      <div className="relative mb-6 h-52 overflow-hidden rounded-xl">
                        <Image
                          src={imageUrl}
                          alt={industry.name}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="mb-6 flex h-32 items-center justify-center rounded-xl bg-blue-50">
                        <span className="text-sm font-medium text-blue-500">
                          {industry.name}
                        </span>
                      </div>
                    )}

                    {/* Industry Name */}

                    <h3 className="text-xl font-bold leading-tight text-slate-900 sm:text-2xl">
                      {industry.name}
                    </h3>

                    {/* Short Description */}

                    <p className="mt-4 flex-grow text-sm leading-7 text-gray-600 sm:text-base">
                      {
                        industry.shortDescription
                      }
                    </p>

                    {/* Industry Link */}

                    <Link
                      href={`/industries/${industry.id}`}
                      className="mt-7 inline-flex items-center text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                    >
                      Explore Industry

                      <span
                        aria-hidden="true"
                        className="ml-1 transition-transform group-hover:translate-x-1"
                      >
                        â†’
                      </span>
                    </Link>

                  </Card>
                );
              })}

            </div>

            {/* View All Industries */}

            <div className="mt-12 text-center">
              <Link
                href="/industries"
                className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
              >
                View All Industries

                <span
                  aria-hidden="true"
                  className="ml-2"
                >
                  â†’
                </span>
              </Link>
            </div>
          </>
        ) : (
          <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">
              No industries available
            </h3>

            <p className="mt-3 text-gray-600">
              Please check back soon for our
              latest industry solutions.
            </p>
          </div>
        )}

      </Container>
    </section>
  );
}
