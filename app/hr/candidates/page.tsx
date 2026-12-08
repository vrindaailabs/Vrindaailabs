
"use client";

import { useEffect, useState } from "react";

import CareerTable from "@/components/admin/careers/CareerTable";
import CareerViewModal from "@/components/admin/careers/CareerViewModal";
import StatusDialog from "@/components/admin/careers/StatusDialog";

import { careerService } from "@/services/career.service";

import type {
  CareerApplication,
  CandidateStatus,
} from "@/types/career";

const ITEMS_PER_PAGE = 10;

const statuses: Array<CandidateStatus | "ALL"> = [
  "ALL",
  "APPLIED",
  "SHORTLISTED",
  "INTERVIEW",
  "SELECTED",
  "HIRED",
  "REJECTED",
];

export default function HRCandidatesPage() {
  const [applications, setApplications] = useState<CareerApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<CandidateStatus | "ALL">("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedApplication, setSelectedApplication] =
    useState<CareerApplication | null>(null);
  const [viewOpen, setViewOpen] = useState(false);

  const [statusOpen, setStatusOpen] = useState(false);
  const [statusApplicationId, setStatusApplicationId] =
    useState<number | null>(null);
  const [statusCurrent, setStatusCurrent] =
    useState<CandidateStatus>("APPLIED");

  async function loadApplications() {
    try {
      setError("");
      const response = await careerService.getAllApplications();
      setApplications(response.data);
    } catch (err) {
      console.error("Failed to load candidates:", err);
      setError("Unable to load candidate applications.");
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function fetchApplications() {
      try {
        const response = await careerService.getAllApplications();

        if (!cancelled) {
          setApplications(response.data);
          setError("");
        }
      } catch (err) {
        console.error("Failed to load candidates:", err);

        if (!cancelled) {
          setError("Unable to load candidate applications.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void fetchApplications();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredApplications = applications.filter((application) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      application.fullName.toLowerCase().includes(query) ||
      application.email.toLowerCase().includes(query) ||
      application.jobTitle.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "ALL" ||
      application.candidateStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredApplications.length / ITEMS_PER_PAGE)
  );

  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;

  const paginatedApplications = filteredApplications.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  async function handleView(id: number) {
    try {
      setActionLoading(true);
      setError("");

      const response = await careerService.getApplication(id);
      setSelectedApplication(response.data);
      setViewOpen(true);
    } catch (err) {
      console.error("Failed to load candidate:", err);
      setError("Unable to load candidate details.");
    } finally {
      setActionLoading(false);
    }
  }

  async function handleResume(id: number) {
    try {
      setActionLoading(true);
      setError("");

      const blob = await careerService.downloadResume(id);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      const application = applications.find((item) => item.id === id);

      link.href = url;
      link.download = application?.resumeFileName || "resume";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Resume download failed:", err);
      setError("Unable to download candidate resume.");
    } finally {
      setActionLoading(false);
    }
  }

  function handleStatus(id: number) {
    const application = applications.find((item) => item.id === id);
    if (!application) return;

    setStatusApplicationId(id);
    setStatusCurrent(application.candidateStatus);
    setStatusOpen(true);
  }

  async function handleStatusSuccess() {
    await loadApplications();
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-semibold text-gray-600">
          Loading Candidates...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Candidate Management
          </h1>
          <p className="mt-2 text-gray-500">
            View candidates, download resumes and manage recruitment status.
          </p>
        </div>

        <div className="rounded-lg bg-white px-5 py-3 shadow-sm">
          <p className="text-sm text-gray-500">Total Candidates</p>
          <p className="text-2xl font-bold text-slate-900">
            {applications.length}
          </p>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {actionLoading && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-700">
          Processing request...
        </div>
      )}

      <div className="flex flex-col gap-3 rounded-xl border bg-white p-4 md:flex-row">
        <input
          type="text"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setCurrentPage(1);
          }}
          placeholder="Search by name, email or job title..."
          className="min-w-0 flex-1 rounded-lg border px-4 py-2 outline-none focus:border-blue-500"
        />

        <select
          value={statusFilter}
          onChange={(event) => {
            setStatusFilter(event.target.value as CandidateStatus | "ALL");
            setCurrentPage(1);
          }}
          className="rounded-lg border px-4 py-2"
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status === "ALL" ? "All Statuses" : status}
            </option>
          ))}
        </select>
      </div>

      <CareerTable
        applications={paginatedApplications}
        onView={handleView}
        onResume={handleResume}
        onStatus={handleStatus}
        onDelete={() => undefined}
        showDelete={false}
      />

      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-sm text-gray-500">
          Showing {filteredApplications.length === 0 ? 0 : startIndex + 1}
          {" - "}
          {Math.min(startIndex + ITEMS_PER_PAGE, filteredApplications.length)}
          {" of "}
          {filteredApplications.length} candidates
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            className="rounded-lg border bg-white px-4 py-2 disabled:opacity-40"
          >
            Previous
          </button>

          <span className="px-2 text-sm">
            Page {safePage} of {totalPages}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() =>
              setCurrentPage((page) => Math.min(totalPages, page + 1))
            }
            className="rounded-lg border bg-white px-4 py-2 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      <CareerViewModal
        key={selectedApplication?.id ?? "candidate-modal"}
        open={viewOpen}
        application={selectedApplication}
        onClose={() => {
          setViewOpen(false);
          setSelectedApplication(null);
        }}
        onUpdated={async () => {
          await loadApplications();
          if (selectedApplication) {
            const refreshed = await careerService.getApplication(selectedApplication.id);
            setSelectedApplication(refreshed.data);
          }
        }}
      />

      <StatusDialog
        key={`${statusApplicationId ?? "new"}-${statusCurrent}-${statusOpen}`}
        open={statusOpen}
        applicationId={statusApplicationId}
        currentStatus={statusCurrent}
        onClose={() => {
          setStatusOpen(false);
          setStatusApplicationId(null);
        }}
        onSuccess={handleStatusSuccess}
      />
    </div>
  );
}
