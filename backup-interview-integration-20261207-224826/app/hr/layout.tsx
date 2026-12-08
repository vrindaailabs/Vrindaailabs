
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import Header from "@/components/admin/Header";
import authService from "@/services/auth.service";
import { getDashboardPath } from "@/types/auth";

export default function HRLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function verifyHRAccess() {
      try {
        const currentUser = await authService.getCurrentUser();

        if (cancelled) return;

        if (currentUser.role !== "HR") {
          router.replace(getDashboardPath(currentUser.role));
          return;
        }

        setAuthorized(true);
      } catch {
        if (!cancelled) router.replace("/login");
      }
    }

    void verifyHRAccess();

    return () => {
      cancelled = true;
    };
  }, [router]);

  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-semibold text-gray-600">
          Verifying HR Access...
        </p>
      </div>
    );
  }

  const menuItems = [
    { label: "Dashboard", href: "/hr" },
    { label: "Candidates", href: "/hr/candidates" },
  ];

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 shrink-0 bg-slate-950 text-white">
        <div className="border-b border-slate-700 p-6">
          <h2 className="text-xl font-bold">Vrinda HR</h2>
          <p className="mt-1 text-sm text-slate-400">
            Human Resources Portal
          </p>
        </div>

        <nav className="space-y-2 p-4">
          {menuItems.map((item) => {
            const active =
              item.href === "/hr"
                ? pathname === "/hr"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-lg px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 bg-gray-100">
        <Header title="HR Panel" />
        <div className="p-6 md:p-8">{children}</div>
      </main>
    </div>
  );
}
