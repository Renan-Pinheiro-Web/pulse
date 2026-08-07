"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/configuracoes/equipe", label: "Equipe" },
  { href: "/configuracoes/notificacoes", label: "Notificações" },
  { href: "/configuracoes/plano", label: "Plano" },
];

export function SettingsTabs() {
  const pathname = usePathname();

  return (
    <div className="flex gap-1 border-b border-line" role="tablist">
      {TABS.map((tab) => {
        const isActive = pathname.startsWith(tab.href);

        return (
          <Link
            key={tab.href}
            href={tab.href}
            role="tab"
            aria-selected={isActive}
            className={cn(
              "-mb-px border-b-2 px-4 py-2.5 text-sm transition-colors",
              isActive
                ? "border-pulse text-ink"
                : "border-transparent text-muted hover:text-ink",
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
