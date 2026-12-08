import Link from "next/link";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 py-20 text-white sm:py-24 lg:py-28">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full bg-blue-500/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300 sm:text-sm">
            Contact Us
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Let&apos;s Explore
            <br />
            What We Can Build Together
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-7 text-slate-300 sm:mt-8 sm:text-lg sm:leading-8">
            Have a business challenge, an AI idea, or a software requirement?
            Tell us what you are working on and let&apos;s explore how
            artificial intelligence, automation, and modern software can
            support your needs.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:mt-10 sm:flex-row">
            <Link href="#contact-form">
              <Button
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Start a Conversation
              </Button>
            </Link>

            <Link href="/services">
              <Button
                variant="outline"
                size="lg"
                className="w-full border-white text-white hover:bg-white hover:text-slate-900 sm:w-auto"
              >
                Explore Services
              </Button>
            </Link>
          </div>
        </div>
      </Container>

      <div
        aria-hidden="true"
        className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="absolute -right-20 bottom-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"
      />
    </section>
  );
}