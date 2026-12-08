const steps = [
  "Discovery",
  "Planning",
  "UI / UX Design",
  "Development",
  "Testing",
  "Deployment",
  "Support",
];

export default function Process() {
  return (
    <section className="bg-gray-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">

        {/* Section Header */}

        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
            How We Work
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Our Development Process
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            A structured approach that helps turn business
            requirements into reliable digital solutions.
          </p>

        </div>

        {/* Process Steps */}

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">

          {steps.map((step, index) => (
            <div
              key={step}
              className="group rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >

              {/* Number */}

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white transition-transform duration-300 group-hover:scale-105">
                {String(index + 1).padStart(2, "0")}
              </div>

              {/* Step */}

              <h3 className="mt-5 text-sm font-semibold text-slate-900 sm:text-base">
                {step}
              </h3>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}