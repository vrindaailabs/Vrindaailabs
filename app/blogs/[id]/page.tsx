import BACKEND_URL from "@/lib/backend";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Container from "@/components/ui/Container";
import { blogService } from "@/services/blog.service";

import type { Blog } from "@/types/blog";

interface BlogDetailPageProps {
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

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const blogId = Number(id);

  if (!Number.isInteger(blogId) || blogId <= 0) {
    return {
      title: "Blog Not Found | Vrinda AI Labs",
      description: "The requested article could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  try {
    const response = await blogService.getById(blogId);
    const blog = response.data;

    if (!blog || !blog.published) {
      return {
        title: "Blog Not Found | Vrinda AI Labs",
        description: "The requested article could not be found.",
        robots: {
          index: false,
          follow: false,
        },
      };
    }

    const imageUrl = blog.imageUrl
      ? getImageUrl(blog.imageUrl)
      : undefined;

    return {
      title: blog.title,
      description: blog.shortDescription,

      alternates: {
        canonical: `/blogs/${blog.id}`,
      },

      openGraph: {
        type: "article",
        title: blog.title,
        description: blog.shortDescription,
        url: `/blogs/${blog.id}`,
        siteName: "Vrinda AI Labs",
        locale: "en_IN",
        publishedTime: blog.createdAt,
        ...(imageUrl
          ? {
              images: [
                {
                  url: imageUrl,
                  alt: blog.title,
                },
              ],
            }
          : {}),
      },

      twitter: {
        card: imageUrl
          ? "summary_large_image"
          : "summary",
        title: blog.title,
        description: blog.shortDescription,
        ...(imageUrl
          ? {
              images: [imageUrl],
            }
          : {}),
      },
    };
  } catch {
    return {
      title: "Blog Not Found | Vrinda AI Labs",
      description: "The requested article could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }
}

export default async function BlogDetailsPage({
  params,
}: BlogDetailPageProps) {
  const { id } = await params;
  const blogId = Number(id);

  if (!Number.isInteger(blogId) || blogId <= 0) {
    notFound();
  }

  let blog: Blog | null = null;

  try {
    const response = await blogService.getById(blogId);

    if (response.data?.published) {
      blog = response.data;
    }
  } catch (error) {
    console.error("Failed to load blog:", error);
  }

  if (!blog) {
    notFound();
  }

  const imageUrl = blog.imageUrl
    ? getImageUrl(blog.imageUrl)
    : "";

  return (
    <main className="min-h-screen bg-white">
      <article aria-labelledby="blog-title">

        {/* =========================
            ARTICLE HEADER
        ========================== */}

        <header className="border-b bg-gradient-to-b from-blue-50 via-white to-white">
          <Container>
            <div className="mx-auto max-w-4xl py-14 sm:py-20">

              <Link
                href="/blogs"
                className="inline-flex rounded-md text-sm font-semibold text-blue-600 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                ← Back to Insights
              </Link>

              <time
                className="mt-8 block text-xs font-medium uppercase tracking-[0.16em] text-gray-500"
                dateTime={blog.createdAt}
              >
                {formatDate(blog.createdAt)}
              </time>

              <h1
                id="blog-title"
                className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
              >
                {blog.title}
              </h1>

              <p className="mt-6 text-lg leading-8 text-gray-600 sm:text-xl">
                {blog.shortDescription}
              </p>

            </div>
          </Container>
        </header>

        {/* =========================
            FEATURED IMAGE
        ========================== */}

        {imageUrl && (
          <div className="mx-auto max-w-5xl px-6 py-10 sm:py-12">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-slate-100 shadow-lg">

              <Image
                src={imageUrl}
                alt={`${blog.title} - Vrinda AI Labs`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />

            </div>
          </div>
        )}

        {/* =========================
            ARTICLE CONTENT
        ========================== */}

        <section
          aria-labelledby="blog-content-title"
          className="px-6 pb-20 sm:pb-24"
        >
          <div className="mx-auto max-w-3xl">

            <h2
              id="blog-content-title"
              className="sr-only"
            >
              Article content
            </h2>

            <div className="whitespace-pre-wrap text-base leading-8 text-gray-700 sm:text-lg sm:leading-9">
              {blog.content}
            </div>

            {/* Bottom CTA */}

            <div className="mt-14 rounded-2xl bg-slate-900 p-8 sm:p-10">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Interested in AI and automation?
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-slate-300">
                Talk to Vrinda AI Labs about your
                business requirements and explore
                practical technology solutions.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                Talk to Us
              </Link>
            </div>

          </div>
        </section>

      </article>
    </main>
  );
}