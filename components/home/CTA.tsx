import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

import { CONTENT } from "@/constants/content";

export default function CTA() {
  return (
    <section className="bg-blue-600 py-20 text-white sm:py-24">
      <Container>

        <div className="mx-auto max-w-4xl text-center">

          {/* Heading */}

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {CONTENT.cta.title}
          </h2>

          {/* Subtitle */}

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-blue-50 sm:mt-8 sm:text-lg sm:leading-8 lg:text-xl">
            {CONTENT.cta.subtitle}
          </p>

          {/* CTA Buttons */}

          <div className="mt-9 flex flex-col justify-center gap-4 sm:mt-10 sm:flex-row">

            {/* Primary CTA */}

            <Button
              href="/contact"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              {CONTENT.cta.primaryButton}
            </Button>

            {/* Secondary CTA */}

            <Button
              href="/services"
              variant="outline"
              size="lg"
              className="w-full border-white text-white hover:bg-white hover:text-blue-600 sm:w-auto"
            >
              {CONTENT.cta.secondaryButton}
            </Button>

          </div>

        </div>

      </Container>
    </section>
  );
}