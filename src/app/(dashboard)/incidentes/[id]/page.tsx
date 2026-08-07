import { Container } from "@/components/layout/Container";
import { IncidentTimeline } from "@/components/dashboard/IncidentTimeline";
import { Badge } from "@/components/ui/Badge";
import { SEVERITY_LABELS, STAGE_LABELS } from "@/lib/constants";
import { formatDateTime, formatDuration } from "@/lib/utils";
import { incidentDurationMinutes } from "@/lib/status";
import { findIncidentById, findMonitorById } from "@/server/repository";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ id: string }> };

const SEVERITY_TONE = { minor: "neutral", major: "amber", critical: "coral" } as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const incident = findIncidentById(id);
  return { title: incident ? incident.title : "Incidente" };
}

export default async function IncidentDetailPage({ params }: PageProps) {
  const { id } = await params;
  const incident = findIncidentById(id);

  if (!incident) notFound();

  const monitor = findMonitorById(incident.monitorId);
  const currentStage = incident.updates.at(-1)?.stage ?? "investigando";
  const duration = incidentDurationMinutes(incident, new Date());

  const facts = [
    { label: "Código", value: incident.code },
    { label: "Severidade", value: SEVERITY_LABELS[incident.severity] },
    { label: "Início", value: formatDateTime(incident.startedAt) },
    {
      label: incident.resolvedAt ? "Resolvido em" : "Duração",
      value: incident.resolvedAt ? formatDateTime(incident.resolvedAt) : formatDuration(duration),
    },
  ];

  return (
    <Container className="max-w-4xl space-y-8 py-8">
      <nav aria-label="Trilha" className="tag flex items-center gap-2">
        <Link href="/incidentes" className="transition-colors hover:text-pulse">Incidentes</Link>
        <span aria-hidden="true">/</span>
        <span>{incident.code}</span>
      </nav>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={SEVERITY_TONE[incident.severity]}>{SEVERITY_LABELS[incident.severity]}</Badge>
          <Badge tone={incident.resolvedAt ? "pulse" : "coral"}>
            {incident.resolvedAt ? STAGE_LABELS.resolvido : STAGE_LABELS[currentStage]}
          </Badge>
          {monitor ? (
            <Link href={`/monitores/${monitor.slug}`} className="tag text-pulse hover:underline">
              {monitor.name}
            </Link>
          ) : null}
        </div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {incident.title}
        </h1>
      </div>

      <dl className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="bg-panel p-4">
            <dt className="tag">{fact.label}</dt>
            <dd className="mt-2 font-mono text-sm text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <section className="space-y-4 border border-line bg-panel p-6">
        <h2 className="font-display text-lg font-medium text-ink">Linha do tempo</h2>
        <IncidentTimeline updates={incident.updates} />
      </section>
    </Container>
  );
}
