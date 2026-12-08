import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";

const process = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Understand the business objective, current challenges, users, workflows, data, and requirements.",
  },
  {
    step: "02",
    title: "Planning",
    description:
      "Define the solution approach, architecture, priorities, technology choices, and an implementation roadmap.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Develop the solution using appropriate technologies, engineering practices, and an iterative approach.",
  },
  {
    step: "04",
    title: "Validation",
    description:
      "Validate functionality, reliability, usability, and other relevant quality requirements before release.",
  },
  {
    step: "05",
    title: "Deployment",
    description:
      "Prepare and release the solution with appropriate configuration and operational considerations.",
  },
  {
    step: "06",
    title: "Continuous Improvement",
    description:
      "Respond to evolving requirements and identify opportunities to improve and extend the solution over time.",
  },
];

export default function OurProcess() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
            Our Process
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            From Business Challenge to Working Solution
          </h2>

          <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            We follow a structured, business-focused approach to turn
            requirements into thoughtfully designed and reliable digital
            solutions.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:mt-16 xl:grid-cols-3">
          {process.map((item) => (
            <Card
              key={item.step}
              className="group h-full border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-start gap-5">
                <span
                  aria-hidden="true"
                  className="text-4xl font-extrabold leading-none text-blue-600 sm:text-5xl"
                >
                  {item.step}
                </span>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    {item.title}
                  </h3>

                  <div
                    aria-hidden="true"
                    className="mt-3 h-1 w-10 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-16"
                  />
                </div>
              </div>

              <p className="mt-6 text-sm leading-7 text-gray-600 sm:text-base">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}