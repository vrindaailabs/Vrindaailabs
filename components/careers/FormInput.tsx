import { InputHTMLAttributes } from "react";
import { FieldError } from "react-hook-form";

interface FormInputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: FieldError;
}

export default function FormInput({
  label,
  error,
  className = "",
  id,
  name,
  ...props
}: FormInputProps) {
  const inputId =
    id ||
    name ||
    `form-input-${label
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")}`;

  const errorId = `${inputId}-error`;

  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        className="mb-2 block font-medium text-slate-800"
      >
        {label}
      </label>

      <input
        id={inputId}
        name={name}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={
          error ? errorId : undefined
        }
        {...props}
        className={`w-full rounded-lg border px-4 py-3 text-slate-900 outline-none transition
          ${
            error
              ? "border-red-500 focus:border-red-500 focus-visible:ring-2 focus-visible:ring-red-500"
              : "border-slate-300 focus:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500"
          }
          disabled:cursor-not-allowed disabled:bg-slate-100 disabled:opacity-60
          ${className}`}
      />

      {error && (
        <p
          id={errorId}
          className="mt-1 text-sm text-red-600"
          role="alert"
        >
          {error.message}
        </p>
      )}
    </div>
  );
}