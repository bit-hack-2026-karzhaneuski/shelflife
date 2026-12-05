import Link from "next/link";
import type * as React from "react";
import { BrandMark, SleepingCatIcon } from "@/components/ui/BrandMark";
import { pl } from "@/features/i18n/pl";
import { AccessibilityControls } from "./AccessibilityControls";
import { AuthStatus } from "./AuthStatus";
import { GlassEffects } from "./GlassEffects";
import { NavLinks } from "./NavLinks";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const navItems = [
    { href: "/", label: pl.nav.home },
    { href: "/projekty", label: pl.nav.catalogue },
    { href: "/potrzeby", label: pl.needs.boardTitle },
    { href: "/asystent", label: pl.nav.assistant },
    { href: "/dodaj", label: pl.nav.addProject },
    { href: "/skrzynka", label: pl.nav.inbox },
  ] as const;

  return (
    <div className="relative flex min-h-screen flex-col text-foreground">
      <div className="light-field" aria-hidden="true" />
      <GlassEffects />

      <a href="#main-content" className="skip-link">
        {pl.a11y.skipToContent}
      </a>

      <header className="relative z-20 pt-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 sm:px-6 lg:px-8 xl:flex-nowrap">
          <Link
            href="/"
            className="brand-link flex shrink-0 items-center gap-2.5 text-xl font-bold tracking-tight text-white"
          >
            <BrandMark />
            <span className="tracking-[-0.045em]">
              Shelf<strong className="font-bold text-[#aeb6c4]">Life</strong>
            </span>
          </Link>

          <NavLinks items={navItems} ariaLabel={pl.nav.ariaLabel} />

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <AuthStatus />
            <AccessibilityControls />
          </div>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8"
      >
        {children}
      </main>

      <footer className="mt-14 border-t border-white/12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-muted-foreground sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-6 w-6" />
            <p>{pl.footer.note}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <p>
              {pl.needs.privacyNotice}{" "}
              <Link
                href="/prywatnosc"
                className="font-medium text-[#dbeafe] underline-offset-4 hover:text-white hover:underline"
              >
                {pl.privacy.footerLink}
              </Link>
            </p>
            <span className="inline-flex items-center gap-1.5 text-[#cbd5e1]" aria-hidden="true">
              <SleepingCatIcon />
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
