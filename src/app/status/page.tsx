import { PulseLine } from "@/components/status/PulseLine";
import { StatusDot } from "@/components/status/StatusDot";
import { SystemStatusBanner } from "@/components/status/SystemStatusBanner";
import { Badge } from "@/components/ui/Badge";
import { CATEGORY_LABELS, MONITOR_STATUS_LABELS, SEVERITY_LABELS } from "@/lib/constants";
import { cn, formatDateTime } from "@/lib/utils";
import { formatUptime } from "@/lib/uptime";
import {
  getSystemStatus,
  listIncidents,
  listMonitorProfiles,
} from "@/server/repository";
import { affectedMonitorName } from "@/lib/status";
import { MONITOR_CATEGORIES } from "@/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Status do sistema",
  description: "Estado operacional em tempo real dos serviços da Pulso.",
};

const STATUS_TONE = { operational: "pulse", degraded: "amber", down: "coral" } as const;

export default function PublicStatusPage() {
  const systemStatus = getSystemStatus();
  const monitors = listMonitorProfiles();
  const ongoing = listIncidents().filter((incident) => incident.resolvedAt === null);

  return (
    <div className="min-h-dvh bg-void">
      <div className="console-grid border-b border-line">
        <div className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8">
          <PulseLine className="h-10" />
          <p className="tag mt-4">Pulso · página de status</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
            Status do sistema
          </h1>
        </div>
      </div>

      <main className="mx-auto w-full max-w-3xl space-y-10 px-5 py-10 sm:px-8">
        <SystemStatusBanner status={systemStatus} />

        {ongoing.length > 0 ? (
          <section className="space-y-4">
            <h2 className="font-display text-lg font-medium text-ink">Incidentes em andamento</h2>
            <ul className="space-y-3">
              {ongoing.map((incident) => (
                <li key={incident.id} className="space-y-2 border border-coral/30 bg-coral-soft/40 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="coral">{SEVERITY_LABELS[incident.severity]}</Badge>
                    <span className="tag">{affectedMonitorName(incident, monitors)}</span>
                  </div>
                  <p className="text-sm font-medium text-ink">{incident.title}</p>
                  <p className="text-sm text-muted">{incident.updates.at(-1)?.message}</p>
                  <p className="font-mono text-xs text-muted">
                    Atualizado em {formatDateTime(incident.updates.at(-1)?.timestamp ?? incident.startedAt)}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="space-y-6">
          <h2 className="font-display text-lg font-medium text-ink">Serviços</h2>
          {MONITOR_CATEGORIES.map((category) => {
            const group = monitors.filter((monitor) => monitor.category === category);
            if (group.length === 0) return null;

            return (
              <div key={category} className="space-y-2">
                <p className="tag">{CATEGORY_LABELS[category]}</p>
                <ul className="divide-y divide-line border border-line bg-panel">
                  {group.map((monitor) => (
                    <li key={monitor.id} className="flex items-center justify-between gap-4 p-4">
                      <div className="flex items-center gap-3">
                        <StatusDot status={monitor.status} />
                        <span className="text-sm text-ink">{monitor.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="hidden font-mono text-xs text-muted sm:inline">
                          {formatUptime(monitor.uptime30d)}
                        </span>
                        <span
                          className={cn(
                            "font-mono text-xs",
                            STATUS_TONE[monitor.status] === "pulse" && "text-pulse",
                            STATUS_TONE[monitor.status] === "amber" && "text-amber",
                            STATUS_TONE[monitor.status] === "coral" && "text-coral",
                          )}
                        >
                          {MONITOR_STATUS_LABELS[monitor.status]}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>

        <footer className="border-t border-line pt-6">
          <p className="font-mono text-xs text-muted">
            Disponibilidade calculada sobre os últimos 30 dias · dados de demonstração
          </p>
        </footer>
      </main>
    </div>
  );
}
