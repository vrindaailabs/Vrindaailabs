
import api from "@/lib/api/axios";

import type {
  Job,
  JobRequest,
} from "@/types/job";

export const jobService = {
  /**
   * Public: Get all published and active jobs.
   * Backend response: Direct Job[] array.
   */
  async getPublishedJobs(): Promise<Job[]> {
    const response = await api.get<Job[]>("/jobs/published");

    return response.data;
  },

  /**
   * Admin / HR: Get all jobs.
   * Backend response: Direct Job[] array.
   */
  async getAllJobs(): Promise<Job[]> {
    const response = await api.get<Job[]>("/jobs");

    return response.data;
  },

  /**
   * Admin / HR: Get job by ID.
   * Backend response: Direct Job object.
   */
  async getJobById(id: number): Promise<Job> {
    const response = await api.get<Job>(`/jobs/${id}`);

    return response.data;
  },

  /**
   * Admin / HR: Create a new job.
   * Backend response: Direct Job object.
   */
  async createJob(request: JobRequest): Promise<Job> {
    const response = await api.post<Job>("/jobs", request);

    return response.data;
  },

  /**
   * Admin / HR: Update an existing job.
   * Backend response: Direct Job object.
   */
  async updateJob(
    id: number,
    request: JobRequest
  ): Promise<Job> {
    const response = await api.put<Job>(
      `/jobs/${id}`,
      request
    );

    return response.data;
  },

  /**
   * Admin / HR: Publish a job.
   * Backend response: Direct Job object.
   */
  async publishJob(id: number): Promise<Job> {
    const response = await api.patch<Job>(
      `/jobs/${id}/publish`
    );

    return response.data;
  },

  /**
   * Admin / HR: Close a job.
   * Backend response: Direct Job object.
   */
  async closeJob(id: number): Promise<Job> {
    const response = await api.patch<Job>(
      `/jobs/${id}/close`
    );

    return response.data;
  },

  /**
   * Admin only: Delete a job.
   */
  async deleteJob(id: number): Promise<void> {
    await api.delete(`/jobs/${id}`);
  },
};

export default jobService;
