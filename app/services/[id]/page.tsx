import BACKEND_URL from "@/lib/backend";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { serviceService } from "@/services/service.service";

import type { Service } from "@/types/service";

interface ServiceDetailPageProps {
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
}: ServiceDetailPageProps): Promise<Metadata> {
  const { id } = await params;

  const serviceId = Number(id);

  if (!Number.isInteger(serviceId) || serviceId <= 0) {
    return {
      title: "Service Not Found | Vrinda AI Labs",
      description:
        "The requested service could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  try {
    const response = await serviceService.getById(serviceId);

    const service = response.data;

    if (!service || !service.active) {
      return {
        title: "Service Not Found | Vrinda AI Labs",
        description:
          "The requested service could not be found.",
        robots: {
          index: false,
          follow: false,
        },
      };
    }

    const title = `${service.title} | Vrinda AI Labs`;

    return {
      title,
      description: service.shortDescription,
      alternates: {
        canonical: `/services/${service.id}`,
      },
      openGraph: {
        type: "website",
        title,
        description: service.shortDescription,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description: service.shortDescription,
      },
    };
  } catch (error) {
    console.error(
      "Failed to generate service metadata:",
      error
    );

    return {
      title: "Service Not Found | Vrinda AI Labs",
      description:
        "The requested service could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { id } = await params;

  const serviceId = Number(id);

  if (!Number.isInteger(serviceId) || serviceId <= 0) {
    notFound();
  }

  let service: Service | null = null;

  try {
    const response = await serviceService.getById(serviceId);

    service = response.data;
  } catch (error) {
    console.error(
      "Failed to load service:",
      error
    );
  }

  /*
   * Missing or inactive services should
   * return a real 404 response.
   */

  if (!service || !service.active) {
    notFound();
  }

  const imageUrl = service.imageUrl
    ? getImageUrl(service.imageUrl)
    : "";

  return (
    <main className="min-h-screen bg-white">
      {/* =========================
          HERO
      ========================== */}

      <section
        className="border-b bg-gradient-to-b from-blue-50 via-white to-white"
        aria-labelledby="service-detail-title"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Service Information */}

            <div className="max-w-2xl">
              {service.icon && (
                <div
                  className="mb-6 inline-flex rounded-2xl bg-blue-50 px-5 py-3 text-3xl shadow-sm"
                  aria-hidden="true"
                >
                  {service.icon}
                </div>
              )}

              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
                Our Service
              </p>

              <h1
                id="service-detail-title"
                className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
              >
                {service.title}
              </h1>

              <p className="mt-6 text-lg leading-8 text-gray-600 sm:text-xl">
                {service.shortDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  Talk to Us
                </Link>

                <Link
                  href="/services"
                  className="inline-flex rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  All Services
                </Link>
              </div>
            </div>

            {/* Service Image */}

            <div className="overflow-hidden rounded-3xl bg-slate-100 shadow-xl">
              {imageUrl ? (
                <div className="relative h-[320px] sm:h-[400px] lg:h-[450px]">
                  <Image
                    src={imageUrl}
                    alt={`${service.title} service`}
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
                  <div className="text-center">
                    {service.icon && (
                      <div className="text-6xl">
                        {service.icon}
                      </div>
                    )}

                    <p className="mt-4 text-lg font-semibold text-slate-500">
                      {service.title}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          DESCRIPTION
      ========================== */}

      <section
        className="mx-auto max-w-4xl px-6 py-16 sm:py-20 lg:py-24"
        aria-labelledby="service-description-title"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
          About the Service
        </p>

        <h2
          id="service-description-title"
          className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
        >
          About {service.title}
        </h2>

        <div className="mt-8 whitespace-pre-line text-base leading-8 text-gray-600 sm:text-lg">
          {service.description}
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
            href="/services"
            className="inline-flex rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Explore All Services
          </Link>
        </div>
      </section>
    </main>
  );
}