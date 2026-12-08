"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import axios from "axios";
import Link from "next/link";
import { employeeService } from "@/services/employee.service";
import type {
  Employee,
  EmployeeRequest,
  EmploymentStatus,
  EmploymentType,
} from "@/types/employee";

const EMPTY_FORM: EmployeeRequest = {
  employeeCode: "",
  fullName: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  employmentType: "FULL_TIME",
  status: "ACTIVE",
  joiningDate: new Date().toISOString().slice(0, 10),
  location: "",
  managerName: "",
  notes: "",
  userAccountId: null,
};

const statusLabels: Record<EmploymentStatus, string> = {
  ACTIVE: "Active",
  INACTIVE: "Inactive",
  ON_LEAVE: "On Leave",
  RESIGNED: "Resigned",
};

function getError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const body = error.response?.data as { message?: string; detail?: string } | undefined;
    return body?.message || body?.detail || error.message || "Request failed.";
  }
  return error instanceof Error ? error.message : "Something went wrong.";
}

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selected, setSelected] = useState<Employee | null>(null);
  const [form, setForm] = useState<EmployeeRequest>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await employeeService.getAll();
      setEmployees(response.data ?? []);
    } catch (err) {
      setError(getError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadEmployees();
  }, [loadEmployees]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return employees.filter((employee) => {
      const matchesSearch = !q || [
        employee.employeeCode,
        employee.fullName,
        employee.email,
        employee.department,
        employee.designation,
      ].some((value) => value?.toLowerCase().includes(q));
      const matchesStatus = statusFilter === "ALL" || employee.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [employees, search, statusFilter]);

  const counts = useMemo(() => ({
    total: employees.length,
    active: employees.filter((e) => e.status === "ACTIVE").length,
    leave: employees.filter((e) => e.status === "ON_LEAVE").length,
    inactive: employees.filter((e) => e.status === "INACTIVE" || e.status === "RESIGNED").length,
  }), [employees]);

  function openCreate() {
    setSelected(null);
    setForm({ ...EMPTY_FORM, joiningDate: new Date().toISOString().slice(0, 10) });
    setDialogOpen(true);
  }

  function openEdit(employee: Employee) {
    setSelected(employee);
    setForm({
      employeeCode: employee.employeeCode,
      fullName: employee.fullName,
      email: employee.email,
      phone: employee.phone ?? "",
      department: employee.department,
      designation: employee.designation,
      employmentType: employee.employmentType,
      status: employee.status,
      joiningDate: employee.joiningDate,
      location: employee.location ?? "",
      managerName: employee.managerName ?? "",
      notes: employee.notes ?? "",
      userAccountId: employee.userAccountId,
    });
    setDialogOpen(true);
  }

  function setField<K extends keyof EmployeeRequest>(key: K, value: EmployeeRequest[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    const payload: EmployeeRequest = {
      ...form,
      employeeCode: form.employeeCode.trim(),
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone?.trim() || null,
      department: form.department.trim(),
      designation: form.designation.trim(),
      location: form.location?.trim() || null,
      managerName: form.managerName?.trim() || null,
      notes: form.notes?.trim() || null,
    };
    try {
      if (selected) await employeeService.update(selected.id, payload);
      else await employeeService.create(payload);
      setDialogOpen(false);
      setSelected(null);
      await loadEmployees();
    } catch (err) {
      setError(getError(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(employee: Employee) {
    const confirmed = window.confirm(`Delete employee ${employee.fullName} (${employee.employeeCode})? This cannot be undone.`);
    if (!confirmed) return;
    try {
      await employeeService.delete(employee.id);
      await loadEmployees();
    } catch (err) {
      setError(getError(err));
    }
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Employee Management</h1>
          <p className="mt-2 text-gray-500">Manage employee records, departments and employment status.</p>
        </div>
        <button type="button" onClick={openCreate} className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">
          + Add Employee
        </button>
      </div>

      {error && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Employees" value={counts.total} />
        <StatCard label="Active Employees" value={counts.active} />
        <StatCard label="On Leave" value={counts.leave} />
        <StatCard label="Inactive / Resigned" value={counts.inactive} />
      </div>

      <div className="flex flex-col gap-3 rounded-xl border bg-white p-4 shadow-sm sm:flex-row">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, employee ID, email, department..." className="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500" />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-gray-300 px-4 py-3 text-sm">
          <option value="ALL">All statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
          <option value="ON_LEAVE">On Leave</option>
          <option value="RESIGNED">Resigned</option>
        </select>
        <button type="button" onClick={() => { setSearch(""); setStatusFilter("ALL"); }} className="rounded-lg border px-4 py-3 text-sm font-medium hover:bg-gray-50">Clear</button>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div><h2 className="font-semibold text-slate-900">Employee Directory</h2><p className="text-sm text-gray-500">{filtered.length} record(s)</p></div>
          <button type="button" onClick={() => void loadEmployees()} className="rounded-lg border px-3 py-2 text-sm hover:bg-gray-50">Refresh</button>
        </div>
        {loading ? <p className="py-16 text-center text-gray-500">Loading employees...</p> : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-4">Employee</th><th className="px-5 py-4">Department</th><th className="px-5 py-4">Designation</th><th className="px-5 py-4">Employment</th><th className="px-5 py-4">Joining Date</th><th className="px-5 py-4">Status</th><th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((employee) => (
                  <tr key={employee.id} className="border-t hover:bg-slate-50">
                    <td className="px-5 py-4"><Link href={`/admin/employees/${employee.id}`} className="font-semibold text-blue-700 hover:underline">{employee.fullName}</Link><p className="text-xs text-gray-500">{employee.employeeCode} · {employee.email}</p></td>
                    <td className="px-5 py-4">{employee.department}</td>
                    <td className="px-5 py-4">{employee.designation}</td>
                    <td className="px-5 py-4">{employee.employmentType.replaceAll("_", " ")}</td>
                    <td className="whitespace-nowrap px-5 py-4">{new Date(`${employee.joiningDate}T00:00:00`).toLocaleDateString("en-IN")}</td>
                    <td className="px-5 py-4"><StatusPill status={employee.status} /></td>
                    <td className="whitespace-nowrap px-5 py-4 text-right">
                      <button type="button" onClick={() => openEdit(employee)} className="mr-3 font-medium text-blue-700 hover:underline">Edit</button>
                      <button type="button" onClick={() => void handleDelete(employee)} className="font-medium text-red-600 hover:underline">Delete</button>
                    </td>
                  </tr>
                ))}
                {!filtered.length && <tr><td colSpan={7} className="px-5 py-14 text-center text-gray-500">{employees.length ? "No employees match your filters." : "No employee records yet. Add your first employee."}</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {dialogOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/50 p-4 sm:items-center">
          <div className="my-6 w-full max-w-3xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b px-6 py-5">
              <div><h2 className="text-xl font-bold text-slate-900">{selected ? "Edit Employee" : "Add Employee"}</h2><p className="mt-1 text-sm text-gray-500">Employee profile details. Login account linking is optional.</p></div>
              <button type="button" onClick={() => setDialogOpen(false)} className="rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100" aria-label="Close">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Employee ID" required><input required maxLength={40} value={form.employeeCode} onChange={(e) => setField("employeeCode", e.target.value)} className="input" placeholder="VR-EMP-001" /></Field>
                <Field label="Full Name" required><input required maxLength={150} value={form.fullName} onChange={(e) => setField("fullName", e.target.value)} className="input" /></Field>
                <Field label="Work Email" required><input required type="email" maxLength={180} value={form.email} onChange={(e) => setField("email", e.target.value)} className="input" /></Field>
                <Field label="Phone"><input value={form.phone ?? ""} onChange={(e) => setField("phone", e.target.value)} className="input" /></Field>
                <Field label="Department" required><input required value={form.department} onChange={(e) => setField("department", e.target.value)} className="input" placeholder="Engineering" /></Field>
                <Field label="Designation" required><input required value={form.designation} onChange={(e) => setField("designation", e.target.value)} className="input" placeholder="Software Engineer" /></Field>
                <Field label="Employment Type" required><select required value={form.employmentType} onChange={(e) => setField("employmentType", e.target.value as EmploymentType)} className="input"><option value="FULL_TIME">Full Time</option><option value="PART_TIME">Part Time</option><option value="CONTRACT">Contract</option><option value="INTERN">Intern</option><option value="CONSULTANT">Consultant</option></select></Field>
                <Field label="Employment Status" required><select required value={form.status} onChange={(e) => setField("status", e.target.value as EmploymentStatus)} className="input"><option value="ACTIVE">Active</option><option value="INACTIVE">Inactive</option><option value="ON_LEAVE">On Leave</option><option value="RESIGNED">Resigned</option></select></Field>
                <Field label="Joining Date" required><input required type="date" value={form.joiningDate} onChange={(e) => setField("joiningDate", e.target.value)} className="input" /></Field>
                <Field label="Work Location"><input value={form.location ?? ""} onChange={(e) => setField("location", e.target.value)} className="input" placeholder="Bengaluru" /></Field>
                <Field label="Reporting Manager"><input value={form.managerName ?? ""} onChange={(e) => setField("managerName", e.target.value)} className="input" /></Field>
                <Field label="Linked Login User ID (optional)"><input type="number" min="1" value={form.userAccountId ?? ""} onChange={(e) => setField("userAccountId", e.target.value ? Number(e.target.value) : null)} className="input" placeholder="Leave blank if no login" /></Field>
              </div>
              <Field label="Notes"><textarea rows={3} maxLength={2000} value={form.notes ?? ""} onChange={(e) => setField("notes", e.target.value)} className="input" /></Field>
              <div className="flex justify-end gap-3 border-t pt-5">
                <button type="button" onClick={() => setDialogOpen(false)} className="rounded-lg border px-5 py-2.5 font-medium hover:bg-gray-50">Cancel</button>
                <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">{saving ? "Saving..." : selected ? "Save Changes" : "Create Employee"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      <style jsx>{`.input{width:100%;border:1px solid #d1d5db;border-radius:.5rem;padding:.7rem .8rem;font-size:.875rem;outline:none}.input:focus{border-color:#2563eb;box-shadow:0 0 0 2px rgba(37,99,235,.12)}`}</style>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return <div className="rounded-xl border bg-white p-5 shadow-sm"><p className="text-sm text-gray-500">{label}</p><p className="mt-2 text-3xl font-bold text-slate-900">{value}</p></div>;
}

function StatusPill({ status }: { status: EmploymentStatus }) {
  const style: Record<EmploymentStatus, string> = {
    ACTIVE: "bg-emerald-100 text-emerald-700",
    INACTIVE: "bg-slate-100 text-slate-700",
    ON_LEAVE: "bg-amber-100 text-amber-700",
    RESIGNED: "bg-rose-100 text-rose-700",
  };
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${style[status]}`}>{statusLabels[status]}</span>;
}

function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return <label className="block space-y-1.5"><span className="text-sm font-medium text-slate-700">{label}{required ? " *" : ""}</span>{children}</label>;
}
