
"use client";

import { useEffect, useState } from "react";

import { dashboardService } from "@/services/dashboard.service";

import type {
  DashboardStatisticsResponse,
  RecentApplicationResponse,
} from "@/types/dashboard";

export default function HRDashboard() {
  const [loading, setLoading] = useState(true);

  const [statistics, setStatistics] =
    useState<DashboardStatisticsResponse | null>(null);

  const [applications, setApplications] =
    useState<RecentApplicationResponse[]>([]);

  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      try {
        const [statsResponse, applicationsResponse] =
          await Promise.all([
            dashboardService.getStatistics(),
            dashboardService.getRecentApplications(),
          ]);

        if (!cancelled) {
          setStatistics(statsResponse.data);
          setApplications(applicationsResponse.data);
        }
      } catch (err) {
        console.error("HR Dashboard loading failed:", err);

        if (!cancelled) {
          setError("Unable to load HR dashboard data.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-lg font-semibold">
          Loading HR Dashboard...
        </p>
      </div>
    );
  }

  const cards = [
    {
      title: "Total Applications",
      value: statistics?.totalApplications ?? 0,
    },
    {
      title: "Applied",
      value: statistics?.applied ?? 0,
    },
    {
      title: "Shortlisted",
      value: statistics?.shortlisted ?? 0,
    },
    {
      title: "Interviews",
      value: statistics?.interview ?? 0,
    },
    {
      title: "Selected",
      value: statistics?.selected ?? 0,
    },
    {
      title: "Hired",
      value: statistics?.hired ?? 0,
    },
    {
      title: "Rejected",
      value: statistics?.rejected ?? 0,
    },
  ];

  return (
    <div className="space-y-8">

      <section>
        <h1 className="text-3xl font-bold text-slate-900">
          HR Dashboard
        </h1>

        <p className="mt-2 text-gray-500">
          Recruitment and candidate management overview.
        </p>
      </section>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      <section>
        <h2 className="mb-5 text-xl font-semibold">
          Recruitment Overview
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border bg-white p-6 shadow-sm"
            >
              <p className="text-sm text-gray-500">
                {card.title}
              </p>

              <h3 className="mt-3 text-3xl font-bold text-slate-900">
                {card.value}
              </h3>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border bg-white p-6 shadow-sm">

        <div className="mb-6">
          <h2 className="text-xl font-semibold">
            Recent Applications
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Latest candidate applications.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">

            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-4 py-3 text-left text-sm">
                  Candidate
                </th>

                <th className="px-4 py-3 text-left text-sm">
                  Email
                </th>

                <th className="px-4 py-3 text-left text-sm">
                  Job Position
                </th>

                <th className="px-4 py-3 text-left text-sm">
                  Status
                </th>

                <th className="px-4 py-3 text-left text-sm">
                  Applied Date
                </th>
              </tr>
            </thead>

            <tbody>
              {applications.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-gray-500"
                  >
                    No applications found.
                  </td>
                </tr>
              ) : (
                applications.map((application) => (
                  <tr
                    key={application.id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="px-4 py-4">
                      {application.fullName}
                    </td>

                    <td className="px-4 py-4">
                      {application.email}
                    </td>

                    <td className="px-4 py-4">
                      {application.jobTitle}
                    </td>

                    <td className="px-4 py-4">
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                        {application.candidateStatus}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      {new Date(
                        application.appliedAt
                      ).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>

      </section>
    </div>
  );
}
