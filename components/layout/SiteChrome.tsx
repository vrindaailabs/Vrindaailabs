"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

interface SiteChromeProps {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

export default function SiteChrome({
  header,
  footer,
  children,
}: SiteChromeProps) {
  const pathname = usePathname();

  // Keep the public website chrome away from authenticated workspaces.
  const isPrivateWorkspace =
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/hr" ||
    pathname.startsWith("/hr/") ||
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/") ||
    pathname === "/employee" ||
    pathname.startsWith("/employee/");

  return (
    <>
      {!isPrivateWorkspace && header}
      <main>{children}</main>
      {!isPrivateWorkspace && footer}
    </>
  );
}
