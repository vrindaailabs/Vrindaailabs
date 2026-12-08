
import type { ApiResponse } from "@/types/career";

export type JobStatus =
  | "DRAFT"
  | "PUBLISHED"
  | "CLOSED";

export interface Job {
  id: number;
  title: string;
  description: string;
  requirements: string;
  location: string;
  employmentType: string;
  experience: string;
  salaryRange: string;
  status: JobStatus;
  active: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface JobRequest {
  title: string;
  description: string;
  requirements: string;
  location: string;
  employmentType: string;
  experience: string;
  salaryRange: string;
}

export type JobApiResponse = ApiResponse<Job>;

export type JobListApiResponse = ApiResponse<Job[]>;
