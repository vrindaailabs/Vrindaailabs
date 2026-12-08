import type { Metadata } from "next";

import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms & Conditions | Vrinda AI Labs",
  description:
    "Read the Terms and Conditions governing the use of the Vrinda AI Labs website and information provided through the website.",
};

export default function TermsPage() {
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
              Terms &amp; Conditions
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
              {/* Acceptance */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  1. Acceptance of Terms
                </h2>

                <p className="mt-5 text-base leading-8">
                  By accessing or using the Vrinda AI Labs website, you agree
                  to use the website in accordance with these Terms and
                  Conditions and applicable laws.
                </p>
              </section>

              {/* Website Use */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  2. Use of the Website
                </h2>

                <p className="mt-5 text-base leading-8">
                  When using this website, you agree not to:
                </p>

                <ul className="mt-5 list-disc space-y-3 pl-6 text-base leading-7">
                  <li>Use the website for unlawful purposes.</li>
                  <li>Attempt to gain unauthorized access to the website or its systems.</li>
                  <li>Copy, reproduce, or misuse website content without appropriate authorization.</li>
                  <li>Interfere with the normal operation or security of the website.</li>
                  <li>Infringe applicable intellectual property rights.</li>
                </ul>
              </section>

              {/* Intellectual Property */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  3. Intellectual Property
                </h2>

                <p className="mt-5 text-base leading-8">
                  Unless otherwise stated, the content, branding, graphics,
                  text, designs, and other materials published on this website
                  are owned by or used by Vrinda AI Labs with appropriate
                  rights. Website content may not be reproduced or
                  redistributed without authorization.
                </p>
              </section>

              {/* Information */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  4. Website Information
                </h2>

                <p className="mt-5 text-base leading-8">
                  Information provided on this website is intended for general
                  informational purposes. Service descriptions, product
                  information, articles, and other website content may be
                  updated or changed as our offerings evolve.
                </p>
              </section>

              {/* Limitation */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  5. Limitation of Liability
                </h2>

                <p className="mt-5 text-base leading-8">
                  To the extent permitted by applicable law, Vrinda AI Labs
                  shall not be responsible for indirect, incidental, or
                  consequential loss arising from access to or use of this
                  website.
                </p>
              </section>

              {/* Changes */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  6. Changes to These Terms
                </h2>

                <p className="mt-5 text-base leading-8">
                  We may update these Terms and Conditions from time to time
                  to reflect changes to the website, our services, or other
                  applicable requirements. Updated terms will be published on
                  this page with a revised update date.
                </p>
              </section>

              {/* Contact */}
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  7. Contact
                </h2>

                <p className="mt-5 text-base leading-8">
                  If you have questions regarding these Terms and Conditions,
                  please contact Vrinda AI Labs through the contact information
                  provided on this website.
                </p>
              </section>
            </div>
          </article>
        </Container>
      </section>
    </main>
  );
}