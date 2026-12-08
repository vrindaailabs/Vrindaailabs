import Image from "next/image";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

import { CONTENT } from "@/constants/content";

import type { SiteSettings } from "@/types/site-settings";

interface HeroProps {
  settings: SiteSettings | null;
}

export default function Hero({
  settings,
}: HeroProps) {
  /*
   * Database values
   * ↓
   * Admin Settings
   *
   * If database value is empty,
   * existing static CONTENT is used.
   */

  const heroTitle =
    settings?.heroTitle?.trim() ||
    `${CONTENT.hero.titleLine1} ${CONTENT.hero.titleLine2}`;

  const heroSubtitle =
    settings?.heroSubtitle?.trim() ||
    CONTENT.hero.subtitle;

  const primaryButtonText =
    settings?.heroButtonText?.trim() ||
    CONTENT.hero.primaryButton;

  const primaryButtonUrl =
    settings?.heroButtonUrl?.trim() ||
    "/services";

  const secondaryButtonText =
    CONTENT.hero.secondaryButton;

  const secondaryButtonUrl =
    "/contact";

  /*
   * Keep the title visually controlled.
   *
   * If the CMS title contains ". ", use that
   * as the preferred split point.
   *
   * Otherwise, display the title as one line.
   */

  const titleSeparatorIndex =
    heroTitle.indexOf(". ");

  const hasTitleSeparator =
    titleSeparatorIndex !== -1;

  const titleLine1 = hasTitleSeparator
    ? heroTitle.slice(
        0,
        titleSeparatorIndex + 1
      )
    : heroTitle;

  const titleLine2 = hasTitleSeparator
    ? heroTitle.slice(
        titleSeparatorIndex + 2
      )
    : "";

  return (
    <section className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* =========================
              LEFT CONTENT
          ========================== */}

          <div className="max-w-2xl">

            {/* Badge */}

            <p className="mb-6 inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 sm:text-sm">
              {CONTENT.hero.badge}
            </p>

            {/* Hero Title */}

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl xl:text-7xl">
              {titleLine1}

              {titleLine2 && (
                <>
                  <br />

                  <span className="text-blue-600">
                    {titleLine2}
                  </span>
                </>
              )}
            </h1>

            {/* Hero Subtitle */}

            <p className="mt-7 max-w-xl text-base leading-7 text-gray-600 sm:mt-8 sm:text-lg sm:leading-8">
              {heroSubtitle}
            </p>

            {/* Buttons */}

            <div className="mt-8 flex flex-wrap gap-4 sm:mt-10">

              {/* Primary CTA */}

              <Button
                href={primaryButtonUrl}
                variant="primary"
                size="lg"
              >
                {primaryButtonText}
              </Button>

              {/* Secondary CTA */}

              <Button
                href={secondaryButtonUrl}
                variant="outline"
                size="lg"
              >
                {secondaryButtonText}
              </Button>

            </div>

            {/* Capability Highlights */}

            <div className="mt-10 border-t border-gray-100 pt-7 sm:mt-12 sm:pt-8">

              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
                What we build
              </p>

              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-700">

                <span>
                  AI &amp; Machine Learning
                </span>

                <span
                  aria-hidden="true"
                  className="text-gray-300"
                >
                  •
                </span>

                <span>
                  Intelligent Automation
                </span>

                <span
                  aria-hidden="true"
                  className="text-gray-300"
                >
                  •
                </span>

                <span>
                  Enterprise Software
                </span>

              </div>

            </div>

          </div>

          {/* =========================
              RIGHT VISUAL
          ========================== */}

          <div className="relative">

            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-blue-50 via-cyan-50 to-white p-6 shadow-xl sm:p-8 lg:p-10">

              {/* Decorative background */}

              <div
                aria-hidden="true"
                className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-100/50 blur-3xl"
              />

              <div
                aria-hidden="true"
                className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-cyan-100/50 blur-3xl"
              />

              <div className="relative">

                <Image
                  src="/images/hero-ai.png"
                  alt="Artificial intelligence and digital technology solutions"
                  width={700}
                  height={600}
                  className="mx-auto h-auto w-full object-contain"
                  priority
                />

              </div>

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}