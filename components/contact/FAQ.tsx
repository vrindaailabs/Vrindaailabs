"use client";

import { useState } from "react";

import Container from "@/components/ui/Container";

const faqs = [
  {
    question: "What services does Vrinda AI Labs provide?",
    answer:
      "We work across artificial intelligence, machine learning, intelligent automation, enterprise software, web development, mobile applications, and technology consultation.",
  },
  {
    question: "How do I start a project with Vrinda AI Labs?",
    answer:
      "Start by sharing your requirements through the contact form. We can understand your business objective, discuss the challenge, and explore a suitable technology approach.",
  },
  {
    question: "Can you work with an existing application or system?",
    answer:
      "Yes. Depending on the requirement, we can explore enhancements, integrations, automation opportunities, and new capabilities for existing software and business workflows.",
  },
  {
    question: "Do you work with businesses outside Bengaluru?",
    answer:
      "Yes. While Vrinda AI Labs is based in Bengaluru, project discussions and collaboration can be conducted remotely depending on the requirements.",
  },
  {
    question: "Can you help identify where AI can be used in our business?",
    answer:
      "Yes. We can discuss your existing processes and identify areas where AI, automation, or intelligent software could be practically applied.",
  },
  {
    question: "How can I request a project discussion?",
    answer:
      "Use the contact form on this page and provide your project details. Include the business challenge, requirements, and the type of solution you are exploring so we can better understand your request.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] =
    useState<number | null>(0);

  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
            Frequently Asked Questions
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Common Questions
          </h2>

          <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Some common questions about our services, projects, and how we
            approach technology requirements.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl space-y-4 sm:mt-16">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(
                      isOpen ? null : index
                    )
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-sm font-semibold text-slate-900 transition hover:bg-slate-50 sm:px-7 sm:py-6 sm:text-base"
                >
                  <span>{faq.question}</span>

                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xl font-normal text-blue-600"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-200 px-6 py-5 text-sm leading-7 text-gray-600 sm:px-7 sm:py-6 sm:text-base">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}