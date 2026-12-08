import Link from "next/link";

import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";

import { navigation } from "@/constants/navigation";

import NewsletterSignup from "@/components/newsletter/NewsletterSignup";

import { serviceService } from "@/services/service.service";
import { productService } from "@/services/product.service";

import type { SiteSettings } from "@/types/site-settings";

interface FooterProps {
  settings: SiteSettings | null;
}

export default async function Footer({
  settings,
}: FooterProps) {

  const companyName =
    settings?.companyName?.trim() ||
    "Vrinda AI Labs";

  const description =
    settings?.footerDescription?.trim() ||
    settings?.tagline?.trim() ||
    "Intelligence that Works";

  const email =
    settings?.email?.trim() || "";

  const phone =
    settings?.phone?.trim() || "";

  const address =
    settings?.address?.trim() || "";

  const copyright =
    settings?.copyrightText?.trim() ||
    `© ${new Date().getFullYear()} ${companyName}. All Rights Reserved.`;

  const socialLinks = [
    {
      label: "LinkedIn",
      href: settings?.linkedin,
    },
    {
      label: "Facebook",
      href: settings?.facebook,
    },
    {
      label: "Instagram",
      href: settings?.instagram,
    },
    {
      label: "YouTube",
      href: settings?.youtube,
    },
    {
      label: "Twitter",
      href: settings?.twitter,
    },
  ].filter(
    (
      item
    ): item is {
      label: string;
      href: string;
    } =>
      Boolean(item.href?.trim())
  );


  /*
   * ==========================================================
   * LOAD ACTIVE CMS SERVICES AND PRODUCTS
   * ==========================================================
   */

  let activeServices: {
    id: number;
    title: string;
  }[] = [];

  let activeProducts: {
    id: number;
    name: string;
  }[] = [];

  try {

    const [
      servicesResponse,
      productsResponse,
    ] = await Promise.all([
      serviceService.getAll(),
      productService.getAll(),
    ]);

    activeServices =
      servicesResponse.data
        .filter(
          (service) => service.active
        )
        .map((service) => ({
          id: service.id,
          title: service.title,
        }));

    activeProducts =
      productsResponse.data
        .filter(
          (product) => product.active
        )
        .map((product) => ({
          id: product.id,
          name: product.name,
        }));

  } catch (error) {

    console.error(
      "Failed to load footer CMS content:",
      error
    );

  }


  return (
    <footer className="bg-slate-950 text-gray-300">

      <Container>

        <div className="grid gap-12 border-b border-slate-800 py-14 sm:py-16 lg:grid-cols-5">

          {/* ==================================================
              COMPANY
          =================================================== */}

          <div className="lg:col-span-2">

            <Logo
              size="sm"
              settings={settings}
            />

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400 sm:text-base">
              {description}
            </p>


            {/* Contact Information */}

            {(email || phone || address) && (

              <div className="mt-7 space-y-3 text-sm text-gray-400">

                {email && (

                  <div>

                    <span className="text-gray-500">
                      Email
                    </span>

                    <br />

                    <a
                      href={`mailto:${email}`}
                      className="transition hover:text-blue-400"
                    >
                      {email}
                    </a>

                  </div>

                )}


                {phone && (

                  <div>

                    <span className="text-gray-500">
                      Phone
                    </span>

                    <br />

                    <a
                      href={`tel:${phone}`}
                      className="transition hover:text-blue-400"
                    >
                      {phone}
                    </a>

                  </div>

                )}


                {address && (

                  <div>

                    <span className="text-gray-500">
                      Address
                    </span>

                    <br />

                    <span>
                      {address}
                    </span>

                  </div>

                )}

              </div>

            )}


            {/* Social Links */}

            {socialLinks.length > 0 && (

              <div className="mt-7">

                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                  Follow Us
                </p>

                <div className="flex flex-wrap gap-x-5 gap-y-2">

                  {socialLinks.map(
                    (social) => (

                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-gray-400 transition hover:text-blue-400"
                      >
                        {social.label}
                      </a>

                    )
                  )}

                </div>

              </div>

            )}


            {/* Newsletter */}

            <div className="mt-8 max-w-md">

              <NewsletterSignup />

            </div>

          </div>


          {/* ==================================================
              COMPANY
          =================================================== */}

          <div>

            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Company
            </h3>

            <ul className="mt-5 space-y-3">

              {navigation.map(
                (item) => (

                  <li key={item.href}>

                    <Link
                      href={item.href}
                      className="text-sm text-gray-400 transition hover:text-blue-400"
                    >
                      {item.label}
                    </Link>

                  </li>

                )
              )}

            </ul>

          </div>


          {/* ==================================================
              SERVICES
          =================================================== */}

          <div>

            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Services
            </h3>

            <ul className="mt-5 space-y-3">

              {activeServices.length === 0 ? (

                <li className="text-sm text-gray-500">
                  No services available.
                </li>

              ) : (

                activeServices.map(
                  (service) => (

                    <li key={service.id}>

                      <Link
                        href="/services"
                        className="text-sm text-gray-400 transition hover:text-blue-400"
                      >
                        {service.title}
                      </Link>

                    </li>

                  )
                )

              )}

            </ul>

          </div>


          {/* ==================================================
              PRODUCTS + LEGAL
          =================================================== */}

          <div>

            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Products
            </h3>

            <ul className="mt-5 space-y-3">

              {activeProducts.length === 0 ? (

                <li className="text-sm text-gray-500">
                  No products available.
                </li>

              ) : (

                activeProducts.map(
                  (product) => (

                    <li key={product.id}>

                      <Link
                        href="/products"
                        className="text-sm text-gray-400 transition hover:text-blue-400"
                      >
                        {product.name}
                      </Link>

                    </li>

                  )
                )

              )}

            </ul>


            {/* Legal */}

            <h3 className="mt-9 text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Legal
            </h3>

            <ul className="mt-5 space-y-3">

              <li>

                <Link
                  href="/privacy-policy"
                  className="text-sm text-gray-400 transition hover:text-blue-400"
                >
                  Privacy Policy
                </Link>

              </li>

              <li>

                <Link
                  href="/terms"
                  className="text-sm text-gray-400 transition hover:text-blue-400"
                >
                  Terms &amp; Conditions
                </Link>

              </li>

            </ul>

          </div>

        </div>


        {/* ====================================================
            BOTTOM BAR
        ===================================================== */}

        <div className="flex flex-col items-center justify-between gap-3 py-7 text-center text-xs text-gray-500 sm:text-sm md:flex-row md:text-left">

          <p>
            {copyright}
          </p>

          <p>
            Built with care &amp; ❤️ in India
          </p>

        </div>

      </Container>

    </footer>
  );
}