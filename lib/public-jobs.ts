
import { API_BASE_URL } from "@/lib/backend";
import type { Job } from "@/types/job";

export function createJobSlug(job: Job): string {
  const titleSlug = job.title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${titleSlug}-${job.id}`;
}

export function getJobIdFromSlug(slug: string): number | null {
  const match = slug.match(/-(\d+)$/);

  if (!match) return null;

  const id = Number(match[1]);

  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export async function getPublishedJobs(): Promise<Job[]> {
  const response = await fetch(`${API_BASE_URL}/jobs/published`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Unable to load jobs. HTTP ${response.status}`);
  }

  const payload: unknown = await response.json();

  let jobs: Job[];

  if (Array.isArray(payload)) {
    jobs = payload as Job[];
  } else if (
    payload !== null &&
    typeof payload === "object" &&
    "data" in payload &&
    Array.isArray(payload.data)
  ) {
    jobs = payload.data as Job[];
  } else {
    throw new Error("Invalid published jobs API response.");
  }

  return jobs.filter(
    (job) => job.status === "PUBLISHED" && job.active
  );
}

export async function getPublishedJobBySlug(
  slug: string
): Promise<Job | null> {
  const id = getJobIdFromSlug(slug);

  if (!id) return null;

  const jobs = await getPublishedJobs();

  return jobs.find((job) => job.id === id) ?? null;
}
