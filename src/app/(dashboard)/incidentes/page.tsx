import { Container } from "@/components/layout/Container";
import { PageHeading } from "@/components/layout/PageHeading";
import { IncidentFilters } from "@/components/dashboard/IncidentFilters";
import { Badge } from "@/components/ui/Badge";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { SEVERITY_LABELS, STAGE_LABELS } from "@/lib/constants";
import { formatDateTime, formatDuration } from "@/lib/utils";
import { incidentDurationMinutes, affectedMonitorName } from "@/lib/status";
import { buildIncidentQuery, type SearchParams } from "@/lib/search-params";
import { listMonitorProfiles, queryIncidents } from "@/server/repository";
import type { Incident } from "@/types";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Incidentes" };

const SEVERITY_TONE = { minor: "neutral", major: "amber", critical: "coral" } as const;

export default async function IncidentsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const result = queryIncidents(buildIncidentQuery(params));
  const monitors = listMonitorProfiles();
  const now = new Date();

  const columns: Array<Column<Incident>> = [
    {
      key: "title",
      header: "Incidente",
      render: (incident) => (
        <div>
          <Link href={`/incidentes/${incident.id}`} className="text-sm text-ink transition-colors hover:text-pulse">
            {incident.title}
          </Link>
          <p className="font-mono text-xs text-muted">
            {incident.code} · {affectedMonitorName(incident, monitors)}
          </p>
        </div>
      ),
    },
    {
      key: "severity",
      header: "Severidade",
      render: (incident) => (
        <Badge tone={SEVERITY_TONE[incident.severity]}>{SEVERITY_LABELS[incident.severity]}</Badge>
      ),
    },
    {
      key: "started",
      header: "Início",
      render: (incident) => <span className="font-mono text-xs">{formatDateTime(incident.startedAt)}</span>,
    },
    {
      key: "duration",
      header: "Duração",
      align: "right",
      render: (incident) => (
        <span className="font-mono text-xs">{formatDuration(incidentDurationMinutes(incident, now))}</span>
      ),
    },
    {
      key: "state",
      header: "Situação",
      render: (incident) => (
        <Badge tone={incident.resolvedAt ? "pulse" : "coral"}>
          {incident.resolvedAt ? STAGE_LABELS.resolvido : "Em aberto"}
        </Badge>
      ),
    },
  ];

  return (
    <Container className="space-y-8 py-8">
      <PageHeading
        eyebrow={`${result.total} incidentes`}
        title="Incidentes"
        description="Histórico de incidentes com severidade, duração e situação atual."
      />

      <Suspense fallback={<div className="h-28 border border-line bg-panel" />}>
        <IncidentFilters />
      </Suspense>

      {result.items.length ? (
        <div className="space-y-6">
          <DataTable data={result.items} columns={columns} getRowKey={(incident) => incident.id} caption="Incidentes" />
          <Suspense fallback={null}>
            <Pagination page={result.page} pageCount={result.pageCount} total={result.total} />
          </Suspense>
        </div>
      ) : (
        <EmptyState title="Nenhum incidente encontrado" description="Ajuste a busca ou remova os filtros." />
      )}
    </Container>
  );
}
