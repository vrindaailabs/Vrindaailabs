"use client";

import {
  Suspense,
  useState,
} from "react";

import {
  useRouter,
  useSearchParams,
} from "next/navigation";

import axios from "axios";

import authService from "@/services/auth.service";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const tokenFromUrl =
    searchParams.get("token") ?? "";

  const [token, setToken] =
    useState(tokenFromUrl);

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (loading) {
      return;
    }

    setError("");
    setSuccess("");

    const trimmedToken = token.trim();

    if (!trimmedToken) {
      setError(
        "Reset token is required."
      );
      return;
    }

    if (!newPassword) {
      setError(
        "New password is required."
      );
      return;
    }

    if (newPassword.length < 8) {
      setError(
        "Password must be at least 8 characters."
      );
      return;
    }

    if (!confirmPassword) {
      setError(
        "Please confirm your password."
      );
      return;
    }

    if (
      newPassword !==
      confirmPassword
    ) {
      setError(
        "Passwords do not match."
      );
      return;
    }

    setLoading(true);

    try {
      const message =
        await authService.resetPassword({
          token: trimmedToken,
          newPassword,
          confirmPassword,
        });

      setSuccess(
        message ||
          "Password has been reset successfully."
      );

      setNewPassword("");
      setConfirmPassword("");

      window.setTimeout(() => {
        router.replace("/login");
      }, 1500);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ??
            "Unable to reset password."
        );
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(
          "Unexpected error occurred."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-12">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-center text-3xl font-bold text-slate-900">
          Reset Password
        </h1>

        <p className="mb-6 text-center text-sm leading-6 text-gray-500">
          Enter your reset token and choose a new password.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          aria-describedby={
            success
              ? "reset-password-success"
              : error
                ? "reset-password-error"
                : undefined
          }
          className="space-y-5"
        >
          {/* Reset Token */}
          <div>
            <label
              htmlFor="reset-password-token"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Reset Token
            </label>

            <input
              id="reset-password-token"
              name="token"
              type="text"
              value={token}
              onChange={(event) => {
                setToken(event.target.value);
                setError("");
                setSuccess("");
              }}
              placeholder="Enter reset token"
              autoComplete="one-time-code"
              required
              disabled={loading}
              aria-invalid={
                error ? "true" : undefined
              }
              className="w-full rounded-xl border border-gray-300 bg-white p-3 text-slate-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-60"
            />
          </div>

          {/* New Password */}
          <div>
            <label
              htmlFor="reset-new-password"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              New Password
            </label>

            <input
              id="reset-new-password"
              name="newPassword"
              type="password"
              value={newPassword}
              onChange={(event) => {
                setNewPassword(
                  event.target.value
                );
                setError("");
                setSuccess("");
              }}
              autoComplete="new-password"
              placeholder="Enter new password"
              minLength={8}
              required
              disabled={loading}
              aria-invalid={
                error ? "true" : undefined
              }
              aria-describedby="password-requirement"
              className="w-full rounded-xl border border-gray-300 bg-white p-3 text-slate-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-60"
            />

            <p
              id="password-requirement"
              className="mt-1 text-xs leading-5 text-gray-500"
            >
              Password must contain at least 8 characters.
            </p>
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="reset-confirm-password"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Confirm Password
            </label>

            <input
              id="reset-confirm-password"
              name="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(
                  event.target.value
                );
                setError("");
                setSuccess("");
              }}
              autoComplete="new-password"
              placeholder="Confirm new password"
              minLength={8}
              required
              disabled={loading}
              aria-invalid={
                error ? "true" : undefined
              }
              className="w-full rounded-xl border border-gray-300 bg-white p-3 text-slate-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-60"
            />
          </div>

          {/* Error */}
          {error && (
            <div
              id="reset-password-error"
              role="alert"
              aria-live="assertive"
              className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-600"
            >
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div
              id="reset-password-success"
              role="status"
              aria-live="polite"
              className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm leading-6 text-green-700"
            >
              {success}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            aria-disabled={loading}
            className="w-full rounded-xl bg-blue-600 p-3 font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? "Resetting..."
              : "Reset Password"}
          </button>

          {/* Back */}
          <button
            type="button"
            onClick={() =>
              router.push("/login")
            }
            disabled={loading}
            className="w-full rounded-xl border border-gray-300 p-3 font-medium text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Back to Login
          </button>
        </form>
      </div>
    </main>
  );
}

/**
 * Next.js requires a Suspense boundary
 * when useSearchParams() is used in a statically
 * rendered route.
 */
export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
          <p
            className="text-gray-600"
            role="status"
            aria-live="polite"
          >
            Loading...
          </p>
        </main>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}