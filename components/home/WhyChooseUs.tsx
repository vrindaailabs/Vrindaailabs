const reasons = [
  {
    number: "01",
    title: "Business First",
    description:
      "We start with the business objective and design technology solutions around real operational needs, customer experiences, and measurable outcomes.",
  },
  {
    number: "02",
    title: "AI + Automation",
    description:
      "We combine artificial intelligence, automation, and modern software engineering to create practical solutions for complex business workflows.",
  },
  {
    number: "03",
    title: "Built for Growth",
    description:
      "We focus on solutions that are structured, maintainable, and designed to evolve as business requirements and technology capabilities change.",
  },
  {
    number: "04",
    title: "Long-Term Partnership",
    description:
      "We approach technology as an ongoing journey, supporting organizations as they explore, implement, improve, and expand their digital capabilities.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-900 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">

        {/* Section Header */}

        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">
            Our Approach
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Why Choose Vrinda AI Labs?
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-300 sm:text-lg">
            Technology built around practical business needs, intelligent
            automation, and long-term digital growth.
          </p>

        </div>

        {/* Reasons */}

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-16">

          {reasons.map((reason) => (
            <div
              key={reason.number}
              className="group rounded-2xl border border-slate-700/80 bg-slate-800/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-slate-800 hover:shadow-xl sm:p-8"
            >

              {/* Number */}

              <div className="flex items-start justify-between">

                <span className="text-sm font-semibold tracking-widest text-blue-400">
                  {reason.number}
                </span>

                <span
                  aria-hidden="true"
                  className="text-xl text-slate-600 transition-colors group-hover:text-blue-400"
                >
                  +
                </span>

              </div>

              {/* Title */}

              <h3 className="mt-7 text-xl font-semibold text-white sm:text-2xl">
                {reason.title}
              </h3>

              {/* Description */}

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                {reason.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

















// export default function WhyChooseUs() {

//   const reasons = [
//     {
//       title: "Business First",
//       description: "We solve business problems, not just technical challenges."
//     },
//     {
//       title: "AI + Automation",
//       description: "Modern AI combined with intelligent automation for measurable results."
//     },
//     {
//       title: "Enterprise Quality",
//       description: "Secure, scalable and maintainable software built for growth."
//     },
//     {
//       title: "Long-Term Partnership",
//       description: "We become your technology partner, not just a software vendor."
//     }
//   ];

//   return (
//     <section className="bg-slate-900 py-24 text-white">

//       <div className="mx-auto max-w-7xl px-8">

//         <div className="text-center">

//           <h2 className="text-4xl font-bold">
//             Why Choose Vrinda AI Labs?
//           </h2>

//           <p className="mt-4 text-slate-300">
//             Technology built with business impact in mind.
//           </p>

//         </div>

//         <div className="mt-16 grid gap-8 md:grid-cols-2">

//           {reasons.map((reason) => (

//             <div
//               key={reason.title}
//               className="rounded-2xl border border-slate-700 bg-slate-800 p-8">

//               <h3 className="text-2xl font-semibold">
//                 {reason.title}
//               </h3>

//               <p className="mt-4 text-slate-300">
//                 {reason.description}
//               </p>

//             </div>

//           ))}

//         </div>

//       </div>

//     </section>
//   );
// }