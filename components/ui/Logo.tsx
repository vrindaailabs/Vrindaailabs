import Image from "next/image";
import Link from "next/link";

import { COMPANY } from "@/constants/company";
import type { SiteSettings } from "@/types/site-settings";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  settings?: SiteSettings | null;
}

export default function Logo({
  size = "md",
  showText = true,
  settings,
}: LogoProps) {
  const logoSize = {
    sm: {
      width: 120,
      height: 44,
    },
    md: {
      width: 160,
      height: 58,
    },
    lg: {
      width: 220,
      height: 80,
    },
  };

  const currentSize = logoSize[size];

  const companyName =
    settings?.companyName?.trim() ||
    COMPANY.name ||
    "Vrinda AI Labs";

  const tagline =
    settings?.tagline?.trim() ||
    COMPANY.tagline ||
    "Intelligence that Works";

  const logoUrl =
    settings?.logoUrl?.trim() ||
    "/images/logo.png";

  return (
    <Link
      href="/"
      aria-label={`${companyName} home`}
      className="flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
    >
      <div
        className="relative shrink-0"
        style={{
          width: currentSize.width,
          height: currentSize.height,
        }}
      >
        <Image
          src={logoUrl}
          alt=""
          fill
          priority
          sizes={`${currentSize.width}px`}
          className="object-contain"
          unoptimized={logoUrl.startsWith("http")}
        />
      </div>

      {showText && (
        <div>
          <span className="block text-xl font-bold text-slate-900">
            {companyName}
          </span>

          <span className="block text-xs text-slate-500">
            {tagline}
          </span>
        </div>
      )}
    </Link>
  );
}