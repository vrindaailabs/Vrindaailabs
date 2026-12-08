
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import {
  createJobSlug,
  getPublishedJobBySlug,
} from "@/lib/public-jobs";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = await getPublishedJobBySlug(slug);

  if (!job) {
    return { title: "Job Not Found | Vrinda AI Labs" };
  }

  return {
    title: `${job.title} | Vrinda AI Labs Careers`,
    description: job.description,
  };
}

export default async function JobDetailsPage({ params }: Props) {
  const { slug } = await params;
  const job = await getPublishedJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const requirements = job.requirements
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const employmentType = job.employmentType
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  const jobSlug = createJobSlug(job);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-700">
            {employmentType}
          </span>

          <span className="rounded-full bg-green-100 px-4 py-1 text-sm font-semibold text-green-700">
            Currently Hiring
          </span>
        </div>

        <h1 className="mt-6 text-3xl font-bold text-slate-900 sm:text-4xl">
          {job.title}
        </h1>

        <p className="mt-5 text-lg leading-8 text-slate-600">
          {job.description}
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <DetailCard title="Experience" value={job.experience} />
          <DetailCard title="Location" value={job.location} />
          <DetailCard title="Employment" value={employmentType} />
          <DetailCard title="Salary Range" value={job.salaryRange} />
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">
            Required Skills & Qualifications
          </h2>

          {requirements.length > 0 ? (
            <ul className="mt-5 grid list-disc gap-3 pl-6 text-slate-700 sm:grid-cols-2">
              {requirements.map((item, index) => (
                <li key={`${item}-${index}`}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-slate-600">
              Please contact our HR team for more information.
            </p>
          )}
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href={`/careers/apply/${jobSlug}`}
            className="inline-flex rounded-lg bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            Apply Now
          </Link>

          <Link
            href="/careers#open-positions"
            className="inline-flex rounded-lg border border-slate-300 px-8 py-4 font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Back to Careers
          </Link>
        </div>
      </div>
    </section>
  );
}

function DetailCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-slate-50 p-5">
      <h3 className="font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-slate-600">{value || "Not specified"}</p>
    </div>
  );
}
