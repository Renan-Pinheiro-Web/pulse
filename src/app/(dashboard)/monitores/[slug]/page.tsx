import { Container } from "@/components/layout/Container";
import { UptimeChart } from "@/components/dashboard/UptimeChart";
import { ResponseChart } from "@/components/dashboard/ResponseChart";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { StatusBadge } from "@/components/status/StatusBadge";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { CATEGORY_LABELS, MONITOR_TYPE_LABELS, SEVERITY_LABELS } from "@/lib/constants";
import { formatUptime, currentStreakDays, totalDowntimeMinutes } from "@/lib/uptime";
import { formatDateTime, formatMs } from "@/lib/utils";
import { findMonitorBySlug, incidentsForMonitor, listMonitorProfiles } from "@/server/repository";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return listMonitorProfiles().map((monitor) => ({ slug: monitor.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const monitor = findMonitorBySlug(slug);
  return { title: monitor?.name ?? "Monitor" };
}

export default async function MonitorDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const monitor = findMonitorBySlug(slug);

  if (!monitor) notFound();

  const incidents = incidentsForMonitor(monitor.id);

  return (
    <Container className="space-y-8 py-8">
      <nav aria-label="Trilha" className="tag flex items-center gap-2">
        <Link href="/monitores" className="transition-colors hover:text-pulse">Monitores</Link>
        <span aria-hidden="true">/</span>
        <span>{monitor.name}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{CATEGORY_LABELS[monitor.category]}</Badge>
            <Badge>{MONITOR_TYPE_LABELS[monitor.type]}</Badge>
            <Badge>a cada {monitor.checkIntervalSeconds}s</Badge>
          </div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {monitor.name}
          </h1>
          <p className="font-mono text-sm text-muted">{monitor.url}</p>
        </div>
        <StatusBadge status={monitor.status} />
      </div>

      <div className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Disponibilidade 30d" value={formatUptime(monitor.uptime30d)} tone="pulse" />
        <MetricCard label="Resposta atual" value={formatMs(monitor.currentResponseMs)} />
        <MetricCard label="Dias sem incidentes" value={String(currentStreakDays(monitor.uptimeHistory))} />
        <MetricCard label="Indisponibilidade 30d" value={`${totalDowntimeMinutes(monitor.uptimeHistory)} min`} />
      </div>

      <section className="space-y-4 border border-line bg-panel p-5">
        <h2 className="font-display text-lg font-medium text-ink">Disponibilidade · 30 dias</h2>
        <UptimeChart data={monitor.uptimeHistory} />
      </section>

      <section className="space-y-4 border border-line bg-panel p-5">
        <h2 className="font-display text-lg font-medium text-ink">Tempo de resposta · 24 horas</h2>
        <ResponseChart data={monitor.responseHistory} />
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-lg font-medium text-ink">Histórico de incidentes</h2>
        {incidents.length ? (
          <ul className="divide-y divide-line border border-line bg-panel">
            {incidents.map((incident) => (
              <li key={incident.id}>
                <Link
                  href={`/incidentes/${incident.id}`}
                  className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-panel-raised"
                >
                  <div>
                    <p className="text-sm text-ink">{incident.title}</p>
                    <p className="font-mono text-xs text-muted">{formatDateTime(incident.startedAt)}</p>
                  </div>
                  <Badge tone={incident.resolvedAt ? "neutral" : "coral"}>
                    {SEVERITY_LABELS[incident.severity]}
                  </Badge>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="Nenhum incidente registrado" description="Este monitor nunca teve um incidente." />
        )}
      </section>
    </Container>
  );
}
