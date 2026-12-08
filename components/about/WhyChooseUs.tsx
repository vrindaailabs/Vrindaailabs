import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";

const reasons = [
  {
    icon: "🎯",
    title: "Business First",
    description:
      "We begin with the business objective and focus on solving real operational challenges rather than building technology for its own sake.",
  },
  {
    icon: "🤖",
    title: "Practical AI",
    description:
      "We apply artificial intelligence and automation where they can create useful capabilities, improve workflows, and simplify complex tasks.",
  },
  {
    icon: "⚙️",
    title: "Thoughtful Engineering",
    description:
      "We focus on clean architecture, maintainable software, reliable systems, and engineering practices suited to each solution.",
  },
  {
    icon: "🤝",
    title: "Long-Term Thinking",
    description:
      "We design solutions with change in mind, helping businesses build technology capabilities that can evolve as their requirements grow.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
            Why Choose Us
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Technology With a Business Purpose
          </h2>

          <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            We combine AI, automation, software engineering, and an
            understanding of business processes to build practical digital
            solutions.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16">
          {reasons.map((reason) => (
            <Card
              key={reason.title}
              className="group h-full border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-start gap-5">
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-3xl transition-colors duration-300 group-hover:bg-blue-100"
                >
                  {reason.icon}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    {reason.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                    {reason.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}