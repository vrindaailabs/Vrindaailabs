"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { dashboardService } from "@/services/dashboard.service";
import { userService } from "@/services/user.service";
import { interviewService } from "@/services/interview.service";
import type { CmsDashboardResponse, DashboardStatisticsResponse, MonthlyApplicationResponse, RecentApplicationResponse, StatusCountResponse } from "@/types/dashboard";
import type { User } from "@/types/user";
import type { Interview } from "@/types/interview";

type DashboardData = {
  statistics: DashboardStatisticsResponse | null;
  cms: CmsDashboardResponse | null;
  recent: RecentApplicationResponse[];
  monthly: MonthlyApplicationResponse[];
  statuses: StatusCountResponse[];
  users: User[];
  interviews: Interview[];
};
const emptyData: DashboardData = { statistics: null, cms: null, recent: [], monthly: [], statuses: [], users: [], interviews: [] };
const statusNames: Record<string, string> = { APPLIED: "Applied", SHORTLISTED: "Shortlisted", INTERVIEW: "Interview", SELECTED: "Selected", HIRED: "Hired", REJECTED: "Rejected" };
const number = (value?: number | null) => (value ?? 0).toLocaleString("en-IN");

function Metric({ title, value, note, color = "blue" }: { title: string; value: number; note?: string; color?: string }) {
  const colors: Record<string, string> = { blue: "border-blue-500", green: "border-emerald-500", violet: "border-violet-500", amber: "border-amber-500", rose: "border-rose-500", slate: "border-slate-500" };
  return <div className={`rounded-xl border border-l-4 ${colors[color] ?? colors.blue} bg-white p-5 shadow-sm`}><p className="text-sm font-medium text-gray-500">{title}</p><p className="mt-2 text-3xl font-bold text-slate-900">{number(value)}</p>{note && <p className="mt-1 text-xs text-gray-500">{note}</p>}</div>;
}
function Heading({ title, description }: { title: string; description?: string }) { return <div className="mb-4"><h2 className="text-lg font-semibold text-slate-900">{title}</h2>{description && <p className="mt-1 text-sm text-gray-500">{description}</p>}</div>; }
function QuickLink({ href, title, description }: { href: string; title: string; description: string }) { return <Link href={href} className="rounded-xl border bg-white p-4 transition hover:border-blue-300 hover:shadow-sm"><p className="font-semibold text-slate-800">{title}</p><p className="mt-1 text-sm text-gray-500">{description}</p><p className="mt-3 text-sm font-medium text-blue-600">Open module →</p></Link>; }

