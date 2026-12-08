
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

import authService from "@/services/auth.service";
import { getDashboardPath } from "@/types/auth";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (loading) {
      return;
    }

    setLoading(true);
    setError("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter your email address.");
      setLoading(false);
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      setLoading(false);
      return;
    }

    try {
      // Step 1: Authenticate user and save tokens.
      await authService.login({
        email: trimmedEmail,
        password,
      });

      // Step 2: Fetch authenticated user's profile.
      const currentUser = await authService.getCurrentUser();

      // Step 3: Determine dashboard using backend role.
      const dashboardPath = getDashboardPath(currentUser.role);

      if (dashboardPath === "/login") {
        throw new Error(
          "Your account does not have a supported role."
        );
      }

      // Step 4: Navigate to the appropriate dashboard.
      router.replace(dashboardPath);
    } catch (err: unknown) {
      // Do not leave a partial session if profile loading fails.
      authService.clearSession();

      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
            "Login failed. Please check your email and password."
        );
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Unable to login. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-12">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold text-slate-900">
          Login
        </h1>

        <form
          onSubmit={handleSubmit}
          noValidate
          aria-describedby={error ? "login-error" : undefined}
          className="space-y-5"
        >
          <div>
            <label
              htmlFor="login-email"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Email
            </label>

            <input
              id="login-email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="Enter your email"
              autoComplete="email"
              inputMode="email"
              spellCheck={false}
              required
              disabled={loading}
              aria-invalid={error ? "true" : undefined}
              className="w-full rounded-xl border border-gray-300 bg-white p-3 text-slate-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Password
            </label>

            <input
              id="login-password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              disabled={loading}
              aria-invalid={error ? "true" : undefined}
              className="w-full rounded-xl border border-gray-300 bg-white p-3 text-slate-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-60"
            />
          </div>

          {error && (
            <div
              id="login-error"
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
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </main>
  );
}
