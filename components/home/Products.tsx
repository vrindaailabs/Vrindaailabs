import BACKEND_URL from "@/lib/backend";
import Link from "next/link";
import Image from "next/image";

import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

import { productService } from "@/services/product.service";

import type { Product } from "@/types/product";

function getImageUrl(
  imageUrl: string
): string {
  if (!imageUrl) {
    return "";
  }

  const backendUrl =
    BACKEND_URL;

  if (
    imageUrl.startsWith(
      `${backendUrl}/uploads/`
    )
  ) {
    return imageUrl.replace(
      backendUrl,
      ""
    );
  }

  return imageUrl;
}

export default async function Products() {
  let products: Product[] = [];

  try {
    const response =
      await productService.getAll();

    products =
      response.data.filter(
        (product) => product.active
      );
  } catch (error) {
    console.error(
      "Failed to load products:",
      error
    );
  }

  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>

        <SectionTitle
          title="Our Products"
          subtitle="AI-powered products and intelligent digital experiences designed to help organizations work smarter."
          align="center"
        />

        {products.length > 0 ? (
          <>
            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

              {products.map((product) => {
                const imageUrl =
                  product.imageUrl
                    ? getImageUrl(
                        product.imageUrl
                      )
                    : "";

                return (
                  <Card
                    key={product.id}
                    className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >

                    {/* Product Image */}

                    {imageUrl ? (
                      <div className="relative mb-6 h-56 overflow-hidden rounded-xl">
                        <Image
                          src={imageUrl}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="mb-6 flex h-32 items-center justify-center rounded-xl bg-slate-50">
                        <span className="text-sm font-medium text-slate-400">
                          Product
                        </span>
                      </div>
                    )}

                    {/* Product Name */}

                    <h3 className="text-xl font-bold leading-tight text-slate-900 sm:text-2xl">
                      {product.name}
                    </h3>

                    {/* Short Description */}

                    <p className="mt-4 flex-grow text-sm leading-7 text-gray-600 sm:text-base">
                      {
                        product.shortDescription
                      }
                    </p>

                    {/* Product Link */}

                    <Link
                      href={`/products/${product.id}`}
                      className="mt-7 inline-flex items-center text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                    >
                      Explore Product
                      <span
                        aria-hidden="true"
                        className="ml-1 transition-transform group-hover:translate-x-1"
                      >
                        â†’
                      </span>
                    </Link>

                  </Card>
                );
              })}

            </div>

            {/* View All Products */}

            <div className="mt-12 text-center">
              <Link
                href="/products"
                className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
              >
                View All Products

                <span
                  aria-hidden="true"
                  className="ml-2"
                >
                  â†’
                </span>
              </Link>
            </div>
          </>
        ) : (
          <div className="mt-14 rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
            <h3 className="text-xl font-semibold text-slate-900">
              No products available
            </h3>

            <p className="mt-3 text-gray-600">
              Please check back soon for our
              latest products and solutions.
            </p>
          </div>
        )}

      </Container>
    </section>
  );
}
