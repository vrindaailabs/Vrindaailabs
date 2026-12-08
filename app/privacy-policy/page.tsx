import type { Metadata } from "next";

import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy | Vrinda AI Labs",
  description:
    "Read the Privacy Policy of Vrinda AI Labs to understand how personal information may be collected, used, and protected when using our website and services.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="border-b bg-gradient-to-b from-blue-50 via-white to-white">
        <Container>
          <div className="mx-auto max-w-4xl py-20 sm:py-24">
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
              Legal
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Privacy Policy
            </h1>

            <p className="mt-6 text-sm text-gray-500 sm:text-base">
              Last Updated: September 2026
            </p>
          </div>
        </Container>
      </section>

      {/* Content */}
      <section className="py-16 sm:py-20">
        <Container>
          <article className="mx-auto max-w-4xl text-gray-700">
            <div className="space-y-12">
              {/* Introduction */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  1. Introduction
                </h2>

                <p className="mt-5 text-base leading-8">
                  Vrinda AI Labs respects your privacy and is committed to
                  protecting your personal information. This Privacy Policy
                  explains how information may be collected, used, and
                  protected when you visit our website or interact with our
                  services.
                </p>
              </section>

              {/* Information */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  2. Information We Collect
                </h2>

                <p className="mt-5 text-base leading-8">
                  Depending on how you interact with our website, we may
                  collect information such as:
                </p>

                <ul className="mt-5 list-disc space-y-3 pl-6 text-base leading-7">
                  <li>Name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Company name</li>
                  <li>Messages and project information submitted through our contact form</li>
                  <li>Technical information such as browser type and IP address</li>
                </ul>
              </section>

              {/* Use */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  3. How We Use Your Information
                </h2>

                <p className="mt-5 text-base leading-8">
                  Information collected through our website may be used for
                  purposes including:
                </p>

                <ul className="mt-5 list-disc space-y-3 pl-6 text-base leading-7">
                  <li>Responding to enquiries and requests.</li>
                  <li>Understanding and discussing requested services.</li>
                  <li>Improving website performance and user experience.</li>
                  <li>Communicating relevant updates regarding enquiries or services.</li>
                  <li>Maintaining website security and operational reliability.</li>
                </ul>
              </section>

              {/* Protection */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  4. Data Protection
                </h2>

                <p className="mt-5 text-base leading-8">
                  We take reasonable administrative, technical, and
                  organizational measures to protect personal information from
                  unauthorized access, disclosure, alteration, or misuse.
                </p>
              </section>

              {/* Third Party */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  5. Third-Party Services
                </h2>

                <p className="mt-5 text-base leading-8">
                  Our website may use third-party services for purposes such as
                  hosting, analytics, communications, or other website
                  functionality. Where applicable, those providers may process
                  information according to their own privacy policies and
                  applicable terms.
                </p>
              </section>

              {/* Contact */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  6. Contact Us
                </h2>

                <p className="mt-5 text-base leading-8">
                  If you have questions or concerns about this Privacy Policy,
                  please contact Vrinda AI Labs using the contact information
                  provided on our website.
                </p>
              </section>
            </div>
          </article>
        </Container>
      </section>
    </main>
  );
}