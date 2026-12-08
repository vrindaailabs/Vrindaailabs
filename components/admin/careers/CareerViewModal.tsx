"use client";

import { useEffect, useState, type FormEvent } from "react";
import HrNotes from "./HrNotes";
import { careerService } from "@/services/career.service";

import type {
  CareerApplication,
} from "@/types/career";

interface CareerViewModalProps {
  open: boolean;

  application: CareerApplication | null;

  onClose: () => void;
  onUpdated?: () => void;
}

export default function CareerViewModal({
  open,
  application,
  onClose,
  onUpdated,
}: CareerViewModalProps) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    fullName: application?.fullName ?? "",
    email: application?.email ?? "",
    phoneNumber: application?.phoneNumber ?? "",
    jobTitle: application?.jobTitle ?? "",
    experience: application?.experience ?? "",
    currentCompany: application?.currentCompany ?? "",
    currentCTC: application?.currentCTC ?? "",
    expectedCTC: application?.expectedCTC ?? "",
    noticePeriod: application?.noticePeriod ?? "",
    coverLetter: application?.coverLetter ?? "",
  });

  useEffect(() => {
    setEditing(false);
    setForm({
      fullName: application?.fullName ?? "",
      email: application?.email ?? "",
      phoneNumber: application?.phoneNumber ?? "",
      jobTitle: application?.jobTitle ?? "",
      experience: application?.experience ?? "",
      currentCompany: application?.currentCompany ?? "",
      currentCTC: application?.currentCTC ?? "",
      expectedCTC: application?.expectedCTC ?? "",
      noticePeriod: application?.noticePeriod ?? "",
      coverLetter: application?.coverLetter ?? "",
    });
  }, [application]);

  function change(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function saveCandidate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!application) return;
    setSaving(true);
    setError("");
    try {
      await careerService.updateApplication(application.id, {
        ...form,
        coverLetter: form.coverLetter || null,
      });
      setEditing(false);
      onUpdated?.();
    } catch (saveError) {
      console.error("Candidate update failed", saveError);
      setError("Unable to save candidate details. Please check the fields and try again.");
    } finally {
      setSaving(false);
    }
  }

  if (!open || !application) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b p-6">
          <h2 className="text-2xl font-bold">
            Candidate Details
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-3 py-1 text-2xl text-gray-500 hover:bg-gray-100 hover:text-gray-800"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="flex justify-end gap-2 border-b px-6 py-3">
          {!editing ? (
            <button type="button" onClick={() => setEditing(true)}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white">Edit Candidate</button>
          ) : (
            <button type="button" onClick={() => setEditing(false)}
              className="rounded-lg border px-4 py-2 text-sm">Cancel Edit</button>
          )}
        </div>

        <div className="overflow-y-auto">
          {editing ? (
            <form onSubmit={saveCandidate} className="grid grid-cols-1 gap-4 p-6 md:grid-cols-2">
              {([
                ["fullName","Full Name"],["email","Email"],["phoneNumber","Phone"],
                ["jobTitle","Job Title"],["experience","Experience"],["currentCompany","Current Company"],
                ["currentCTC","Current CTC"],["expectedCTC","Expected CTC"],["noticePeriod","Notice Period"]
              ] as const).map(([field,label]) => (
                <label key={field} className="text-sm font-medium text-slate-700">
                  {label}
                  <input required value={form[field]} onChange={(e) => change(field,e.target.value)}
                    className="mt-1 w-full rounded-lg border px-3 py-2 font-normal" />
                </label>
              ))}
              <label className="md:col-span-2 text-sm font-medium text-slate-700">
                Cover Letter
                <textarea value={form.coverLetter} onChange={(e) => change("coverLetter",e.target.value)}
                  rows={4} className="mt-1 w-full rounded-lg border px-3 py-2 font-normal" />
              </label>
              {error && <p className="md:col-span-2 text-sm text-red-600">{error}</p>}
              <div className="md:col-span-2 flex justify-end">
                <button disabled={saving} type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-2 text-white disabled:opacity-50">
                  {saving ? "Saving..." : "Save Candidate Details"}
                </button>
              </div>
            </form>
          ) : (
          <>
          {/* Candidate Details */}
          <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">

            <Field
              label="Full Name"
              value={application.fullName}
            />

            <Field
              label="Email"
              value={application.email}
            />

            <Field
              label="Phone"
              value={application.phoneNumber}
            />

            <Field
              label="Job Title"
              value={application.jobTitle}
            />

            <Field
              label="Experience"
              value={application.experience}
            />

            <Field
              label="Status"
              value={application.candidateStatus}
            />

            <Field
              label="Current Company"
              value={application.currentCompany}
            />

            <Field
              label="Current CTC"
              value={application.currentCTC}
            />

            <Field
              label="Expected CTC"
              value={application.expectedCTC}
            />

            <Field
              label="Notice Period"
              value={application.noticePeriod}
            />

            <Field
              label="Applied Date"
              value={new Date(
                application.appliedAt
              ).toLocaleString()}
            />

            <Field
              label="Resume"
              value={application.resumeFileName}
            />
          </div>

          {/* Cover Letter */}
          {application.coverLetter && (
            <div className="border-t p-6">
              <p className="text-sm text-gray-500">
                Cover Letter
              </p>

              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-800">
                {application.coverLetter}
              </p>
            </div>
          )}

          {/* HR Notes */}
          <HrNotes
            applicationId={application.id}
            allowDelete={false}
          />
          </>
          )}
        </div>

        {/* Footer */}
        <div className="flex shrink-0 justify-end border-t bg-white p-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

interface FieldProps {
  label: string;

  value: string | null | undefined;
}

function Field({
  label,
  value,
}: FieldProps) {
  return (
    <div>
      <p className="text-sm text-gray-500">
        {label}
      </p>

      <p className="mt-1 font-semibold text-slate-900">
        {value || "-"}
      </p>
    </div>
  );
}