export default function AdminPage() {
  const [data, setData] = useState<DashboardData>(emptyData);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    const results = await Promise.allSettled([
      dashboardService.getStatistics(), dashboardService.getRecentApplications(), dashboardService.getCmsDashboardOverview(),
      dashboardService.getMonthlyApplications(), dashboardService.getStatusCounts(), userService.getAll(), interviewService.getAll(),
    ]);
    const next: DashboardData = { ...emptyData };
    const issues: string[] = [];
    if (results[0].status === "fulfilled") next.statistics = results[0].value.data; else issues.push("Recruitment summary unavailable");
    if (results[1].status === "fulfilled") next.recent = results[1].value.data ?? []; else issues.push("Recent applications unavailable");
    if (results[2].status === "fulfilled") next.cms = results[2].value.data; else issues.push("CMS overview unavailable");
    if (results[3].status === "fulfilled") next.monthly = results[3].value.data ?? []; else issues.push("Monthly recruitment data unavailable");
    if (results[4].status === "fulfilled") next.statuses = results[4].value.data ?? []; else issues.push("Candidate status breakdown unavailable");
    if (results[5].status === "fulfilled") next.users = results[5].value.data ?? []; else issues.push("User statistics unavailable");
    if (results[6].status === "fulfilled") next.interviews = results[6].value ?? []; else issues.push("Interview statistics unavailable");
    setData(next); setWarnings(issues); setUpdatedAt(new Date()); setLoaded(true); setLoading(false);
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);

  const totalUsers = data.users.length;
  const activeUsers = data.users.filter((u) => u.enabled).length;
  const admins = data.users.filter((u) => u.role === "ADMIN").length;
  const hrs = data.users.filter((u) => u.role === "HR").length;
  const scheduled = data.interviews.filter((i) => i.status === "SCHEDULED").length;
  const completed = data.interviews.filter((i) => i.status === "COMPLETED").length;
  const cancelled = data.interviews.filter((i) => i.status === "CANCELLED").length;
  const maxMonthly = Math.max(1, ...data.monthly.map((m) => m.totalApplications));
  const dateLabel = (value: string) => { const d = new Date(value); return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }); };

  if (loading && !loaded) return <div className="flex min-h-[55vh] items-center justify-center"><p className="text-sm font-medium text-gray-500">Loading Admin Dashboard…</p></div>;

  return <div className="space-y-8">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div><p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Vrinda AI Labs</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Admin Dashboard</h1><p className="mt-2 text-sm text-gray-500">Company, people, recruitment and website overview.</p>{updatedAt && <p className="mt-1 text-xs text-gray-400">Last updated: {updatedAt.toLocaleTimeString("en-IN")}</p>}</div>
      <button type="button" onClick={() => void refresh()} disabled={loading} className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-60">{loading ? "Refreshing…" : "Refresh dashboard"}</button>
    </div>
    {warnings.length > 0 && <div role="status" className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"><p className="font-semibold">Some sections could not be refreshed.</p><ul className="mt-1 list-inside list-disc">{warnings.map((w) => <li key={w}>{w}</li>)}</ul></div>}

    <section><Heading title="Company & People" description="Live counts from the existing user management API."/><div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric title="Total Users" value={totalUsers} note="All registered accounts"/><Metric title="Active Users" value={activeUsers} note="Accounts currently enabled" color="green"/><Metric title="Administrators" value={admins} note="ADMIN role accounts" color="violet"/><Metric title="HR Team" value={hrs} note="HR role accounts" color="amber"/></div></section>

    <section><Heading title="Recruitment Overview" description="Candidate pipeline based on current application statuses."/><div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric title="Total Applications" value={data.statistics?.totalApplications ?? 0}/><Metric title="Shortlisted" value={data.statistics?.shortlisted ?? 0} color="violet"/><Metric title="In Interview" value={data.statistics?.interview ?? 0} color="amber"/><Metric title="Hired" value={data.statistics?.hired ?? 0} color="green"/></div>
      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border bg-white p-5 shadow-sm"><Heading title="Candidate Status" description="Applications in each recruitment stage."/>{data.statuses.length === 0 ? <p className="py-6 text-sm text-gray-400">No status data available.</p> : <div className="space-y-4">{data.statuses.map((s) => { const total = data.statistics?.totalApplications ?? 0; const pct = total > 0 ? Math.min(100, s.count / total * 100) : 0; return <div key={s.status}><div className="mb-1 flex justify-between text-sm"><span className="font-medium text-gray-700">{statusNames[s.status] ?? s.status}</span><span className="text-gray-500">{number(s.count)}</span></div><div className="h-2 overflow-hidden rounded-full bg-gray-100"><div className="h-full rounded-full bg-blue-600" style={{ width: `${pct}%` }}/></div></div>; })}</div>}</div>
        <div className="rounded-xl border bg-white p-5 shadow-sm"><Heading title="Monthly Applications" description="Monthly recruitment volume."/>{data.monthly.length === 0 ? <p className="py-6 text-sm text-gray-400">No monthly application data available.</p> : <div className="flex h-52 items-end gap-3 overflow-x-auto pt-4">{data.monthly.map((m) => <div key={m.month} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2"><span className="text-xs font-semibold text-gray-600">{m.totalApplications}</span><div className="flex h-36 w-full items-end rounded-t-md bg-blue-50"><div className="w-full rounded-t-md bg-blue-600" style={{ height: `${Math.max(5, m.totalApplications / maxMonthly * 100)}%` }} title={`${m.month}: ${m.totalApplications}`}/></div><span className="text-[11px] text-gray-500">{m.month.slice(0, 3)}</span></div>)}</div>}</div>
      </div>
    </section>

    <section><Heading title="Interview Overview" description="Schedule and completion counts from the existing interview API."/><div className="grid grid-cols-1 gap-4 sm:grid-cols-3"><Metric title="Scheduled" value={scheduled} note="Pending or upcoming"/><Metric title="Completed" value={completed} note="Marked complete" color="green"/><Metric title="Cancelled" value={cancelled} note="Cancelled records" color="rose"/></div></section>

    <section><Heading title="Website CMS Overview" description="Content and media statistics."/><div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5"><Metric title="Services" value={data.cms?.totalServices ?? 0} note={`${number(data.cms?.activeServices)} active`}/><Metric title="Products" value={data.cms?.totalProducts ?? 0} note={`${number(data.cms?.activeProducts)} active`} color="violet"/><Metric title="Industries" value={data.cms?.totalIndustries ?? 0} note={`${number(data.cms?.activeIndustries)} active`} color="green"/><Metric title="Blogs" value={data.cms?.totalBlogs ?? 0} note={`${number(data.cms?.publishedBlogs)} published`} color="amber"/><Metric title="Media" value={data.cms?.totalMedia ?? 0} note={`${number(data.cms?.activeMedia)} active`} color="slate"/></div></section>

    <section className="rounded-xl border bg-white p-5 shadow-sm"><Heading title="Recent Applications" description="Latest candidate applications received."/><div className="overflow-x-auto"><table className="min-w-full text-left text-sm"><thead className="border-b bg-gray-50 text-xs uppercase tracking-wide text-gray-500"><tr><th className="px-4 py-3">Candidate</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Position</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Applied</th></tr></thead><tbody>{data.recent.length === 0 ? <tr><td colSpan={5} className="px-4 py-10 text-center text-gray-400">No applications found.</td></tr> : data.recent.map((a) => <tr key={a.id} className="border-b last:border-0 hover:bg-gray-50"><td className="px-4 py-3 font-medium text-slate-800">{a.fullName}</td><td className="px-4 py-3 text-gray-600">{a.email}</td><td className="px-4 py-3 text-gray-600">{a.jobTitle}</td><td className="px-4 py-3"><span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">{statusNames[a.candidateStatus] ?? a.candidateStatus}</span></td><td className="whitespace-nowrap px-4 py-3 text-gray-500">{dateLabel(a.appliedAt)}</td></tr>)}</tbody></table></div></section>

    <section><Heading title="Quick Management Access" description="Open existing administration modules."/><div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"><QuickLink href="/admin/users" title="User Management" description="Create, update and manage user accounts."/><QuickLink href="/admin/careers" title="Candidate Management" description="Review applications and recruitment progress."/><QuickLink href="/admin/interviews" title="Interview Overview" description="Review schedules and submitted feedback."/><QuickLink href="/admin/audit" title="Audit Logs" description="Review recorded administrative activity."/></div></section>
  </div>;
}
