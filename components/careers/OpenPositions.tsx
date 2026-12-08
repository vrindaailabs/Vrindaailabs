
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import Container from "@/components/ui/Container";
import { jobService } from "@/services/job.service";

import type { Job } from "@/types/job";

function createJobSlug(job: Job): string {
  const titleSlug = job.title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${titleSlug}-${job.id}`;
}

function formatEmploymentType(value: string): string {
  return value
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function OpenPositions() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadPublishedJobs() {
      try {
        const publishedJobs = await jobService.getPublishedJobs();

        if (active) {
          setJobs(
            publishedJobs.filter(
              (job) => job.status === "PUBLISHED" && job.active
            )
          );
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load current openings."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadPublishedJobs();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="open-positions"
      aria-labelledby="open-positions-title"
      className="bg-white py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-blue-700">
            Open Positions
          </span>

          <h2
            id="open-positions-title"
            className="mt-6 text-4xl font-bold text-slate-900"
          >
            Join Our Growing Team
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            We are building a team focused on practical AI, intelligent
            automation, and modern software solutions that solve real business
            problems.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          {loading && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
              <p className="text-slate-600">
                Loading current openings...
              </p>
            </div>
          )}

          {!loading && error && (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center"
            >
              <h3 className="text-xl font-bold text-red-800">
                Unable to Load Openings
              </h3>
              <p className="mt-3 text-sm text-red-700">
                {error}
              </p>
            </div>
          )}

          {!loading && !error && jobs.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center sm:p-10">
              <h3 className="text-2xl font-bold text-slate-900">
                No Current Openings
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                We do not have any active positions available at the moment.
                Please check back later for new opportunities with Vrinda AI
                Labs.
              </p>
            </div>
          )}

          {!loading && !error && jobs.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              {jobs.map((job) => (
                <article
                  key={job.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {formatEmploymentType(job.employmentType)}
                    </span>

                    <span className="text-xs text-slate-500">
                      {job.experience}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    {job.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 leading-7 text-slate-600">
                    {job.description}
                  </p>

                  <div className="mt-5 space-y-2 text-sm text-slate-600">
                    <p>
                      <span className="font-semibold text-slate-800">
                        Location:
                      </span>{" "}
                      {job.location}
                    </p>

                    <p>
                      <span className="font-semibold text-slate-800">
                        Salary:
                      </span>{" "}
                      {job.salaryRange}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-wrap gap-3 pt-7">
                    <Link
                      href={`/jobs/${createJobSlug(job)}`}
                      className="inline-flex rounded-lg border border-blue-600 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                    >
                      View Details
                    </Link>

                    <Link
                      href={`/careers/apply/${createJobSlug(job)}`}
                      className="inline-flex rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Apply Now
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
