import { SelectHTMLAttributes } from "react";
import { FieldError } from "react-hook-form";

interface Option {
  label: string;
  value: string;
}

interface FormSelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: Option[];
  error?: FieldError;
}

export default function FormSelect({
  label,
  options,
  error,
  className = "",
  id,
  name,
  ...props
}: FormSelectProps) {
  const selectId =
    id ||
    name ||
    `form-select-${label
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")}`;

  const errorId = `${selectId}-error`;

  return (
    <div className="w-full">
      <label
        htmlFor={selectId}
        className="mb-2 block font-medium text-slate-800"
      >
        {label}
      </label>

      <select
        id={selectId}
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
      >
        <option value="">Select</option>

        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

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