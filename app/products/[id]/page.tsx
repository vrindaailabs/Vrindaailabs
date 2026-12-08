import BACKEND_URL from "@/lib/backend";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import Container from "@/components/ui/Container";

import { productService } from "@/services/product.service";

import type { Product } from "@/types/product";

interface ProductDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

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

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { id } = await params;

  const productId = Number(id);

  if (!Number.isInteger(productId) || productId <= 0) {
    return {
      title: "Product Not Found | Vrinda AI Labs",
      description:
        "The requested product could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  try {
    const response = await productService.getById(productId);

    const product = response.data;

    if (!product || !product.active) {
      return {
        title: "Product Not Found | Vrinda AI Labs",
        description:
          "The requested product could not be found.",
        robots: {
          index: false,
          follow: false,
        },
      };
    }

    const title = `${product.name} | Vrinda AI Labs`;
    const description = product.shortDescription;

    return {
      title,
      description,
      alternates: {
        canonical: `/products/${product.id}`,
      },
      openGraph: {
        type: "website",
        title,
        description,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  } catch (error) {
    console.error(
      "Failed to generate product metadata:",
      error
    );

    return {
      title: "Product Not Found | Vrinda AI Labs",
      description:
        "The requested product could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;

  const productId = Number(id);

  if (!Number.isInteger(productId) || productId <= 0) {
    notFound();
  }

  let product: Product | null = null;

  try {
    const response = await productService.getById(productId);

    if (response.data?.active) {
      product = response.data;
    }
  } catch (error) {
    console.error(
      "Failed to load product:",
      error
    );
  }

  if (!product) {
    notFound();
  }

  const imageUrl = product.imageUrl
    ? getImageUrl(product.imageUrl)
    : "";

  return (
    <main className="min-h-screen bg-white">
      {/* =========================
          HERO
      ========================== */}

      <section
        className="bg-slate-50 py-20"
        aria-labelledby="product-detail-title"
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Product Information */}

            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                Product
              </p>

              <h1
                id="product-detail-title"
                className="mt-4 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl"
              >
                {product.name}
              </h1>

              <p className="mt-6 text-xl leading-8 text-gray-600">
                {product.shortDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  Talk to Us
                </Link>

                <Link
                  href="/products"
                  className="inline-flex rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  All Products
                </Link>
              </div>
            </div>

            {/* Product Image */}

            {imageUrl ? (
              <div className="relative h-[320px] overflow-hidden rounded-2xl bg-slate-100 shadow-lg md:h-[450px]">
                <Image
                  src={imageUrl}
                  alt={`${product.name} product`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <div
                className="flex h-[320px] items-center justify-center rounded-2xl bg-blue-50 md:h-[450px]"
                aria-hidden="true"
              >
                <span className="text-8xl font-bold text-blue-600">
                  {product.name
                    .charAt(0)
                    .toUpperCase()}
                </span>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* =========================
          DESCRIPTION
      ========================== */}

      <section
        className="py-20"
        aria-labelledby="product-description-title"
      >
        <Container>
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              About the Product
            </p>

            <h2
              id="product-description-title"
              className="mt-3 text-3xl font-bold text-slate-900"
            >
              About {product.name}
            </h2>

            <div className="mt-8 whitespace-pre-line text-lg leading-8 text-gray-600">
              {product.description}
            </div>

            {/* CTA */}

            <div className="mt-12 rounded-2xl bg-slate-900 p-8 md:p-10">
              <h3 className="text-2xl font-bold text-white">
                Interested in {product.name}?
              </h3>

              <p className="mt-3 max-w-2xl leading-7 text-slate-300">
                Talk with our team to understand how
                this product can support your business
                and technology requirements.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}