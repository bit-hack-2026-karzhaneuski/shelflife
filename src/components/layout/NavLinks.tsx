"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/components/ui/utils";

interface NavItem {
  href: string;
  label: string;
}

export function NavLinks({ items, ariaLabel }: { items: readonly NavItem[]; ariaLabel: string }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label={ariaLabel}
      className="glass order-3 flex w-full flex-wrap items-center justify-center gap-0.5 rounded-3xl p-1 text-[13px] xl:order-none xl:w-auto xl:flex-nowrap xl:rounded-full"
    >
      {items.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-full border px-3 py-1.5 font-medium whitespace-nowrap transition-colors",
              active
                ? "btn-chrome text-[#090b0f]"
                : "border-transparent text-[#d6dce6] hover:bg-white/10 hover:text-white",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
