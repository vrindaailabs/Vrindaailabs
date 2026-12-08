import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";

const values = [
  {
    icon: "💡",
    title: "Innovation",
    description:
      "We explore emerging technologies thoughtfully and turn useful ideas into practical solutions for real business needs.",
  },
  {
    icon: "🤝",
    title: "Integrity",
    description:
      "We value transparency, honesty, accountability, and respectful relationships in everything we do.",
  },
  {
    icon: "⭐",
    title: "Quality",
    description:
      "We focus on reliable, maintainable, and thoughtfully engineered software built with care and attention to detail.",
  },
  {
    icon: "🎯",
    title: "Business Value",
    description:
      "We keep business objectives at the center of our work and design technology around meaningful operational outcomes.",
  },
];

export default function CoreValues() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
            Core Values
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Principles That Guide What We Build
          </h2>

          <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Our values influence how we approach technology, engineering,
            collaboration, and the problems we choose to solve.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:mt-16 xl:grid-cols-4">
          {values.map((value) => (
            <Card
              key={value.title}
              className="group flex h-full flex-col border border-slate-200 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                aria-hidden="true"
                className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl transition-colors duration-300 group-hover:bg-blue-100 sm:text-4xl"
              >
                {value.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                {value.title}
              </h3>

              <p className="mt-4 flex-1 text-sm leading-7 text-gray-600 sm:text-base">
                {value.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}