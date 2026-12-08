"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/admin/Sidebar";
import Header from "@/components/admin/Header";
import authService from "@/services/auth.service";
import { getDashboardPath } from "@/types/auth";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function verifyAdminAccess() {
      try {
        const currentUser = await authService.getCurrentUser();
        if (cancelled) return;
        if (currentUser.role !== "ADMIN") {
          router.replace(getDashboardPath(currentUser.role));
          return;
        }
        setAuthorized(true);
      } catch {
        if (!cancelled) router.replace("/login");
      }
    }
    void verifyAdminAccess();
    return () => { cancelled = true; };
  }, [router]);

  if (!authorized) {
    return <div className="flex min-h-screen items-center justify-center"><p className="text-lg font-semibold text-gray-600">Verifying Admin Access...</p></div>;
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="min-w-0 flex-1 bg-gray-100">
        <Header />
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
