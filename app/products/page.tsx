import BACKEND_URL from "@/lib/backend";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import Container from "@/components/ui/Container";

import { productService } from "@/services/product.service";

import type { Product } from "@/types/product";

export const metadata: Metadata = {
  title: "AI Products & Intelligent Software Solutions",
  description:
    "Explore AI-powered products and intelligent software solutions from Vrinda AI Labs for automation, digital workflows, business intelligence, and modern enterprises.",
};

function getImageUrl(imageUrl: string): string {
  if (!imageUrl) {
    return "";
  }

  const backendUrl = BACKEND_URL;

  if (imageUrl.startsWith(`${backendUrl}/uploads/`)) {
    return imageUrl.replace(backendUrl, "");
  }

  return imageUrl;
}

export default async function ProductsPage() {
  let products: Product[] = [];

  try {
    const response = await productService.getAll();

    products = response.data.filter(
      (product) => product.active
    );
  } catch (error) {
    console.error("Failed to load products:", error);
  }

  return (
    <main className="min-h-screen bg-white">
      {/* =========================
          HERO
      ========================== */}

      <section
        className="border-b bg-gradient-to-b from-blue-50 via-white to-white"
        aria-labelledby="products-page-title"
      >
        <Container>
          <div className="mx-auto max-w-3xl py-20 text-center sm:py-24">
            <p className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 sm:text-sm">
              Our Products
            </p>

            <h1
              id="products-page-title"
              className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
            >
              Intelligent Products for Modern Business
            </h1>

            <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
              Explore AI-powered products and software
              solutions designed to help organizations
              work with information, automate interactions,
              and build smarter digital workflows.
            </p>
          </div>
        </Container>
      </section>

      {/* =========================
          PRODUCTS
      ========================== */}

      <section
        className="py-20 sm:py-24"
        aria-labelledby="products-list-title"
      >
        <Container>
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
              Explore Our Products
            </p>

            <h2
              id="products-list-title"
              className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Built around practical AI capabilities
            </h2>
          </div>

          {products.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-12 text-center">
              <h2 className="text-2xl font-semibold text-slate-900">
                No products available
              </h2>

              <p className="mt-4 text-gray-600">
                Please check back soon for our
                latest products and solutions.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => {
                const imageUrl = product.imageUrl
                  ? getImageUrl(product.imageUrl)
                  : "";

                return (
                  <article
                    key={product.id}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {/* =========================
                        IMAGE
                    ========================== */}

                    {imageUrl ? (
                      <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                        <Image
                          src={imageUrl}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div
                        className="flex h-56 items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100"
                        aria-hidden="true"
                      >
                        <span className="text-5xl font-bold text-blue-600">
                          {product.name
                            .charAt(0)
                            .toUpperCase()}
                        </span>
                      </div>
                    )}

                    {/* =========================
                        CONTENT
                    ========================== */}

                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="text-xl font-bold leading-tight text-slate-900 sm:text-2xl">
                        {product.name}
                      </h2>

                      <p className="mt-4 flex-1 text-sm leading-7 text-gray-600 sm:text-base">
                        {product.shortDescription}
                      </p>

                      <Link
                        href={`/products/${product.id}`}
                        className="mt-7 inline-flex items-center text-sm font-semibold text-blue-600 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                      >
                        Explore Product

                        <span
                          aria-hidden="true"
                          className="ml-2 transition-transform group-hover:translate-x-1"
                        >
                          â†’
                        </span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </Container>
      </section>

      {/* =========================
          CTA
      ========================== */}

      <section
        className="border-t bg-slate-50"
        aria-labelledby="products-cta-title"
      >
        <Container>
          <div className="py-16 text-center sm:py-20">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
              Build With AI
            </p>

            <h2
              id="products-cta-title"
              className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Looking for an AI solution for your business?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              Talk to us about your requirements and
              explore how intelligent software and
              automation can support your workflows.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Talk to Us
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
