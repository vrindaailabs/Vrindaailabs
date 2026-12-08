import BACKEND_URL from "@/lib/backend";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import Container from "@/components/ui/Container";

import { blogService } from "@/services/blog.service";

import type { Blog } from "@/types/blog";

export const metadata: Metadata = {
  title: "AI, Automation & Technology Insights",
  description:
    "Explore insights from Vrinda AI Labs on artificial intelligence, intelligent automation, software development, enterprise technology, and digital transformation.",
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

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default async function BlogsPage() {
  let blogs: Blog[] = [];

  try {
    const response = await blogService.getPublished();

    blogs = response.data;
  } catch (error) {
    console.error("Failed to load published blogs:", error);
  }

  return (
    <main className="min-h-screen bg-white">
      {/* =========================
          HERO
      ========================== */}

      <section
        className="border-b bg-gradient-to-b from-blue-50 via-white to-white"
        aria-labelledby="blogs-page-title"
      >
        <Container>
          <div className="mx-auto max-w-3xl py-20 text-center sm:py-24">
            <p className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 sm:text-sm">
              Vrinda AI Labs
            </p>

            <h1
              id="blogs-page-title"
              className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
            >
              Insights &amp; Ideas
            </h1>

            <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
              Explore our perspectives on artificial
              intelligence, automation, software,
              and digital transformation.
            </p>
          </div>
        </Container>
      </section>

      {/* =========================
          BLOG LIST
      ========================== */}

      <section
        className="py-20 sm:py-24"
        aria-labelledby="blog-list-title"
      >
        <Container>
          <h2 id="blog-list-title" className="sr-only">
            Latest AI and Technology Articles
          </h2>

          {blogs.length === 0 ? (
            <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
              <h2 className="text-2xl font-semibold text-slate-900">
                No articles available
              </h2>

              <p className="mt-4 text-gray-600">
                Check back soon for new insights
                from Vrinda AI Labs.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => {
                const imageUrl = blog.imageUrl
                  ? getImageUrl(blog.imageUrl)
                  : "";

                return (
                  <article
                    key={blog.id}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {/* Image */}

                    <Link
                      href={`/blogs/${blog.id}`}
                      aria-label={`Read ${blog.title}`}
                      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-inset"
                    >
                      {imageUrl ? (
                        <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                          <Image
                            src={imageUrl}
                            alt={blog.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      ) : (
                        <div
                          className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100"
                          aria-hidden="true"
                        >
                          <span className="text-sm font-semibold text-blue-500">
                            Vrinda AI Labs
                          </span>
                        </div>
                      )}
                    </Link>

                    {/* Content */}

                    <div className="flex flex-1 flex-col p-6">
                      <time
                        dateTime={blog.createdAt}
                        className="text-xs font-medium uppercase tracking-wide text-gray-500"
                      >
                        {formatDate(blog.createdAt)}
                      </time>

                      <h2 className="mt-3 text-xl font-bold leading-tight text-slate-900 sm:text-2xl">
                        <Link
                          href={`/blogs/${blog.id}`}
                          className="transition hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                        >
                          {blog.title}
                        </Link>
                      </h2>

                      <p className="mt-4 line-clamp-3 flex-1 text-sm leading-7 text-gray-600 sm:text-base">
                        {blog.shortDescription}
                      </p>

                      <Link
                        href={`/blogs/${blog.id}`}
                        aria-label={`Read article: ${blog.title}`}
                        className="mt-6 inline-flex items-center text-sm font-semibold text-blue-600 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                      >
                        Read Article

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
    </main>
  );
}
