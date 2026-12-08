"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import { employeeService } from "@/services/employee.service";
import type { Employee, EmploymentStatus } from "@/types/employee";

const statusLabels: Record<EmploymentStatus, string> = {
  ACTIVE: "Active",
  INACTIVE: "Inactive",
  ON_LEAVE: "On Leave",
  RESIGNED: "Resigned",
};

function errorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    const body = error.response?.data as { message?: string; detail?: string } | undefined;
    return body?.message || body?.detail || error.message || "Unable to load employee.";
  }
  return error instanceof Error ? error.message : "Unable to load employee.";
}

function dateLabel(value?: string | null) {
  if (!value) return "Not provided";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  });
}

function dateTimeLabel(value?: string | null) {
  if (!value) return "Not available";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString("en-IN");
}

export default function EmployeeProfilePage() {
  const params = useParams<{ id: string }>();
  const employeeId = Number(params.id);
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadEmployee = useCallback(async () => {
    if (!Number.isInteger(employeeId) || employeeId <= 0) {
      setError("Invalid employee ID.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await employeeService.getById(employeeId);
      setEmployee(response.data ?? null);
      if (!response.data) setError("Employee record was not found.");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [employeeId]);

  useEffect(() => { void loadEmployee(); }, [loadEmployee]);

  if (loading) {
    return <div className="rounded-xl border bg-white p-10 text-center text-slate-500">Loading employee profile...</div>;
  }

  if (error || !employee) {
    return (
      <div className="space-y-5">
        <Link href="/admin/employees" className="text-sm font-semibold text-blue-700 hover:underline">← Back to Employees</Link>
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">{error || "Employee not found."}</div>
        <button onClick={() => void loadEmployee()} className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">Retry</button>
      </div>
    );
  }

  const statusClass: Record<EmploymentStatus, string> = {
    ACTIVE: "bg-emerald-100 text-emerald-800",
    INACTIVE: "bg-slate-100 text-slate-700",
    ON_LEAVE: "bg-amber-100 text-amber-800",
    RESIGNED: "bg-rose-100 text-rose-800",
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/admin/employees" className="text-sm font-semibold text-blue-700 hover:underline">← Back to Employees</Link>
        <button onClick={() => void loadEmployee()} className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">Refresh Profile</button>
      </div>

      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-2xl font-bold text-blue-700">
              {employee.fullName.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase()}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Employee Profile</p>
              <h1 className="mt-1 text-2xl font-bold text-slate-900">{employee.fullName}</h1>
              <p className="mt-1 text-sm text-slate-500">{employee.employeeCode} · {employee.designation}</p>
              <p className="mt-1 text-sm text-slate-600">{employee.email}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${statusClass[employee.status]}`}>{statusLabels[employee.status]}</span>
            <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">{employee.employmentType.replaceAll("_", " ")}</span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <ProfileSection title="Personal & Contact Information">
          <Info label="Full Name" value={employee.fullName} />
          <Info label="Work Email" value={employee.email} />
          <Info label="Phone Number" value={employee.phone} />
          <Info label="Work Location" value={employee.location} />
        </ProfileSection>

        <ProfileSection title="Employment Information">
          <Info label="Employee ID" value={employee.employeeCode} />
          <Info label="Department" value={employee.department} />
          <Info label="Designation" value={employee.designation} />
          <Info label="Employment Type" value={employee.employmentType.replaceAll("_", " ")} />
          <Info label="Employment Status" value={statusLabels[employee.status]} />
          <Info label="Joining Date" value={dateLabel(employee.joiningDate)} />
        </ProfileSection>

        <ProfileSection title="Reporting & Account">
          <Info label="Reporting Manager" value={employee.managerName} />
          <Info label="Linked Login Account" value={employee.userAccountEmail || (employee.userAccountId ? `User ID: ${employee.userAccountId}` : "Not linked")} />
          <Info label="Employee Record Created" value={dateTimeLabel(employee.createdAt)} />
          <Info label="Last Updated" value={dateTimeLabel(employee.updatedAt)} />
        </ProfileSection>

        <ProfileSection title="Notes">
          <p className="whitespace-pre-wrap text-sm leading-6 text-slate-700">{employee.notes?.trim() || "No notes have been added for this employee."}</p>
        </ProfileSection>
      </div>
      <p className="text-xs text-slate-400">Profile data is read from the employee record. To change details, use Edit in the Employee Directory.</p>
    </div>
  );
}

function ProfileSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border bg-white p-5 shadow-sm">
      <h2 className="mb-4 border-b pb-3 text-base font-bold text-slate-900">{title}</h2>
      <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function Info({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-slate-800">{value?.trim() || "Not provided"}</p>
    </div>
  );
}
