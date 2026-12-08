import BACKEND_URL from "@/lib/backend";
import Link from "next/link";
import Image from "next/image";

import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

import type { Service } from "@/types/service";

interface ServicesProps {
  services: Service[];
}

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

export default function Services({
  services,
}: ServicesProps) {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <Container>

        <SectionTitle
          title="Our Services"
          subtitle="Practical AI, automation, and software solutions designed to help businesses build smarter and more efficient digital operations."
          align="center"
        />

        {services.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">
              No services available
            </h3>

            <p className="mt-3 text-gray-600">
              Please check back soon for our
              latest capabilities and solutions.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

              {services.map((service) => {
                const imageUrl =
                  service.imageUrl
                    ? getImageUrl(
                        service.imageUrl
                      )
                    : "";

                return (
                  <Card
                    key={service.id}
                    className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >

                    {/* Service Image / Icon */}

                    {imageUrl ? (
                      <div className="relative mb-6 h-44 overflow-hidden rounded-xl">
                        <Image
                          src={imageUrl}
                          alt={
                            service.title
                          }
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-4xl">
                        {service.icon ||
                          "âš™ï¸"}
                      </div>
                    )}

                    {/* Service Title */}

                    <h3 className="text-xl font-bold leading-tight text-slate-900">
                      {service.title}
                    </h3>

                    {/* Short Description */}

                    <p className="mt-4 flex-grow text-sm leading-7 text-gray-600">
                      {
                        service.shortDescription
                      }
                    </p>

                    {/* Details Link */}

                    <Link
                      href={`/services/${service.id}`}
                      className="mt-7 inline-flex items-center text-sm font-semibold text-blue-600 transition group-hover:gap-2 hover:text-blue-700"
                    >
                      Learn More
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

            {/* View All Services */}

            <div className="mt-12 text-center">
              <Link
                href="/services"
                className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
              >
                View All Services
                <span
                  aria-hidden="true"
                  className="ml-2"
                >
                  â†’
                </span>
              </Link>
            </div>
          </>
        )}

      </Container>
    </section>
  );
}
