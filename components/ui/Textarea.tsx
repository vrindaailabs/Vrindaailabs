import React from "react";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export default function Textarea({
  label,
  error,
  className = "",
  id,
  name,
  ...props
}: TextareaProps) {
  const textareaId =
    id ||
    name ||
    `textarea-${label
      ?.toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "") ||
      "field"}`;

  const errorId = `${textareaId}-error`;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={textareaId}
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        name={name}
        aria-invalid={
          error ? "true" : undefined
        }
        aria-describedby={
          error ? errorId : undefined
        }
        {...props}
        className={`w-full rounded-xl border border-gray-300 p-3 text-slate-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-60 ${
          error
            ? "border-red-500 focus:border-red-500 focus-visible:ring-red-500"
            : ""
        } ${className}`}
      />

      {error && (
        <p
          id={errorId}
          className="mt-1 text-sm text-red-600"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}