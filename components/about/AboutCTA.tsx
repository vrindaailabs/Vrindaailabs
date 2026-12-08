import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function AboutCTA() {
  return (
    <section className="bg-slate-900 py-20 text-white sm:py-24">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300 sm:text-sm">
            Let&apos;s Build Together
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Have a Business Challenge
            <br />
            We Can Explore Together?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-slate-300 sm:mt-8 sm:text-lg sm:leading-8">
            Whether you are exploring an AI use case, improving an existing
            workflow, or building a new digital solution, let&apos;s discuss
            your requirements and explore a practical approach.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:mt-10 sm:flex-row">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Contact Us
            </Button>

            <Button
              href="/services"
              variant="outline"
              size="lg"
              className="w-full border-white text-white hover:bg-white hover:text-slate-900 sm:w-auto"
            >
              Explore Services
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}