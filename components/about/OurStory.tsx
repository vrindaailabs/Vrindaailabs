import Container from "@/components/ui/Container";

export default function OurStory() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left */}
          <div>
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
              Our Story
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Building Technology
              <br />
              Around Real Business Needs.
            </h2>

            <p className="mt-7 leading-7 text-gray-600 sm:text-lg sm:leading-8">
              Businesses today work with growing volumes of information,
              repetitive processes, and increasingly connected digital
              systems. These challenges can consume valuable time and make
              everyday operations more complex than they need to be.
            </p>

            <p className="mt-5 leading-7 text-gray-600 sm:text-lg sm:leading-8">
              Vrinda AI Labs is built around a simple idea: technology should
              solve real problems and create meaningful business value. We
              focus on practical AI, intelligent automation, and modern
              software solutions that help organizations work smarter.
            </p>

            <p className="mt-5 leading-7 text-gray-600 sm:text-lg sm:leading-8">
              We bring together artificial intelligence, automation, software
              engineering, and data-driven technologies to design solutions
              around actual business requirements rather than technology for
              its own sake.
            </p>
          </div>

          {/* Right */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 via-white to-blue-50 p-7 shadow-lg sm:p-10">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-100/50 blur-3xl"
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-cyan-100/40 blur-3xl"
            />

            <div className="relative space-y-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">
                  01
                </p>

                <h3 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                  Our Purpose
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  Make complex business processes simpler through intelligent
                  software, automation, and practical AI solutions.
                </p>
              </div>

              <div className="border-t border-slate-200 pt-7">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">
                  02
                </p>

                <h3 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                  Our Commitment
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  Build reliable, maintainable, and practical technology
                  solutions that are aligned with real business requirements.
                </p>
              </div>

              <div className="border-t border-slate-200 pt-7">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">
                  Our Philosophy
                </p>

                <h3 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                  Intelligence That Works
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  We believe the best technology is technology that creates
                  practical value, improves how people work, and can grow with
                  the business.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}