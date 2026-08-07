import { Container } from "@/components/layout/Container";
import { PageHeading } from "@/components/layout/PageHeading";
import { MonitorFilters } from "@/components/dashboard/MonitorFilters";
import { StatusBadge } from "@/components/status/StatusBadge";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { CATEGORY_LABELS, MONITOR_TYPE_LABELS } from "@/lib/constants";
import { formatUptime } from "@/lib/uptime";
import { formatMs } from "@/lib/utils";
import { buildMonitorQuery, type SearchParams } from "@/lib/search-params";
import { queryMonitors } from "@/server/repository";
import type { MonitorProfile } from "@/types";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Monitores" };

const COLUMNS: Array<Column<MonitorProfile>> = [
  {
    key: "name",
    header: "Monitor",
    render: (monitor) => (
      <div>
        <Link href={`/monitores/${monitor.slug}`} className="text-sm text-ink transition-colors hover:text-pulse">
          {monitor.name}
        </Link>
        <p className="font-mono text-xs text-muted">{monitor.url}</p>
      </div>
    ),
  },
  {
    key: "category",
    header: "Categoria",
    render: (monitor) => <span className="tag">{CATEGORY_LABELS[monitor.category]}</span>,
  },
  {
    key: "type",
    header: "Tipo",
    render: (monitor) => <span className="font-mono text-xs text-muted">{MONITOR_TYPE_LABELS[monitor.type]}</span>,
  },
  {
    key: "response",
    header: "Resposta",
    align: "right",
    render: (monitor) => <span className="font-mono text-xs">{formatMs(monitor.currentResponseMs)}</span>,
  },
  {
    key: "uptime",
    header: "Uptime 30d",
    align: "right",
    render: (monitor) => <span className="font-mono text-xs">{formatUptime(monitor.uptime30d)}</span>,
  },
  {
    key: "status",
    header: "Status",
    render: (monitor) => <StatusBadge status={monitor.status} />,
  },
];

export default async function MonitorsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const result = queryMonitors(buildMonitorQuery(params));

  return (
    <Container className="space-y-8 py-8">
      <PageHeading
        eyebrow={`${result.total} monitores`}
        title="Monitores"
        description="Todos os serviços monitorados, com status, latência e disponibilidade."
      />

      <Suspense fallback={<div className="h-32 border border-line bg-panel" />}>
        <MonitorFilters />
      </Suspense>

      {result.items.length ? (
        <div className="space-y-6">
          <DataTable data={result.items} columns={COLUMNS} getRowKey={(monitor) => monitor.id} caption="Monitores" />
          <Suspense fallback={null}>
            <Pagination page={result.page} pageCount={result.pageCount} total={result.total} />
          </Suspense>
        </div>
      ) : (
        <EmptyState title="Nenhum monitor encontrado" description="Ajuste a busca ou remova os filtros." />
      )}
    </Container>
  );
}
