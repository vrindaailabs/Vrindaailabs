"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

import api from "@/lib/api/axios";

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (loading) {
      return;
    }

    setMessage("");
    setError("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        trimmedEmail
      )
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post(
        "/auth/forgot-password",
        {
          email: trimmedEmail,
        }
      );

      setMessage(
        response.data?.message ??
          "If the email exists, password reset instructions have been sent."
      );
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ??
            "Unable to process password reset request."
        );
      } else {
        setError(
          "Unexpected error. Please try again."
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
          Forgot Password
        </h1>

        <p className="mb-6 text-center text-sm leading-6 text-gray-500">
          Enter your registered email address to reset your
          password.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          aria-describedby={
            message
              ? "forgot-password-success"
              : error
                ? "forgot-password-error"
                : undefined
          }
          className="space-y-5"
        >
          <div>
            <label
              htmlFor="forgot-password-email"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Email
            </label>

            <input
              id="forgot-password-email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setMessage("");
                setError("");
              }}
              placeholder="Enter your email"
              autoComplete="email"
              inputMode="email"
              spellCheck={false}
              required
              disabled={loading}
              aria-invalid={
                error ? "true" : undefined
              }
              className="w-full rounded-xl border border-gray-300 bg-white p-3 text-slate-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-60"
            />
          </div>

          {message && (
            <div
              id="forgot-password-success"
              role="status"
              aria-live="polite"
              className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm leading-6 text-green-700"
            >
              {message}
            </div>
          )}

          {error && (
            <div
              id="forgot-password-error"
              role="alert"
              aria-live="assertive"
              className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-700"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            aria-disabled={loading}
            className="w-full rounded-xl bg-blue-600 p-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? "Sending..."
              : "Send Reset Instructions"}
          </button>

          <button
            type="button"
            onClick={() => router.push("/login")}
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