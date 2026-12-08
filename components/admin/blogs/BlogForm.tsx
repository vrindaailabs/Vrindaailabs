"use client";

import { useState } from "react";

import MediaSelectorDialog from
  "@/components/admin/media/MediaSelectorDialog";

import type {
  Blog,
  BlogRequest,
} from "@/types/blog";

import type {
  Media,
} from "@/types/media";

import {
  mediaService,
} from "@/services/media.service";

interface BlogFormProps {
  initialData?: Blog | null;

  onSubmit: (
    request: BlogRequest
  ) => Promise<void>;

  onCancel: () => void;
}

export default function BlogForm({
  initialData,
  onSubmit,
  onCancel,
}: BlogFormProps) {
  const [form, setForm] =
    useState<BlogRequest>({
      title:
        initialData?.title ?? "",

      shortDescription:
        initialData?.shortDescription ?? "",

      content:
        initialData?.content ?? "",

      imageUrl:
        initialData?.imageUrl ?? "",

      published:
        initialData?.published ?? true,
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

  function handlePublishedChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    setForm((previous) => ({
      ...previous,
      published: event.target.checked,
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

        {/* Blog Title */}

        <div>
          <label
            htmlFor="blog-title"
            className="mb-2 block font-medium text-slate-900"
          >
            Title
          </label>

          <input
            id="blog-title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            required
            maxLength={200}
            placeholder="Enter blog title"
            disabled={saving}
            className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-gray-100"
          />
        </div>

        {/* Short Description */}

        <div>
          <label
            htmlFor="blog-short-description"
            className="mb-2 block font-medium text-slate-900"
          >
            Short Description
          </label>

          <textarea
            id="blog-short-description"
            name="shortDescription"
            value={form.shortDescription}
            onChange={handleChange}
            required
            maxLength={500}
            rows={3}
            placeholder="Enter a short description for the blog"
            disabled={saving}
            className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-gray-100"
          />

          <p className="mt-1 text-xs text-gray-500">
            {form.shortDescription.length}/500
          </p>
        </div>

        {/* Content */}

        <div>
          <label
            htmlFor="blog-content"
            className="mb-2 block font-medium text-slate-900"
          >
            Content
          </label>

          <textarea
            id="blog-content"
            name="content"
            value={form.content}
            onChange={handleChange}
            required
            rows={12}
            placeholder="Write the complete blog content"
            disabled={saving}
            className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-gray-100"
          />
        </div>

        {/* Featured Image */}

        <div>
          <label className="mb-2 block font-medium text-slate-900">
            Featured Image
          </label>

          {form.imageUrl ? (
            <div className="rounded-xl border bg-white p-4">

              <div className="flex flex-col gap-4 sm:flex-row">

                <img
                  src={form.imageUrl}
                  alt={
                    form.title ||
                    "Selected blog image"
                  }
                  className="h-40 w-full rounded-lg border object-cover sm:h-32 sm:w-32"
                />

                <div className="min-w-0 flex-1">

                  <p className="font-medium text-slate-900">
                    Selected Image
                  </p>

                  <p className="mt-2 break-all text-xs text-gray-500">
                    {form.imageUrl}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">

                    <button
                      type="button"
                      onClick={() =>
                        setMediaDialogOpen(true)
                      }
                      disabled={saving}
                      className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Change Image
                    </button>

                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      disabled={saving}
                      className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Remove Image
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
              className="flex w-full items-center justify-center rounded-xl border-2 border-dashed border-gray-300 px-6 py-10 text-center transition hover:border-blue-500 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <div>

                <p className="font-medium text-slate-900">
                  Choose Blog Image
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Select an existing image or upload a new image.
                </p>

              </div>
            </button>
          )}
        </div>

        {/* Published */}

        <div className="rounded-lg border bg-gray-50 p-4">

          <label
            htmlFor="blog-published"
            className="flex cursor-pointer items-center gap-3"
          >

            <input
              id="blog-published"
              type="checkbox"
              checked={form.published}
              onChange={handlePublishedChange}
              disabled={saving}
              className="h-4 w-4 rounded"
            />

            <span className="font-medium text-slate-900">
              Publish this blog
            </span>

          </label>

          <p className="ml-7 mt-1 text-sm text-gray-500">
            Uncheck this option to save the blog as a draft.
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
                ? "Update Blog"
                : "Create Blog"}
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
        folder="blogs"
        title="Select Blog Image"
      />
    </>
  );
}