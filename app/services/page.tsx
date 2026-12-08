import type { Metadata } from "next";
import Link from "next/link";

import { serviceService } from "@/services/service.service";

import type { Service } from "@/types/service";

import ServiceGrid from "@/components/services/ServiceGrid";
import Process from "@/components/services/Process";

export const metadata: Metadata = {
  title: "AI & Software Development Services",
  description:
    "Explore AI solutions, intelligent automation, machine learning, software development, and digital transformation services from Vrinda AI Labs.",
};

export default async function ServicesPage() {
  let services: Service[] = [];

  try {
    const response = await serviceService.getAll();

    services = response.data.filter(
      (service) => service.active
    );
  } catch (error) {
    console.error("Failed to load services:", error);
  }

  return (
    <main className="bg-white">
      {/* =========================
          HERO
      ========================== */}

      <section
        className="border-b bg-gradient-to-b from-blue-50 via-white to-white"
        aria-labelledby="services-page-title"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 text-center sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
            What We Do
          </p>

          <h1
            id="services-page-title"
            className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
          >
            Our Services
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Explore our AI, automation, machine learning,
            and software development capabilities designed
            around practical business needs.
          </p>
        </div>
      </section>

      {/* =========================
          SERVICES
      ========================== */}

      <section
        className="mx-auto max-w-7xl px-6 py-20 sm:py-24"
        aria-labelledby="services-list-title"
      >
        <h2 id="services-list-title" className="sr-only">
          AI and Software Development Services
        </h2>

        {services.length > 0 ? (
          <ServiceGrid services={services} />
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
            <h2 className="text-xl font-semibold text-slate-900">
              No services available
            </h2>

            <p className="mt-3 text-gray-600">
              Please check back soon for our latest
              services and capabilities.
            </p>
          </div>
        )}
      </section>

      {/* =========================
          DEVELOPMENT PROCESS
      ========================== */}

      <Process />

      {/* =========================
          CTA
      ========================== */}

      <section
        className="border-t bg-slate-50"
        aria-labelledby="services-cta-title"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 text-center sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
            Let&apos;s Build Together
          </p>

          <h2
            id="services-cta-title"
            className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Have a business challenge?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            Talk to us about your requirements and
            explore how AI, automation, and modern
            software can support your business.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}