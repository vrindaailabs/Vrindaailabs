"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import MediaUploadDialog from
  "@/components/admin/media/MediaUploadDialog";

import {
  mediaService,
} from "@/services/media.service";

import type {
  Media,
} from "@/types/media";

interface MediaSelectorDialogProps {
  open: boolean;

  onClose: () => void;

  onSelect: (
    media: Media
  ) => void;

  folder?: string;

  title?: string;
}

export default function MediaSelectorDialog({
  open,
  onClose,
  onSelect,
  folder,
  title = "Select Image",
}: MediaSelectorDialogProps) {
  const [media, setMedia] =
    useState<Media[]>([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [uploadOpen, setUploadOpen] =
    useState(false);

  /*
   * Load images from the Media Library.
   *
   * If a folder is provided, only that folder is loaded.
   * Example:
   *
   * services
   * products
   * industries
   * blogs
   */
  const loadMedia = useCallback(
    async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await mediaService.getAll(
            folder
          );

        const imageMedia =
          response.data.filter(
            (item) =>
              item.active &&
              item.contentType.startsWith(
                "image/"
              )
          );

        setMedia(imageMedia);

      } catch (loadError) {
        console.error(
          "Failed to load media:",
          loadError
        );

        setError(
          "Unable to load media. Please try again."
        );
      } finally {
        setLoading(false);
      }
    },
    [folder]
  );

  /*
   * Load media whenever the selector opens.
   */
  useEffect(() => {
    if (!open) {
      return;
    }

    const timeoutId =
      window.setTimeout(() => {
        void loadMedia();
      }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [
    open,
    loadMedia,
  ]);

  /*
   * Upload a new image.
   */
  async function handleUpload(
    file: File,
    uploadFolder: string,
    altText: string,
    description: string
  ) {
    try {
      setError("");

      /*
       * Use the folder entered in the upload dialog.
       * If it is empty, use the folder assigned to
       * this selector.
       */
      const selectedFolder =
        uploadFolder.trim() ||
        folder;

      const response =
        await mediaService.upload(
          file,
          selectedFolder,
          altText,
          description
        );

      const uploadedMedia =
        response.data;

      /*
       * Refresh the Media Library so the newly
       * uploaded image is available in the grid.
       */
      await loadMedia();

      /*
       * Automatically select the newly uploaded image.
       */
      onSelect(
        uploadedMedia
      );

      /*
       * Close upload dialog and selector.
       */
      setUploadOpen(false);

      onClose();

    } catch (uploadError) {
      console.error(
        "Failed to upload media:",
        uploadError
      );

      setError(
        "Failed to upload the image. Please try again."
      );

      throw uploadError;
    }
  }

  /*
   * Select an existing image.
   */
  function handleSelect(
    item: Media
  ) {
    onSelect(item);
    onClose();
  }

  /*
   * Close the selector.
   */
  function handleClose() {
    if (loading) {
      return;
    }

    setUploadOpen(false);
    setError("");
    onClose();
  }

  /*
   * Selector is not rendered when closed.
   */
  if (!open) {
    return null;
  }

  return (
    <>
      {/* Media Selector */}

      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

        <div className="w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-2xl">

          {/* Header */}

          <div className="flex items-start justify-between border-b px-6 py-5">

            <div>

              <h2 className="text-lg font-bold text-slate-900">
                {title}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Choose an image from the Media Library
                or upload a new image.
              </p>

              {folder && (
                <p className="mt-1 text-xs text-blue-600">
                  Folder: {folder}
                </p>
              )}

            </div>

            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Close"
            >
              ×
            </button>

          </div>

          {/* Upload */}

          <div className="border-b bg-gray-50 px-6 py-4">

            <button
              type="button"
              onClick={() =>
                setUploadOpen(true)
              }
              disabled={loading}
              className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              + Upload New Image
            </button>

            <p className="mt-2 text-xs text-gray-500">
              Upload directly from Downloads,
              Desktop, or any other folder.
            </p>

          </div>

          {/* Media Grid */}

          <div className="max-h-[55vh] overflow-y-auto p-6">

            {/* Loading */}

            {loading && (
              <div className="py-10 text-center text-sm text-gray-500">
                Loading images...
              </div>
            )}

            {/* Error */}

            {!loading &&
              error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

            {/* Empty */}

            {!loading &&
              !error &&
              media.length === 0 && (
                <div className="rounded-xl border border-dashed p-10 text-center">

                  <p className="font-medium text-slate-900">
                    No images found
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    Click &quot;Upload New Image&quot;
                    to upload your first image.
                  </p>

                </div>
              )}

            {/* Images */}

            {!loading &&
              !error &&
              media.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">

                  {media.map(
                    (item) => {
                      const fileUrl =
                        mediaService.getFileUrl(
                          item
                        );

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            handleSelect(item)
                          }
                          className="group overflow-hidden rounded-lg border bg-white text-left transition hover:border-blue-500 hover:ring-2 hover:ring-blue-100"
                        >

                          {/* Image */}

                          <div className="relative">

                            <img
                              src={fileUrl}
                              alt={
                                item.altText ||
                                item.originalFileName
                              }
                              className="h-32 w-full object-cover"
                            />

                            <div className="absolute inset-0 flex items-center justify-center bg-blue-600/0 transition group-hover:bg-blue-600/10">
                              <span className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100">
                                Select
                              </span>
                            </div>

                          </div>

                          {/* Information */}

                          <div className="p-3">

                            <p
                              className="truncate text-xs font-medium text-slate-900"
                              title={
                                item.originalFileName
                              }
                            >
                              {item.originalFileName}
                            </p>

                            {item.folder && (
                              <p className="mt-1 text-xs text-gray-500">
                                {item.folder}
                              </p>
                            )}

                          </div>

                        </button>
                      );
                    }
                  )}

                </div>
              )}

          </div>

          {/* Footer */}

          <div className="flex justify-end border-t px-6 py-4">

            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="rounded-lg border px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Close
            </button>

          </div>

        </div>

      </div>

      {/* Upload Dialog */}

      <MediaUploadDialog
        open={uploadOpen}
        onClose={() =>
          setUploadOpen(false)
        }
        onSubmit={handleUpload}
      />

    </>
  );
}