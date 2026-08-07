import { UptimeChart } from "@/components/dashboard/UptimeChart";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { StatusBadge } from "@/components/status/StatusBadge";
import { SystemStatusBanner } from "@/components/status/SystemStatusBanner";
import { Badge } from "@/components/ui/Badge";
import { PageHeading } from "@/components/layout/PageHeading";
import { Container } from "@/components/layout/Container";
import { SEVERITY_LABELS, STAGE_LABELS } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";
import { formatUptime } from "@/lib/uptime";
import { getDashboardMetrics, getUptimeTrend, listMonitorProfiles } from "@/server/repository";
import { affectedMonitorName, sortMonitorsByStatus } from "@/lib/status";
import { listIncidents } from "@/server/repository";
import Link from "next/link";

export default function DashboardPage() {
  const metrics = getDashboardMetrics();
  const trend = getUptimeTrend();
  const monitors = sortMonitorsByStatus(listMonitorProfiles()).slice(0, 6);
  const incidents = listIncidents();

  return (
    <Container className="space-y-8 py-8">
      <PageHeading eyebrow="Visão geral" title="Painel" />

      <SystemStatusBanner status={metrics.systemStatus} />

      <div className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Disponibilidade média (30d)"
          value={formatUptime(metrics.averageUptime30d)}
          tone="pulse"
        />
        <MetricCard
          label="Monitores operacionais"
          value={`${metrics.operationalCount}/${metrics.monitorCount}`}
        />
        <MetricCard
          label="Incidentes ativos"
          value={String(metrics.ongoingIncidents.length)}
          tone={metrics.ongoingIncidents.length > 0 ? "coral" : "default"}
        />
        <MetricCard
          label="Degradados"
          value={String(metrics.degradedCount)}
          tone={metrics.degradedCount > 0 ? "amber" : "default"}
        />
      </div>

      <section className="space-y-4 border border-line bg-panel p-5">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-lg font-medium text-ink">
            Disponibilidade geral · últimos 30 dias
          </h2>
        </div>
        <UptimeChart data={trend} />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-lg font-medium text-ink">Monitores</h2>
            <Link href="/monitores" className="font-mono text-xs text-pulse hover:underline">
              Ver todos
            </Link>
          </div>
          <ul className="divide-y divide-line border border-line bg-panel">
            {monitors.map((monitor) => (
              <li key={monitor.id}>
                <Link
                  href={`/monitores/${monitor.slug}`}
                  className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-panel-raised"
                >
                  <div>
                    <p className="text-sm text-ink">{monitor.name}</p>
                    <p className="font-mono text-xs text-muted">{monitor.url}</p>
                  </div>
                  <StatusBadge status={monitor.status} />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-lg font-medium text-ink">Incidentes recentes</h2>
            <Link href="/incidentes" className="font-mono text-xs text-pulse hover:underline">
              Ver todos
            </Link>
          </div>
          <ul className="divide-y divide-line border border-line bg-panel">
            {incidents.slice(0, 6).map((incident) => (
              <li key={incident.id}>
                <Link
                  href={`/incidentes/${incident.id}`}
                  className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-panel-raised"
                >
                  <div>
                    <p className="text-sm text-ink">{incident.title}</p>
                    <p className="font-mono text-xs text-muted">
                      {affectedMonitorName(incident, monitors)} · {formatDateTime(incident.startedAt)}
                    </p>
                  </div>
                  <Badge tone={incident.resolvedAt ? "neutral" : "coral"}>
                    {incident.resolvedAt ? STAGE_LABELS.resolvido : SEVERITY_LABELS[incident.severity]}
                  </Badge>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Container>
  );
}
