// "use client";

// import { useEffect, useState } from "react";

// import CareerTable from "@/components/admin/careers/CareerTable";
// import CareerViewModal from "@/components/admin/careers/CareerViewModal";
// import DeleteDialog from "@/components/admin/careers/DeleteDialog";
// import StatusDialog from "@/components/admin/careers/StatusDialog";

// import { careerService } from "@/services/career.service";

// import type {
//   CareerApplication,
//   CandidateStatus,
// } from "@/types/career";

// export default function CareersPage() {
//   const [applications, setApplications] =
//     useState<CareerApplication[]>([]);

//   const [loading, setLoading] =
//     useState(true);

//   const [
//     selectedApplication,
//     setSelectedApplication,
//   ] = useState<CareerApplication | null>(
//     null
//   );

//   const [viewOpen, setViewOpen] =
//     useState(false);

//   const [deleteOpen, setDeleteOpen] =
//     useState(false);

//   const [statusOpen, setStatusOpen] =
//     useState(false);

//   const [
//     statusApplicationId,
//     setStatusApplicationId,
//   ] = useState<number | null>(null);

//   const [statusCurrent, setStatusCurrent] =
//     useState<CandidateStatus>("APPLIED");

//   const [actionLoading, setActionLoading] =
//     useState(false);

//   const [error, setError] =
//     useState<string | null>(null);

//   /**
//    * Load or refresh career applications.
//    * This function is used after delete/status actions.
//    */
//   async function loadApplications() {
//     try {
//       setError(null);

//       const response =
//         await careerService.getAllApplications();

//       setApplications(response.data);
//     } catch (error) {
//       console.error(
//         "Failed to load career applications:",
//         error
//       );

//       setError(
//         "Unable to load career applications."
//       );
//     }
//   }

//   /**
//    * Initial page load.
//    */
//   useEffect(() => {
//     let cancelled = false;

//     async function fetchApplications() {
//       try {
//         const response =
//           await careerService.getAllApplications();

//         if (!cancelled) {
//           setApplications(response.data);
//           setError(null);
//         }
//       } catch (error) {
//         console.error(
//           "Failed to load career applications:",
//           error
//         );

//         if (!cancelled) {
//           setError(
//             "Unable to load career applications."
//           );
//         }
//       } finally {
//         if (!cancelled) {
//           setLoading(false);
//         }
//       }
//     }

//     void fetchApplications();

//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   /**
//    * View application.
//    */
//   async function handleView(id: number) {
//     try {
//       setActionLoading(true);
//       setError(null);

//       const response =
//         await careerService.getApplication(id);

//       setSelectedApplication(response.data);
//       setViewOpen(true);
//     } catch (error) {
//       console.error(
//         "Failed to load application:",
//         error
//       );

//       setError(
//         "Unable to load candidate details."
//       );
//     } finally {
//       setActionLoading(false);
//     }
//   }

//   /**
//    * Download candidate resume.
//    */
//   async function handleResume(id: number) {
//     try {
//       setActionLoading(true);
//       setError(null);

//       const blob =
//         await careerService.downloadResume(id);

//       const url =
//         window.URL.createObjectURL(blob);

//       const link =
//         document.createElement("a");

//       const application =
//         applications.find(
//           (item) => item.id === id
//         );

//       link.href = url;

//       link.download =
//         application?.resumeFileName ||
//         "resume";

//       document.body.appendChild(link);

//       link.click();

//       document.body.removeChild(link);

//       window.URL.revokeObjectURL(url);
//     } catch (error) {
//       console.error(
//         "Failed to download resume:",
//         error
//       );

//       setError(
//         "Unable to download resume."
//       );
//     } finally {
//       setActionLoading(false);
//     }
//   }

//   /**
//    * Open status dialog.
//    */
//   function handleStatus(id: number) {
//     const application =
//       applications.find(
//         (item) => item.id === id
//       );

//     if (!application) {
//       return;
//     }

//     setStatusApplicationId(
//       application.id
//     );

//     setStatusCurrent(
//       application.candidateStatus
//     );

//     setStatusOpen(true);
//   }

//   /**
//    * Refresh applications after status update.
//    */
//   async function handleStatusSuccess() {
//     await loadApplications();
//   }

