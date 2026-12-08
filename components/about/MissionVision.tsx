import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";

export default function MissionVision() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
              Mission &amp; Vision
            </span>

            <h2 className="mx-auto mt-6 max-w-4xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Practical Intelligence. Meaningful Impact.
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
              Our mission and vision guide how we apply artificial
              intelligence, automation, and software engineering to solve
              real business problems and create long-term value.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
            {/* Mission */}
            <Card className="group h-full border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div
                aria-hidden="true"
                className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl transition-colors group-hover:bg-blue-100"
              >
                🎯
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                What Drives Us
              </p>

              <h3 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
                Our Mission
              </h3>

              <p className="mt-5 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
                To make AI and intelligent technology practical and valuable
                for businesses by transforming repetitive processes,
                operational challenges, and complex workflows into smarter
                digital solutions.
              </p>
            </Card>

            {/* Vision */}
            <Card className="group h-full border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div
                aria-hidden="true"
                className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl transition-colors group-hover:bg-blue-100"
              >
                🚀
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                Where We Are Going
              </p>

              <h3 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
                Our Vision
              </h3>

              <p className="mt-5 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
                To build a future where intelligent technology works
                seamlessly with people and businesses to improve productivity,
                enable better decisions, and support sustainable digital
                growth.
              </p>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}