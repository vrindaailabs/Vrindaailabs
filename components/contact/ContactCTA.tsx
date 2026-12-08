import Link from "next/link";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function ContactCTA() {
  return (
    <section className="bg-slate-900 py-20 text-white sm:py-24">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300 sm:text-sm">
            Next Step
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Have an Idea or Business Challenge?
            <br />
            Let&apos;s Talk.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-slate-300 sm:mt-8 sm:text-lg sm:leading-8">
            Explore how AI, intelligent automation, and modern software could
            support your business requirements. Start a conversation with
            Vrinda AI Labs and tell us what you are looking to build.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:mt-10 sm:flex-row">
            <Link href="/services">
              <Button
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore Services
              </Button>
            </Link>

            <Link href="/">
              <Button
                variant="outline"
                size="lg"
                className="w-full border-white text-white hover:bg-white hover:text-slate-900 sm:w-auto"
              >
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}