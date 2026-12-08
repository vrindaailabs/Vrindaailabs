"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { careerService } from "@/services/career.service";
import { interviewService } from "@/services/interview.service";
import type { CareerApplication } from "@/types/career";
import type {
  CreateInterviewRequest, Interview, InterviewFeedbackRequest,
  InterviewMode, InterviewRecommendation, InterviewRound, InterviewStatus,
  Interviewer, UpdateInterviewRequest,
} from "@/types/interview";

type FormState = {
  candidateId: string; interviewerId: string; round: InterviewRound;
  mode: InterviewMode; scheduledAt: string; durationMinutes: number;
  meetingLink: string; location: string; hrNotes: string;
};

const blankForm: FormState = {
  candidateId: "", interviewerId: "", round: "TECHNICAL", mode: "ONLINE",
  scheduledAt: "", durationMinutes: 60, meetingLink: "", location: "", hrNotes: "",
};

function errorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: string; detail?: string } | undefined;
    return data?.message || data?.detail || error.message;
  }
  return error instanceof Error ? error.message : "Something went wrong.";
}

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

function toLocalDateTime(value: string) {
  const date = new Date(value);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

function statusClass(status: InterviewStatus) {
  if (status === "COMPLETED") return "bg-green-100 text-green-700";
  if (status === "CANCELLED") return "bg-red-100 text-red-700";
  return "bg-blue-100 text-blue-700";
}

export default function HRInterviewsPage() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [candidates, setCandidates] = useState<CareerApplication[]>([]);
  const [interviewers, setInterviewers] = useState<Interviewer[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<InterviewStatus | "ALL">("ALL");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Interview | null>(null);
  const [form, setForm] = useState<FormState>(blankForm);
  const [feedbackTarget, setFeedbackTarget] = useState<Interview | null>(null);
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(4);
  const [recommendation, setRecommendation] = useState<InterviewRecommendation>("YES");

  const loadData = useCallback(async () => {
    setError("");
    const [interviewData, candidateResponse, interviewerData] = await Promise.all([
      interviewService.getAll(),
      careerService.getAllApplications(),
      interviewService.getInterviewers(),
    ]);
    setInterviews(interviewData);
    setCandidates(candidateResponse.data);
    setInterviewers(interviewerData);
  }, []);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [interviewData, candidateResponse, interviewerData] = await Promise.all([
          interviewService.getAll(), careerService.getAllApplications(), interviewService.getInterviewers(),
        ]);
        if (!active) return;
        setInterviews(interviewData);
        setCandidates(candidateResponse.data);
        setInterviewers(interviewerData);
      } catch (err) {
        if (active) setError(errorMessage(err));
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => interviews.filter((item) => {
    const q = search.trim().toLowerCase();
    const matches = !q || [item.candidateName, item.candidateEmail, item.jobTitle, item.interviewerName].some((v) => v.toLowerCase().includes(q));
    return matches && (statusFilter === "ALL" || item.status === statusFilter);
  }), [interviews, search, statusFilter]);

  function openCreate() {
    setEditing(null);
    setForm({ ...blankForm, scheduledAt: toLocalDateTime(new Date(Date.now() + 86400000).toISOString()), candidateId: candidates[0] ? String(candidates[0].id) : "", interviewerId: interviewers[0] ? String(interviewers[0].id) : "" });
    setFormOpen(true);
    setError("");
    setNotice("");
  }

  function openEdit(item: Interview) {
    setEditing(item);
    setForm({
      candidateId: String(item.candidateId), interviewerId: String(item.interviewerId),
      round: item.round, mode: item.mode, scheduledAt: toLocalDateTime(item.scheduledAt),
      durationMinutes: item.durationMinutes, meetingLink: item.meetingLink || "",
      location: item.location || "", hrNotes: item.hrNotes || "",
    });
    setFormOpen(true);
    setError("");
    setNotice("");
  }

  async function submitInterview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError(""); setNotice("");
    try {
      const common = {
        interviewerId: Number(form.interviewerId), round: form.round, mode: form.mode,
        scheduledAt: form.scheduledAt, durationMinutes: Number(form.durationMinutes),
        meetingLink: form.meetingLink.trim() || null, location: form.location.trim() || null,
        hrNotes: form.hrNotes.trim() || null,
      };
      if (editing) {
        await interviewService.update(editing.id, common as UpdateInterviewRequest);
        setNotice("Interview updated successfully.");
      } else {
        await interviewService.create({ ...common, candidateId: Number(form.candidateId) } as CreateInterviewRequest);
        setNotice("Interview scheduled successfully.");
      }
      setFormOpen(false);
      await loadData();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  async function runAction(id: number, action: "cancel" | "complete") {
    const message = action === "cancel" ? "Cancel this scheduled interview?" : "Mark this interview as completed?";
    if (!window.confirm(message)) return;
    setBusy(true); setError(""); setNotice("");
    try {
      if (action === "cancel") await interviewService.cancel(id);
      else await interviewService.complete(id);
      setNotice(action === "cancel" ? "Interview cancelled." : "Interview marked completed.");
      await loadData();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  async function submitFeedback(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!feedbackTarget) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const request: InterviewFeedbackRequest = { feedback: feedback.trim(), rating, recommendation };
      await interviewService.saveFeedback(feedbackTarget.id, request);
      setFeedbackTarget(null); setFeedback("");
      setNotice("Interview feedback saved successfully.");
      await loadData();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  const counts = {
    total: interviews.length,
    scheduled: interviews.filter((i) => i.status === "SCHEDULED").length,
    completed: interviews.filter((i) => i.status === "COMPLETED").length,
    cancelled: interviews.filter((i) => i.status === "CANCELLED").length,
  };

  if (loading) return <div className="flex min-h-[50vh] items-center justify-center font-semibold text-slate-600">Loading interviews...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div><h1 className="text-3xl font-bold text-slate-900">Interview Management</h1><p className="mt-2 text-gray-500">Schedule interviews, manage interview rounds and record feedback.</p></div>
        <button onClick={openCreate} disabled={!candidates.length || !interviewers.length} className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50">+ Schedule Interview</button>
      </div>

      {error && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">{error}</div>}
      {notice && <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-green-700">{notice}</div>}
      {(!candidates.length || !interviewers.length) && <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-800">{!candidates.length ? "No candidate applications are available. Add a candidate before scheduling." : "No enabled HR/Admin interviewers are available."}</div>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[["Total Interviews", counts.total], ["Scheduled", counts.scheduled], ["Completed", counts.completed], ["Cancelled", counts.cancelled]].map(([label, value]) => (
          <div key={label} className="rounded-xl border bg-white p-5 shadow-sm"><p className="text-sm text-gray-500">{label}</p><p className="mt-2 text-3xl font-bold text-slate-900">{value}</p></div>
        ))}
      </div>

      <section className="rounded-xl border bg-white p-4 shadow-sm">
        <div className="mb-4 flex flex-col gap-3 md:flex-row">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search candidate, job or interviewer..." className="min-w-0 flex-1 rounded-lg border px-4 py-2" />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as InterviewStatus | "ALL")} className="rounded-lg border px-4 py-2">
            <option value="ALL">All statuses</option><option value="SCHEDULED">Scheduled</option><option value="COMPLETED">Completed</option><option value="CANCELLED">Cancelled</option>
          </select>
          <button onClick={() => void loadData().catch((err) => setError(errorMessage(err)))} className="rounded-lg border px-4 py-2 hover:bg-gray-50">Refresh</button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600"><tr><th className="px-4 py-3">Candidate</th><th className="px-4 py-3">Position / Round</th><th className="px-4 py-3">Interviewer</th><th className="px-4 py-3">Schedule</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Feedback</th><th className="px-4 py-3">Actions</th></tr></thead>
            <tbody>
              {filtered.map((item) => <tr key={item.id} className="border-t align-top hover:bg-gray-50">
                <td className="px-4 py-4"><p className="font-semibold text-slate-900">{item.candidateName}</p><p className="text-gray-500">{item.candidateEmail}</p></td>
                <td className="px-4 py-4"><p>{item.jobTitle}</p><p className="text-gray-500">{item.round} · {item.mode}</p></td>
                <td className="px-4 py-4"><p>{item.interviewerName}</p><p className="text-gray-500">{item.interviewerEmail}</p></td>
                <td className="px-4 py-4 whitespace-nowrap"><p>{formatDate(item.scheduledAt)}</p><p className="text-gray-500">{item.durationMinutes} minutes</p></td>
                <td className="px-4 py-4"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass(item.status)}`}>{item.status}</span></td>
                <td className="px-4 py-4">{item.rating ? <><p className="font-semibold">{item.rating}/5 · {item.recommendation}</p><p className="max-w-xs text-gray-500 line-clamp-2">{item.feedback}</p></> : <span className="text-gray-400">Not submitted</span>}</td>
                <td className="px-4 py-4"><div className="flex min-w-32 flex-col items-start gap-2">
                  {item.status === "SCHEDULED" && <><button disabled={busy} onClick={() => openEdit(item)} className="text-blue-700 hover:underline">Edit / Reschedule</button><button disabled={busy} onClick={() => void runAction(item.id, "complete")} className="text-green-700 hover:underline">Mark completed</button><button disabled={busy} onClick={() => void runAction(item.id, "cancel")} className="text-red-700 hover:underline">Cancel</button></>}
                  {item.status === "COMPLETED" && <button onClick={() => { setFeedbackTarget(item); setFeedback(item.feedback || ""); setRating(item.rating || 4); setRecommendation(item.recommendation || "YES"); }} className="text-blue-700 hover:underline">{item.feedback ? "Edit feedback" : "Add feedback"}</button>}
                  {item.status === "CANCELLED" && <span className="text-gray-400">No actions</span>}
                </div></td>
              </tr>)}
              {filtered.length === 0 && <tr><td colSpan={7} className="px-4 py-12 text-center text-gray-500">No interviews match your filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {formOpen && <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
        <form onSubmit={submitInterview} className="my-8 max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
          <div className="flex items-center justify-between"><h2 className="text-xl font-bold">{editing ? "Reschedule Interview" : "Schedule Interview"}</h2><button type="button" onClick={() => setFormOpen(false)} className="text-2xl text-gray-500">×</button></div>
          {!editing && <label className="block text-sm font-medium">Candidate<select required value={form.candidateId} onChange={(e) => setForm({ ...form, candidateId: e.target.value })} className="mt-1 w-full rounded-lg border p-2"><option value="">Select candidate</option>{candidates.map((c) => <option key={c.id} value={c.id}>{c.fullName} — {c.jobTitle} ({c.email})</option>)}</select></label>}
          <label className="block text-sm font-medium">Interviewer<select required value={form.interviewerId} onChange={(e) => setForm({ ...form, interviewerId: e.target.value })} className="mt-1 w-full rounded-lg border p-2"><option value="">Select interviewer</option>{interviewers.map((u) => <option key={u.id} value={u.id}>{u.fullName} ({u.role}) — {u.email}</option>)}</select></label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">Round<select value={form.round} onChange={(e) => setForm({ ...form, round: e.target.value as InterviewRound })} className="mt-1 w-full rounded-lg border p-2"><option>TECHNICAL</option><option>MANAGERIAL</option><option>HR</option></select></label>
            <label className="block text-sm font-medium">Mode<select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value as InterviewMode })} className="mt-1 w-full rounded-lg border p-2"><option>ONLINE</option><option>ONSITE</option><option>TELEPHONIC</option></select></label>
            <label className="block text-sm font-medium">Date and time<input required type="datetime-local" value={form.scheduledAt} min={toLocalDateTime(new Date().toISOString())} onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })} className="mt-1 w-full rounded-lg border p-2" /></label>
            <label className="block text-sm font-medium">Duration (minutes)<input required type="number" min={15} max={480} step={1} value={form.durationMinutes} onChange={(e) => setForm({ ...form, durationMinutes: Number(e.target.value) })} className="mt-1 w-full rounded-lg border p-2" /></label>
          </div>
          <label className="block text-sm font-medium">Meeting link (optional)<input maxLength={1000} value={form.meetingLink} onChange={(e) => setForm({ ...form, meetingLink: e.target.value })} className="mt-1 w-full rounded-lg border p-2" /></label>
          <label className="block text-sm font-medium">Location (optional)<input maxLength={500} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="mt-1 w-full rounded-lg border p-2" /></label>
          <label className="block text-sm font-medium">HR notes (optional)<textarea maxLength={2000} rows={3} value={form.hrNotes} onChange={(e) => setForm({ ...form, hrNotes: e.target.value })} className="mt-1 w-full rounded-lg border p-2" /></label>
          <div className="flex justify-end gap-3"><button type="button" onClick={() => setFormOpen(false)} className="rounded-lg border px-4 py-2">Close</button><button disabled={busy} className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white disabled:opacity-50">{busy ? "Saving..." : editing ? "Save changes" : "Schedule interview"}</button></div>
        </form>
      </div>}

      {feedbackTarget && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <form onSubmit={submitFeedback} className="w-full max-w-xl space-y-4 rounded-2xl bg-white p-6 shadow-xl">
          <div className="flex items-center justify-between"><h2 className="text-xl font-bold">Interview Feedback</h2><button type="button" onClick={() => setFeedbackTarget(null)} className="text-2xl text-gray-500">×</button></div>
          <p className="text-sm text-gray-500">{feedbackTarget.candidateName} · {feedbackTarget.round}</p>
          <label className="block text-sm font-medium">Feedback<textarea required maxLength={5000} minLength={1} rows={5} value={feedback} onChange={(e) => setFeedback(e.target.value)} className="mt-1 w-full rounded-lg border p-3" /></label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">Rating<select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="mt-1 w-full rounded-lg border p-2">{[1,2,3,4,5].map((n) => <option key={n} value={n}>{n} / 5</option>)}</select></label>
            <label className="block text-sm font-medium">Recommendation<select value={recommendation} onChange={(e) => setRecommendation(e.target.value as InterviewRecommendation)} className="mt-1 w-full rounded-lg border p-2"><option value="STRONG_YES">Strong Yes</option><option value="YES">Yes</option><option value="HOLD">Hold</option><option value="NO">No</option></select></label>
          </div>
          <div className="flex justify-end gap-3"><button type="button" onClick={() => setFeedbackTarget(null)} className="rounded-lg border px-4 py-2">Close</button><button disabled={busy || !feedback.trim()} className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white disabled:opacity-50">{busy ? "Saving..." : "Save feedback"}</button></div>
        </form>
      </div>}
    </div>
  );
}
