
"use client";

import { useCallback, useEffect, useState } from "react";

import JobDialog from "@/components/admin/jobs/JobDialog";
import authService from "@/services/auth.service";
import { jobService } from "@/services/job.service";

import type {
  Job,
  JobRequest,
  JobStatus,
} from "@/types/job";

import type { User } from "@/types/user";

type StatusFilter = "ALL" | JobStatus;

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("ALL");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const [actionId, setActionId] = useState<number | null>(null);

  // Load jobs from backend
  const loadJobs = useCallback(async () => {
    try {
      setError("");

      const response = await jobService.getAllJobs();

      setJobs(response);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load jobs."
      );
    }
  }, []);

  // Initial page loading
  useEffect(() => {
    let active = true;

    async function initializePage() {
      try {
        const [jobsResult, userResult] = await Promise.all([
          jobService.getAllJobs(),
          authService.getCurrentUser(),
        ]);

        if (!active) return;

        setJobs(jobsResult);
        setCurrentUser(userResult);
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load Job Management."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    initializePage();

    return () => {
      active = false;
    };
  }, []);

  const isAdmin = currentUser?.role === "ADMIN";

  // Search and status filtering
  const filteredJobs = jobs.filter((job) => {
    const searchValue = search.toLowerCase().trim();

    const matchesSearch =
      !searchValue ||
      job.title.toLowerCase().includes(searchValue) ||
      job.location.toLowerCase().includes(searchValue) ||
      job.employmentType.toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "ALL" ||
      job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Dashboard counts
  const counts = {
    total: jobs.length,
    draft: jobs.filter((job) => job.status === "DRAFT").length,
    published: jobs.filter((job) => job.status === "PUBLISHED").length,
    closed: jobs.filter((job) => job.status === "CLOSED").length,
  };

  // Open create dialog
  function openCreateDialog() {
    setSelectedJob(null);
    setDialogOpen(true);
  }

  // Open edit dialog
  function openEditDialog(job: Job) {
    setSelectedJob(job);
    setDialogOpen(true);
  }

  // Create or update job
  async function handleSaveJob(request: JobRequest) {
    try {
      setError("");

      if (selectedJob) {
        await jobService.updateJob(
          selectedJob.id,
          request
        );
      } else {
        await jobService.createJob(request);
      }

      setDialogOpen(false);
      setSelectedJob(null);

      await loadJobs();
    } catch (err) {
      throw new Error(
        err instanceof Error
          ? err.message
          : "Unable to save job."
      );
    }
  }

  // Publish job
  async function handlePublish(job: Job) {
    if (job.status !== "DRAFT") return;

    const confirmed = window.confirm(
      `Are you sure you want to publish "${job.title}"?`
    );

    if (!confirmed) return;

    try {
      setActionId(job.id);
      setError("");

      await jobService.publishJob(job.id);

      await loadJobs();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to publish job."
      );
    } finally {
      setActionId(null);
    }
  }

  // Close job
  async function handleClose(job: Job) {
    if (job.status !== "PUBLISHED") return;

    const confirmed = window.confirm(
      `Are you sure you want to close "${job.title}"?`
    );

    if (!confirmed) return;

    try {
      setActionId(job.id);
      setError("");

      await jobService.closeJob(job.id);

      await loadJobs();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to close job."
      );
    } finally {
      setActionId(null);
    }
  }

  // Delete job - Admin only
  async function handleDelete(job: Job) {
    if (!isAdmin) return;

    const confirmed = window.confirm(
      `Permanently delete "${job.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setActionId(job.id);
      setError("");

      await jobService.deleteJob(job.id);

      await loadJobs();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete job."
      );
    } finally {
      setActionId(null);
    }
  }

  // Status badge styling
  function statusClass(status: JobStatus) {
    switch (status) {
      case "PUBLISHED":
        return "bg-green-100 text-green-700";

      case "DRAFT":
        return "bg-amber-100 text-amber-700";

      case "CLOSED":
        return "bg-slate-200 text-slate-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  }

  // Date formatting
  function formatDate(date: string | null) {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "—";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  return (
    <div className="space-y-6 p-4 md:p-6">

      {/* Page Heading */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Job Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Create, manage, publish and close job openings.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateDialog}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          + Create Job
        </button>
      </div>

      {/* Error Message */}

      {error && (
        <div
          role="alert"
          className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            className="font-semibold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Statistics */}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          title="Total Jobs"
          value={counts.total}
          color="blue"
        />

        <StatCard
          title="Draft"
          value={counts.draft}
          color="amber"
        />

        <StatCard
          title="Published"
          value={counts.published}
          color="green"
        />

        <StatCard
          title="Closed"
          value={counts.closed}
          color="slate"
        />
      </div>

      {/* Search and Filters */}

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by job title, location or employment type..."
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 lg:max-w-md"
          />

          <div className="flex flex-wrap gap-2">
            {(
              ["ALL", "DRAFT", "PUBLISHED", "CLOSED"] as StatusFilter[]
            ).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  statusFilter === status
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {status === "ALL" ? "All Jobs" : status}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Jobs Table */}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        <div className="flex items-center justify-between border-b p-4">
          <h2 className="font-semibold text-slate-900">
            Job Openings
          </h2>

          <span className="text-sm text-slate-500">
            {filteredJobs.length} jobs
          </span>
        </div>

        {loading ? (
          <div className="p-12 text-center text-sm text-slate-500">
            Loading jobs...
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-medium text-slate-700">
              No jobs found
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Create a job or change your search/filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left text-sm">

              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Job Details</th>
                  <th className="px-5 py-4">Employment</th>
                  <th className="px-5 py-4">Experience</th>
                  <th className="px-5 py-4">Salary</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Created</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {filteredJobs.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50">

                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">
                        {job.title}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {job.location}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        Job ID: #{job.id}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {job.employmentType.replaceAll("_", " ")}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {job.experience}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {job.salaryRange}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass(job.status)}`}
                      >
                        {job.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-slate-500">
                      {formatDate(job.createdAt)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex flex-wrap items-center gap-2">

                        {job.status !== "CLOSED" && (
                          <button
                            type="button"
                            onClick={() => openEditDialog(job)}
                            disabled={actionId === job.id}
                            className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
                          >
                            Edit
                          </button>
                        )}

                        {job.status === "DRAFT" && (
                          <button
                            type="button"
                            onClick={() => handlePublish(job)}
                            disabled={actionId === job.id}
                            className="rounded-md bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700 disabled:opacity-50"
                          >
                            {actionId === job.id
                              ? "Please wait..."
                              : "Publish"}
                          </button>
                        )}

                        {job.status === "PUBLISHED" && (
                          <button
                            type="button"
                            onClick={() => handleClose(job)}
                            disabled={actionId === job.id}
                            className="rounded-md bg-amber-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-600 disabled:opacity-50"
                          >
                            {actionId === job.id
                              ? "Please wait..."
                              : "Close"}
                          </button>
                        )}

                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() => handleDelete(job)}
                            disabled={actionId === job.id}
                            className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                          >
                            Delete
                          </button>
                        )}

                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* Create / Edit Dialog */}

      <JobDialog
        open={dialogOpen}
        job={selectedJob}
        onClose={() => {
          setDialogOpen(false);
          setSelectedJob(null);
        }}
        onSubmit={handleSaveJob}
      />

    </div>
  );
}

// Statistics Card

interface StatCardProps {
  title: string;
  value: number;
  color: "blue" | "amber" | "green" | "slate";
}

function StatCard({
  title,
  value,
  color,
}: StatCardProps) {
  const colors = {
    blue: "bg-blue-50 text-blue-700",
    amber: "bg-amber-50 text-amber-700",
    green: "bg-green-50 text-green-700",
    slate: "bg-slate-100 text-slate-700",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">
        {title}
      </p>

      <p
        className={`mt-2 inline-flex rounded-lg px-3 py-1 text-2xl font-bold ${colors[color]}`}
      >
        {value}
      </p>
    </div>
  );
}
