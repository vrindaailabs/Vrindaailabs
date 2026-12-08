"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { interviewService } from "@/services/interview.service";
import type { Interview } from "@/types/interview";

function message(error: unknown) {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: string; detail?: string } | undefined;
    return data?.message || data?.detail || (error.response?.status === 403 ? "Your account does not have permission to view interviews." : error.message);
  }
  return error instanceof Error ? error.message : "Unable to load interviews.";
}

export default function AdminInterviewsPage() {
  const [items, setItems] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    interviewService.getAll()
      .then((data) => { if (active) setItems(data); })
      .catch((err) => { if (active) setError(message(err)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold text-slate-900">Interview Overview</h1><p className="mt-2 text-gray-500">Read-only view of interview schedules and submitted feedback.</p></div>
      {error && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>}
      {loading ? <p className="py-16 text-center text-gray-500">Loading interviews...</p> : (
        <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600"><tr><th className="px-4 py-3">Candidate</th><th className="px-4 py-3">Position / Round</th><th className="px-4 py-3">Interviewer</th><th className="px-4 py-3">Schedule</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Feedback</th></tr></thead>
            <tbody>
              {items.map((item) => <tr key={item.id} className="border-t align-top">
                <td className="px-4 py-4"><p className="font-semibold">{item.candidateName}</p><p className="text-gray-500">{item.candidateEmail}</p></td>
                <td className="px-4 py-4">{item.jobTitle}<p className="text-gray-500">{item.round} · {item.mode}</p></td>
                <td className="px-4 py-4">{item.interviewerName}<p className="text-gray-500">{item.interviewerEmail}</p></td>
                <td className="px-4 py-4 whitespace-nowrap">{new Date(item.scheduledAt).toLocaleString("en-IN")}<p className="text-gray-500">{item.durationMinutes} minutes</p></td>
                <td className="px-4 py-4">{item.status}</td>
                <td className="px-4 py-4">{item.rating ? <><p className="font-semibold">{item.rating}/5 · {item.recommendation}</p><p className="max-w-sm whitespace-normal text-gray-600">{item.feedback}</p></> : <span className="text-gray-400">Not submitted</span>}</td>
              </tr>)}
              {!items.length && !error && <tr><td colSpan={6} className="px-4 py-12 text-center text-gray-500">No interviews found.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