//   /**
//    * Open delete dialog.
//    */
//   function handleDelete(id: number) {
//     const application =
//       applications.find(
//         (item) => item.id === id
//       );

//     if (!application) {
//       return;
//     }

//     setSelectedApplication(application);

//     setDeleteOpen(true);
//   }

//   /**
//    * Delete selected application.
//    */
//   async function confirmDelete() {
//     if (!selectedApplication) {
//       return;
//     }

//     try {
//       setActionLoading(true);
//       setError(null);

//       await careerService.deleteApplication(
//         selectedApplication.id
//       );

//       setDeleteOpen(false);

//       setSelectedApplication(null);

//       await loadApplications();
//     } catch (error) {
//       console.error(
//         "Failed to delete application:",
//         error
//       );

//       setError(
//         "Unable to delete application."
//       );
//     } finally {
//       setActionLoading(false);
//     }
//   }

//   /**
//    * Initial loading state.
//    */
//   if (loading) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center">
//         <div className="text-gray-500">
//           Loading Career Applications...
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-8 p-8">

//       {/* Header */}
//       <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-900">
//             Career Applications
//           </h1>

//           <p className="mt-2 text-gray-500">
//             Manage candidates, resumes and
//             recruitment status.
//           </p>
//         </div>

//         <div className="rounded-lg bg-slate-100 px-4 py-2">
//           <span className="text-sm text-gray-500">
//             Total Applications
//           </span>

//           <span className="ml-2 font-bold text-slate-900">
//             {applications.length}
//           </span>
//         </div>
//       </div>

//       {/* Error */}
//       {error && (
//         <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
//           {error}
//         </div>
//       )}

//       {/* Action Loading */}
//       {actionLoading && (
//         <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-700">
//           Processing request...
//         </div>
//       )}

//       {/* Applications */}
//       <CareerTable
//         applications={applications}
//         onView={handleView}
//         onResume={handleResume}
//         onStatus={handleStatus}
//         onDelete={handleDelete}
//       />

//       {/* View Modal */}
//       <CareerViewModal
//         open={viewOpen}
//         application={selectedApplication}
//         onClose={() => {
//           setViewOpen(false);
//           setSelectedApplication(null);
//         }}
//       />

//       {/* Status Dialog */}
//       <StatusDialog
//         key={`${statusApplicationId ?? "new"}-${statusCurrent}-${statusOpen}`}
//         open={statusOpen}
//         applicationId={statusApplicationId}
//         currentStatus={statusCurrent}
//         onClose={() => {
//           setStatusOpen(false);
//           setStatusApplicationId(null);
//         }}
//         onSuccess={handleStatusSuccess}
//       />

//       {/* Delete Dialog */}
//       <DeleteDialog
//         open={deleteOpen}
//         loading={actionLoading}
//         onClose={() => {
//           if (actionLoading) {
//             return;
//           }

//           setDeleteOpen(false);
//           setSelectedApplication(null);
//         }}
//         onDelete={confirmDelete}
//       />

//     </div>
//   );
// }



"use client";

import { useEffect, useState } from "react";

import CareerTable from "@/components/admin/careers/CareerTable";
import CareerViewModal from "@/components/admin/careers/CareerViewModal";
import DeleteDialog from "@/components/admin/careers/DeleteDialog";
import StatusDialog from "@/components/admin/careers/StatusDialog";

import { careerService } from "@/services/career.service";

import type {
  CareerApplication,
  CandidateStatus,
} from "@/types/career";

const ITEMS_PER_PAGE = 10;

