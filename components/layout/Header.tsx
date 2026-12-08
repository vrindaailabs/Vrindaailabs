"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";

import { navigation } from "@/constants/navigation";

import type { SiteSettings } from "@/types/site-settings";

interface HeaderProps {
  settings: SiteSettings | null;
}

export default function Header({
  settings,
}: HeaderProps) {
  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const buttonText =
    settings?.heroButtonText?.trim() ||
    "Contact Us";

  const buttonUrl =
    settings?.heroButtonUrl?.trim() ||
    "/contact";

  function isActive(href: string): boolean {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  }

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
      <Container>
        <div className="flex h-18 items-center justify-between sm:h-20">
          {/* Logo */}

          <Logo settings={settings} />

          {/* Desktop Navigation */}

          <nav
            className="hidden items-center gap-7 lg:flex xl:gap-8"
            aria-label="Primary navigation"
          >
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={
                    active ? "page" : undefined
                  }
                  className={`relative py-2 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "text-blue-600"
                      : "text-slate-700 hover:text-blue-600"
                  }`}
                >
                  {item.label}

                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-blue-600"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}

          <div className="hidden lg:block">
            <Button
              href={buttonUrl}
              size="sm"
            >
              {buttonText}
            </Button>
          </div>

          {/* Mobile Menu Button */}

          <button
            type="button"
            onClick={() =>
              setMobileMenuOpen(
                (previous) => !previous
              )
            }
            className="rounded-lg p-2.5 text-slate-700 transition hover:bg-slate-100 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 lg:hidden"
            aria-label={
              mobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}

        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            className="border-t border-slate-200 py-5 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              {navigation.map((item) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobileMenu}
                    aria-current={
                      active ? "page" : undefined
                    }
                    className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
                      active
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* Mobile CTA */}

              <div className="mt-3 border-t border-slate-200 pt-4">
                <Button
                  href={buttonUrl}
                  onClick={closeMobileMenu}
                  className="w-full"
                >
                  {buttonText}
                </Button>
              </div>
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
}