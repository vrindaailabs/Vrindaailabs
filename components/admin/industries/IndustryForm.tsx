"use client";

import { useState } from "react";

import MediaSelectorDialog from
  "@/components/admin/media/MediaSelectorDialog";

import type {
  Industry,
  IndustryRequest,
} from "@/types/industry";

import type {
  Media,
} from "@/types/media";

import {
  mediaService,
} from "@/services/media.service";

interface IndustryFormProps {
  initialData?: Industry | null;

  onSubmit: (
    request: IndustryRequest
  ) => Promise<void>;

  onCancel: () => void;
}

export default function IndustryForm({
  initialData,
  onSubmit,
  onCancel,
}: IndustryFormProps) {
  const [form, setForm] =
    useState<IndustryRequest>({
      name:
        initialData?.name ?? "",

      shortDescription:
        initialData?.shortDescription ?? "",

      description:
        initialData?.description ?? "",

      imageUrl:
        initialData?.imageUrl ?? "",

      active:
        initialData?.active ?? true,
    });

  const [saving, setSaving] =
    useState(false);

  const [mediaDialogOpen, setMediaDialogOpen] =
    useState(false);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement
    >
  ) {
    const {
      name,
      value,
    } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleActiveChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    setForm((previous) => ({
      ...previous,
      active: event.target.checked,
    }));
  }

  function handleMediaSelect(
    selectedMedia: Media
  ) {
    const imageUrl =
      mediaService.getFileUrl(
        selectedMedia
      );

    setForm((previous) => ({
      ...previous,
      imageUrl,
    }));

    setMediaDialogOpen(false);
  }

  function handleRemoveImage() {
    setForm((previous) => ({
      ...previous,
      imageUrl: "",
    }));
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setSaving(true);

    try {
      await onSubmit(form);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >

        {/* Industry Name */}

        <div>
          <label
            htmlFor="industry-name"
            className="mb-2 block font-medium text-slate-900"
          >
            Industry Name
          </label>

          <input
            id="industry-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            maxLength={200}
            placeholder="Enter industry name"
            disabled={saving}
            className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-gray-100"
          />
        </div>

        {/* Short Description */}

        <div>
          <label
            htmlFor="industry-short-description"
            className="mb-2 block font-medium text-slate-900"
          >
            Short Description
          </label>

          <textarea
            id="industry-short-description"
            name="shortDescription"
            value={form.shortDescription}
            onChange={handleChange}
            required
            maxLength={500}
            rows={3}
            placeholder="Enter a short description for the industry"
            disabled={saving}
            className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-gray-100"
          />

          <p className="mt-1 text-xs text-gray-500">
            {form.shortDescription.length}/500
          </p>
        </div>

        {/* Description */}

        <div>
          <label
            htmlFor="industry-description"
            className="mb-2 block font-medium text-slate-900"
          >
            Description
          </label>

          <textarea
            id="industry-description"
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            rows={7}
            placeholder="Enter detailed industry description"
            disabled={saving}
            className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-gray-100"
          />
        </div>

        {/* Industry Image */}

        <div>
          <label className="mb-2 block font-medium text-slate-900">
            Industry Image
          </label>

          {form.imageUrl ? (
            <div className="rounded-lg border bg-gray-50 p-4">

              <div className="flex items-start gap-4">

                <img
                  src={form.imageUrl}
                  alt={
                    form.name ||
                    "Industry image"
                  }
                  className="h-32 w-32 rounded-lg border object-cover"
                />

                <div className="min-w-0 flex-1">

                  <p className="font-medium text-slate-900">
                    Selected Image
                  </p>

                  <p className="mt-1 break-all text-xs text-gray-500">
                    {form.imageUrl}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">

                    <button
                      type="button"
                      onClick={() =>
                        setMediaDialogOpen(true)
                      }
                      disabled={saving}
                      className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Change Image
                    </button>

                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      disabled={saving}
                      className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Remove
                    </button>

                  </div>

                </div>

              </div>

            </div>
          ) : (
            <button
              type="button"
              onClick={() =>
                setMediaDialogOpen(true)
              }
              disabled={saving}
              className="flex w-full items-center justify-center rounded-lg border-2 border-dashed border-gray-300 px-6 py-10 text-center transition hover:border-blue-500 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <div>

                <p className="font-medium text-slate-900">
                  Choose Industry Image
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Select an image from the Media Library
                  or upload a new image.
                </p>

              </div>
            </button>
          )}
        </div>

        {/* Active */}

        <div className="rounded-lg border bg-gray-50 p-4">

          <label className="flex cursor-pointer items-center gap-3">

            <input
              type="checkbox"
              checked={form.active}
              onChange={handleActiveChange}
              disabled={saving}
              className="h-4 w-4 rounded"
            />

            <span className="font-medium text-slate-900">
              Active
            </span>

          </label>

          <p className="ml-7 mt-1 text-sm text-gray-500">
            Active industries are displayed on the public website.
          </p>

        </div>

        {/* Actions */}

        <div className="flex justify-end gap-3 border-t pt-6">

          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="rounded-lg border px-5 py-3 font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving
              ? "Saving..."
              : initialData
                ? "Update Industry"
                : "Create Industry"}
          </button>

        </div>

      </form>

      {/* Media Selector */}

      <MediaSelectorDialog
        open={mediaDialogOpen}
        onClose={() =>
          setMediaDialogOpen(false)
        }
        onSelect={handleMediaSelect}
        folder="industries"
        title="Select Industry Image"
      />
    </>
  );
}