export default function CareersPage() {
  const [applications, setApplications] =
    useState<CareerApplication[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [
    selectedApplication,
    setSelectedApplication,
  ] = useState<CareerApplication | null>(
    null
  );

  const [viewOpen, setViewOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [statusOpen, setStatusOpen] =
    useState(false);

  const [
    statusApplicationId,
    setStatusApplicationId,
  ] = useState<number | null>(null);

  const [statusCurrent, setStatusCurrent] =
    useState<CandidateStatus>("APPLIED");

  const [actionLoading, setActionLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  /*
   * Search state
   */
  const [search, setSearch] =
    useState("");

  /*
   * Status filter state
   */
  const [statusFilter, setStatusFilter] =
    useState<CandidateStatus | "ALL">("ALL");

  /*
   * Pagination state
   */
  const [currentPage, setCurrentPage] =
    useState(1);

  /**
   * Load or refresh career applications.
   */
  async function loadApplications() {
    try {
      setError(null);

      const response =
        await careerService.getAllApplications();

      setApplications(response.data);
    } catch (error) {
      console.error(
        "Failed to load career applications:",
        error
      );

      setError(
        "Unable to load career applications."
      );
    }
  }

  /**
   * Initial page load.
   */
  useEffect(() => {
    let cancelled = false;

    async function fetchApplications() {
      try {
        const response =
          await careerService.getAllApplications();

        if (!cancelled) {
          setApplications(response.data);
          setError(null);
        }
      } catch (error) {
        console.error(
          "Failed to load career applications:",
          error
        );

        if (!cancelled) {
          setError(
            "Unable to load career applications."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchApplications();

    return () => {
      cancelled = true;
    };
  }, []);

  /**
   * Filter applications by:
   * - Name
   * - Email
   * - Job Title
   * - Candidate Status
   */
  const filteredApplications =
    applications.filter((application) => {
      const searchValue =
        search.toLowerCase().trim();

      const matchesSearch =
        application.fullName
          .toLowerCase()
          .includes(searchValue) ||
        application.email
          .toLowerCase()
          .includes(searchValue) ||
        application.jobTitle
          .toLowerCase()
          .includes(searchValue);

      const matchesStatus =
        statusFilter === "ALL" ||
        application.candidateStatus ===
          statusFilter;

      return matchesSearch && matchesStatus;
    });

  /**
   * Pagination calculations.
   */
  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredApplications.length /
        ITEMS_PER_PAGE
    )
  );

  const safeCurrentPage = Math.min(
    currentPage,
    totalPages
  );

  const startIndex =
    (safeCurrentPage - 1) *
    ITEMS_PER_PAGE;

  const endIndex = Math.min(
    startIndex + ITEMS_PER_PAGE,
    filteredApplications.length
  );

  const paginatedApplications =
    filteredApplications.slice(
      startIndex,
      endIndex
    );

  /**
   * Change search and reset pagination.
   */
  function handleSearchChange(
    value: string
  ) {
    setSearch(value);
    setCurrentPage(1);
  }

  /**
   * Change status filter and reset pagination.
   */
  function handleStatusFilterChange(
    value: CandidateStatus | "ALL"
  ) {
    setStatusFilter(value);
    setCurrentPage(1);
  }

  /**
   * Change page.
   */
  function handlePageChange(
    page: number
  ) {
    if (page < 1 || page > totalPages) {
      return;
    }

    setCurrentPage(page);
  }

  /**
   * View application.
   */
  async function handleView(id: number) {
    try {
      setActionLoading(true);
      setError(null);

      const response =
        await careerService.getApplication(id);

      setSelectedApplication(response.data);
      setViewOpen(true);
    } catch (error) {
      console.error(
        "Failed to load application:",
        error
      );

      setError(
        "Unable to load candidate details."
      );
    } finally {
      setActionLoading(false);
    }
  }

  /**
   * Download candidate resume.
   */
  async function handleResume(id: number) {
    try {
      setActionLoading(true);
      setError(null);

      const blob =
        await careerService.downloadResume(id);

      const url =
        window.URL.createObjectURL(blob);

      const link =
        document.createElement("a");

      const application =
        applications.find(
          (item) => item.id === id
        );

      link.href = url;

      link.download =
        application?.resumeFileName ||
        "resume";

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(
        "Failed to download resume:",
        error
      );

      setError(
        "Unable to download resume."
      );
    } finally {
      setActionLoading(false);
    }
  }

  /**
   * Open status dialog.
   */
  function handleStatus(id: number) {
    const application =
      applications.find(
        (item) => item.id === id
      );

    if (!application) {
      return;
    }

    setStatusApplicationId(
      application.id
    );

    setStatusCurrent(
      application.candidateStatus
    );

    setStatusOpen(true);
  }

  /**
   * Refresh applications after status update.
   */
  async function handleStatusSuccess() {
    await loadApplications();

    setCurrentPage(1);
  }

  /**
   * Open delete dialog.
   */
  function handleDelete(id: number) {
    const application =
      applications.find(
        (item) => item.id === id
      );

    if (!application) {
      return;
    }

    setSelectedApplication(application);

    setDeleteOpen(true);
  }

  /**
   * Delete selected application.
   */
  async function confirmDelete() {
    if (!selectedApplication) {
      return;
    }

    try {
      setActionLoading(true);
      setError(null);

      await careerService.deleteApplication(
        selectedApplication.id
      );

      setDeleteOpen(false);

      setSelectedApplication(null);

      await loadApplications();

      setCurrentPage(1);
    } catch (error) {
      console.error(
        "Failed to delete application:",
        error
      );

      setError(
        "Unable to delete application."
      );
    } finally {
      setActionLoading(false);
    }
  }

  /**
   * Initial loading state.
   */
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-gray-500">
          Loading Career Applications...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-8">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Career Applications
          </h1>

          <p className="mt-2 text-gray-500">
            Manage candidates, resumes and
            recruitment status.
          </p>
        </div>

        <div className="rounded-lg bg-slate-100 px-4 py-2">
          <span className="text-sm text-gray-500">
            Applications
          </span>

          <span className="ml-2 font-bold text-slate-900">
            {filteredApplications.length} /{" "}
            {applications.length}
          </span>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4 rounded-xl border bg-white p-4 md:flex-row md:items-center">

        {/* Search */}
        <div className="flex-1">
          <input
            type="text"
            value={search}
            onChange={(event) =>
              handleSearchChange(
                event.target.value
              )
            }
            placeholder="Search by name, email or job title..."
            className="w-full rounded-lg border px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(event) =>
            handleStatusFilterChange(
              event.target.value as
                | CandidateStatus
                | "ALL"
            )
          }
          className="rounded-lg border px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value="ALL">
            All Statuses
          </option>

          <option value="APPLIED">
            Applied
          </option>

          <option value="SHORTLISTED">
            Shortlisted
          </option>

          <option value="INTERVIEW">
            Interview
          </option>

          <option value="SELECTED">
            Selected
          </option>

          <option value="HIRED">
            Hired
          </option>

          <option value="REJECTED">
            Rejected
          </option>
        </select>

      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {/* Action Loading */}
      {actionLoading && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-700">
          Processing request...
        </div>
      )}

      {/* Applications */}
      <CareerTable
        applications={paginatedApplications}
        onView={handleView}
        onResume={handleResume}
        onStatus={handleStatus}
        onDelete={handleDelete}
      />

      {/* Pagination */}
      {filteredApplications.length > 0 && (
        <div className="flex flex-col items-center justify-between gap-4 rounded-xl border bg-white p-4 md:flex-row">

          {/* Showing Information */}
          <div className="text-sm text-gray-500">
            Showing{" "}

            <span className="font-semibold text-slate-900">
              {startIndex + 1}
            </span>

            {" "}to{" "}

            <span className="font-semibold text-slate-900">
              {endIndex}
            </span>

            {" "}of{" "}

            <span className="font-semibold text-slate-900">
              {filteredApplications.length}
            </span>

            {" "}applications
          </div>

          {/* Pagination Buttons */}
          <div className="flex items-center gap-2">

            <button
              type="button"
              disabled={safeCurrentPage === 1}
              onClick={() =>
                handlePageChange(
                  safeCurrentPage - 1
                )
              }
              className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() =>
                  handlePageChange(page)
                }
                className={`h-10 min-w-10 rounded-lg px-3 text-sm font-medium ${
                  page === safeCurrentPage
                    ? "bg-blue-600 text-white"
                    : "border hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={
                safeCurrentPage === totalPages
              }
              onClick={() =>
                handlePageChange(
                  safeCurrentPage + 1
                )
              }
              className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>

          </div>

        </div>
      )}

      {/* View Modal */}
      <CareerViewModal
        open={viewOpen}
        application={selectedApplication}
        onClose={() => {
          setViewOpen(false);
          setSelectedApplication(null);
        }}
      />

      {/* Status Dialog */}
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

      {/* Delete Dialog */}
      <DeleteDialog
        open={deleteOpen}
        loading={actionLoading}
        onClose={() => {
          if (actionLoading) {
            return;
          }

          setDeleteOpen(false);
          setSelectedApplication(null);
        }}
        onDelete={confirmDelete}
      />

    </div>
  );
}