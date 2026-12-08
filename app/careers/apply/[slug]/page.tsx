
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ApplyForm from "@/components/careers/ApplyForm";
import { getPublishedJobBySlug } from "@/lib/public-jobs";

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
    title: `Apply for ${job.title} | Vrinda AI Labs`,
    description: `Apply for the ${job.title} position at Vrinda AI Labs.`,
  };
}

export default async function ApplyPage({ params }: Props) {
  const { slug } = await params;
  const job = await getPublishedJobBySlug(slug);

  if (!job) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <div className="mb-10">
        <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
          Career Application
        </span>

        <h1 className="mt-6 text-3xl font-bold text-slate-900 sm:text-4xl">
          Apply for {job.title}
        </h1>

        <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
          <span>{job.location}</span>
          <span>{job.experience}</span>
          <span>{job.salaryRange}</span>
        </div>

        <p className="mt-4 text-slate-600">
          Complete the form below to apply for this position at Vrinda AI Labs.
        </p>
      </div>

      <ApplyForm jobTitle={job.title} />
    </section>
  );
}
