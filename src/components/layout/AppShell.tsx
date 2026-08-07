"use client";

import { Button } from "@/components/ui/Button";
import { SkipLink } from "@/components/layout/SkipLink";
import { StatusDot } from "@/components/status/StatusDot";
import { cn } from "@/lib/utils";
import { Activity, AlertTriangle, LayoutGrid, LogOut, Settings, Siren } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";

const NAV = [
  { href: "/", label: "Painel", icon: LayoutGrid },
  { href: "/monitores", label: "Monitores", icon: Activity },
  { href: "/incidentes", label: "Incidentes", icon: AlertTriangle },
];

const SETTINGS_NAV = [
  { href: "/configuracoes/equipe", label: "Equipe" },
  { href: "/configuracoes/notificacoes", label: "Notificações" },
  { href: "/configuracoes/plano", label: "Plano" },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const signOut = async () => {
    await fetch("/api/sessao", { method: "DELETE" });
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <SkipLink />

      <aside className="flex shrink-0 flex-col border-b border-line bg-panel lg:w-60 lg:border-b-0 lg:border-r">
        <div className="flex items-center gap-2 p-5">
          <StatusDot status="operational" className="size-2.5" />
          <span className="font-display text-lg font-semibold tracking-tight text-ink">Pulso</span>
        </div>

        <nav aria-label="Navegação principal" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:pb-0">
          {NAV.map((entry) => {
            const isActive = entry.href === "/" ? pathname === "/" : pathname.startsWith(entry.href);

            return (
              <Link
                key={entry.href}
                href={entry.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2.5 whitespace-nowrap rounded-panel px-3 py-2 text-sm transition-colors",
                  isActive ? "bg-pulse-soft text-pulse" : "text-muted hover:bg-panel-raised hover:text-ink",
                )}
              >
                <entry.icon className="size-4" aria-hidden />
                {entry.label}
              </Link>
            );
          })}

          <div className="mt-1 lg:mt-4">
            <p className="tag hidden px-3 pb-1 lg:block">Configurações</p>
            <div className="flex gap-1 lg:flex-col">
              {SETTINGS_NAV.map((entry) => {
                const isActive = pathname.startsWith(entry.href);
                return (
                  <Link
                    key={entry.href}
                    href={entry.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-2.5 whitespace-nowrap rounded-panel px-3 py-2 text-sm transition-colors",
                      isActive ? "bg-pulse-soft text-pulse" : "text-muted hover:bg-panel-raised hover:text-ink",
                    )}
                  >
                    <Settings className="size-4 lg:hidden" aria-hidden />
                    {entry.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>

        <div className="mt-auto hidden gap-1 border-t border-line p-3 lg:flex lg:flex-col">
          <Link
            href="/status"
            className="flex items-center gap-2.5 rounded-panel px-3 py-2 text-sm text-muted transition-colors hover:bg-panel-raised hover:text-ink"
          >
            <Siren className="size-4" aria-hidden />
            Página pública
          </Link>
          <Button variant="ghost" size="sm" className="justify-start" onClick={signOut}>
            <LogOut className="size-4" aria-hidden />
            Sair
          </Button>
        </div>
      </aside>

      <main id="conteudo" tabIndex={-1} className="flex-1 bg-void">
        {children}
      </main>
    </div>
  );
}
