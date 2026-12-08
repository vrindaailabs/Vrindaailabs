"use client";

import { useRef, useState } from "react";
import {
  Upload,
  FileText,
  X,
} from "lucide-react";

interface ResumeUploadProps {
  file?: File;
  onFileSelect: (file: File | undefined) => void;
  error?: string;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const ACCEPTED_FILE_EXTENSIONS =
  ".pdf,.doc,.docx";

export default function ResumeUpload({
  file,
  onFileSelect,
  error,
}: ResumeUploadProps) {
  const inputRef =
    useRef<HTMLInputElement>(null);

  const [fileError, setFileError] =
    useState("");

  const inputId = "resume-upload";
  const errorId = "resume-upload-error";

  function handleFile(selectedFile?: File) {
    if (!selectedFile) {
      return;
    }

    setFileError("");

    if (selectedFile.size > MAX_FILE_SIZE) {
      setFileError(
        "Resume must be smaller than 5 MB."
      );
      return;
    }

    if (
      !ACCEPTED_FILE_TYPES.includes(
        selectedFile.type
      )
    ) {
      setFileError(
        "Only PDF, DOC and DOCX files are allowed."
      );
      return;
    }

    onFileSelect(selectedFile);
  }

  function removeFile() {
    onFileSelect(undefined);
    setFileError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  function openFilePicker() {
    inputRef.current?.click();
  }

  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        className="mb-2 block font-medium text-slate-800"
      >
        Resume
      </label>

      <div
        role="button"
        tabIndex={0}
        aria-controls={inputId}
        aria-describedby={
          error || fileError
            ? errorId
            : undefined
        }
        aria-invalid={
          error || fileError
            ? "true"
            : undefined
        }
        onClick={openFilePicker}
        onKeyDown={(event) => {
          if (
            event.key === "Enter" ||
            event.key === " "
          ) {
            event.preventDefault();
            openFilePicker();
          }
        }}
        onDragOver={(event) => {
          event.preventDefault();
        }}
        onDrop={(event) => {
          event.preventDefault();
          handleFile(
            event.dataTransfer.files?.[0]
          );
        }}
        className={`cursor-pointer rounded-xl border-2 border-dashed p-8 text-center outline-none transition
          focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
          ${
            error || fileError
              ? "border-red-500 bg-red-50"
              : "border-slate-300 hover:border-blue-600 hover:bg-slate-50"
          }`}
      >
        <Upload
          className="mx-auto mb-3 h-10 w-10 text-blue-600"
          aria-hidden="true"
        />

        <p className="text-lg font-semibold text-slate-900">
          Drag &amp; Drop your resume here
        </p>

        <p className="mt-2 text-sm text-slate-500">
          or click to browse
        </p>

        <p className="mt-3 text-xs text-slate-400">
          Accepted: PDF, DOC, DOCX
        </p>

        <p className="text-xs text-slate-400">
          Maximum file size: 5 MB
        </p>

        <input
          ref={inputRef}
          id={inputId}
          name="resume"
          type="file"
          accept={ACCEPTED_FILE_EXTENSIONS}
          onChange={(event) => {
            handleFile(
              event.target.files?.[0]
            );
          }}
          className="sr-only"
        />
      </div>

      {(error || fileError) && (
        <p
          id={errorId}
          className="mt-2 text-sm text-red-600"
          role="alert"
        >
          {fileError || error}
        </p>
      )}

      {file && (
        <div className="mt-4 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex min-w-0 items-center gap-3">
            <FileText
              className="h-8 w-8 shrink-0 text-blue-600"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <p className="truncate font-medium text-slate-900">
                {file.name}
              </p>

              <p className="text-sm text-slate-500">
                {(
                  file.size /
                  1024 /
                  1024
                ).toFixed(2)}{" "}
                MB
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={removeFile}
            aria-label={`Remove resume ${file.name}`}
            className="ml-3 shrink-0 rounded-full p-2 transition hover:bg-red-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
          >
            <X
              className="h-5 w-5 text-red-600"
              aria-hidden="true"
            />
          </button>
        </div>
      )}
    </div>
  );
}