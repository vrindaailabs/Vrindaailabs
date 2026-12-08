"use client";

import { useState } from "react";

import MediaSelectorDialog from
  "@/components/admin/media/MediaSelectorDialog";

import type {
  Service,
  ServiceRequest,
} from "@/types/service";

import type {
  Media,
} from "@/types/media";

import {
  mediaService,
} from "@/services/media.service";

interface ServiceFormProps {
  initialData?: Service | null;

  onSubmit: (
    request: ServiceRequest
  ) => Promise<void>;

  onCancel: () => void;
}

export default function ServiceForm({
  initialData,
  onSubmit,
  onCancel,
}: ServiceFormProps) {
  const [form, setForm] =
    useState<ServiceRequest>({
      title:
        initialData?.title ?? "",

      shortDescription:
        initialData?.shortDescription ?? "",

      description:
        initialData?.description ?? "",

      icon:
        initialData?.icon ?? "",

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

        {/* Title */}

        <div>
          <label
            htmlFor="service-title"
            className="mb-2 block font-medium text-slate-900"
          >
            Service Title
          </label>

          <input
            id="service-title"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            maxLength={200}
            placeholder="e.g. AI & Machine Learning"
            className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Short Description */}

        <div>
          <label
            htmlFor="service-short-description"
            className="mb-2 block font-medium text-slate-900"
          >
            Short Description
          </label>

          <textarea
            id="service-short-description"
            name="shortDescription"
            value={form.shortDescription}
            onChange={handleChange}
            required
            maxLength={500}
            rows={3}
            placeholder="Brief description of this service"
            className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <p className="mt-1 text-xs text-gray-500">
            {form.shortDescription.length}/500
          </p>
        </div>

        {/* Description */}

        <div>
          <label
            htmlFor="service-description"
            className="mb-2 block font-medium text-slate-900"
          >
            Description
          </label>

          <textarea
            id="service-description"
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            rows={7}
            placeholder="Describe this service in detail"
            className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Icon */}

        <div>
          <label
            htmlFor="service-icon"
            className="mb-2 block font-medium text-slate-900"
          >
            Icon
          </label>

          <input
            id="service-icon"
            name="icon"
            value={form.icon}
            onChange={handleChange}
            maxLength={100}
            placeholder="e.g. 🤖"
            className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <p className="mt-1 text-xs text-gray-500">
            You can use an emoji or icon identifier.
          </p>
        </div>

        {/* Image */}

        <div>
          <label className="mb-2 block font-medium text-slate-900">
            Service Image
          </label>

          {form.imageUrl ? (
            <div className="rounded-lg border bg-gray-50 p-4">

              <div className="flex items-start gap-4">

                <img
                  src={form.imageUrl}
                  alt={
                    form.title ||
                    "Service image"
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
                  Choose Service Image
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Select an existing image or upload a new image.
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
            Active services are displayed on the public website.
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
                ? "Update Service"
                : "Create Service"}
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
        folder="services"
        title="Select Service Image"
      />
    </>
  );
}