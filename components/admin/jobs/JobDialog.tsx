
"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import type { Job, JobRequest } from "@/types/job";

interface JobDialogProps {
  open: boolean;
  job?: Job | null;
  onClose: () => void;
  onSubmit: (request: JobRequest) => Promise<void>;
}

interface JobFormProps {
  job?: Job | null;
  onClose: () => void;
  onSubmit: (request: JobRequest) => Promise<void>;
}

const EMPTY_FORM: JobRequest = {
  title: "",
  description: "",
  requirements: "",
  location: "",
  employmentType: "FULL_TIME",
  experience: "",
  salaryRange: "",
};

const inputClass =
  "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const labelClass =
  "mb-1.5 block text-sm font-medium text-slate-700";

function JobForm({
  job,
  onClose,
  onSubmit,
}: JobFormProps) {
  const [form, setForm] = useState<JobRequest>(() =>
    job
      ? {
          title: job.title,
          description: job.description,
          requirements: job.requirements,
          location: job.location,
          employmentType: job.employmentType,
          experience: job.experience,
          salaryRange: job.salaryRange,
        }
      : { ...EMPTY_FORM }
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateField(
    field: keyof JobRequest,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");

    const request: JobRequest = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      requirements: form.requirements.trim(),
      location: form.location.trim(),
      experience: form.experience.trim(),
      salaryRange: form.salaryRange.trim(),
      employmentType: form.employmentType.trim(),
    };

    if (
      !request.title ||
      !request.description ||
      !request.requirements ||
      !request.location ||
      !request.experience ||
      !request.salaryRange ||
      !request.employmentType
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setLoading(true);
      await onSubmit(request);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save job. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="min-h-0 flex-1 overflow-y-auto"
    >
      <div className="space-y-5 p-6">
        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        <div>
          <label className={labelClass}>
            Job Title *
          </label>
          <input
            type="text"
            className={inputClass}
            value={form.title}
            onChange={(event) =>
              updateField("title", event.target.value)
            }
            placeholder="e.g. Automation Test Engineer"
            required
            maxLength={150}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className={labelClass}>
              Location *
            </label>
            <input
              type="text"
              className={inputClass}
              value={form.location}
              onChange={(event) =>
                updateField("location", event.target.value)
              }
              placeholder="Bengaluru, India"
              required
            />
          </div>

          <div>
            <label className={labelClass}>
              Employment Type *
            </label>
            <select
              className={inputClass}
              value={form.employmentType}
              onChange={(event) =>
                updateField("employmentType", event.target.value)
              }
              required
            >
              <option value="FULL_TIME">Full Time</option>
              <option value="PART_TIME">Part Time</option>
              <option value="CONTRACT">Contract</option>
              <option value="INTERNSHIP">Internship</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>
              Experience *
            </label>
            <input
              type="text"
              className={inputClass}
              value={form.experience}
              onChange={(event) =>
                updateField("experience", event.target.value)
              }
              placeholder="2-4 Years"
              required
            />
          </div>

          <div>
            <label className={labelClass}>
              Salary Range *
            </label>
            <input
              type="text"
              className={inputClass}
              value={form.salaryRange}
              onChange={(event) =>
                updateField("salaryRange", event.target.value)
              }
              placeholder="5-10 LPA"
              required
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>
            Job Description *
          </label>
          <textarea
            className={inputClass}
            rows={5}
            value={form.description}
            onChange={(event) =>
              updateField("description", event.target.value)
            }
            placeholder="Describe the role and responsibilities..."
            required
          />
        </div>

        <div>
          <label className={labelClass}>
            Requirements *
          </label>
          <textarea
            className={inputClass}
            rows={4}
            value={form.requirements}
            onChange={(event) =>
              updateField("requirements", event.target.value)
            }
            placeholder="Python, Selenium, Robot Framework, API Testing..."
            required
          />
          <p className="mt-1 text-xs text-slate-500">
            Separate requirements using commas.
          </p>
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t bg-slate-50 p-6">
        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-60"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? "Saving..."
            : job
              ? "Update Job"
              : "Create Job"}
        </button>
      </div>
    </form>
  );
}

export default function JobDialog({
  open,
  job,
  onClose,
  onSubmit,
}: JobDialogProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-xl">
        <div className="flex shrink-0 items-center justify-between border-b bg-white p-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {job ? "Edit Job" : "Create Job"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {job
                ? "Update the job posting details."
                : "Add a new job posting as a draft."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-3 py-1 text-2xl leading-none text-gray-500 hover:bg-gray-100 hover:text-gray-800"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <JobForm
          key={job?.id ?? "new"}
          job={job}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      </div>
    </div>
  );
}
