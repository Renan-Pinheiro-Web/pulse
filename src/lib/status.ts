import type { Incident, IncidentSeverity, Monitor, MonitorStatus, SystemStatus } from "@/types";

export const isOngoing = (incident: Incident) => incident.resolvedAt === null;

export const ongoingIncidentsFor = (monitorId: string, incidents: Incident[]) =>
  incidents.filter((incident) => incident.monitorId === monitorId && isOngoing(incident));

const SEVERITY_TO_STATUS: Record<IncidentSeverity, MonitorStatus> = {
  critical: "down",
  major: "down",
  minor: "degraded",
};

const STATUS_WEIGHT: Record<MonitorStatus, number> = {
  operational: 0,
  degraded: 1,
  down: 2,
};

export const monitorStatus = (monitorId: string, incidents: Incident[]): MonitorStatus => {
  const ongoing = ongoingIncidentsFor(monitorId, incidents);
  if (ongoing.length === 0) return "operational";

  return ongoing.reduce<MonitorStatus>((worst, incident) => {
    const candidate = SEVERITY_TO_STATUS[incident.severity];
    return STATUS_WEIGHT[candidate] > STATUS_WEIGHT[worst] ? candidate : worst;
  }, "operational");
};

export const overallSystemStatus = (statuses: MonitorStatus[]): SystemStatus => {
  if (statuses.some((status) => status === "down")) return "outage";
  if (statuses.some((status) => status === "degraded")) return "degraded";
  return "operational";
};

export const incidentDurationMinutes = (incident: Incident, now: Date) => {
  const end = incident.resolvedAt ? new Date(incident.resolvedAt) : now;
  const start = new Date(incident.startedAt);
  return Math.max(0, Math.round((end.getTime() - start.getTime()) / 60000));
};

export const sortMonitorsByStatus = <T extends { status: MonitorStatus }>(monitors: T[]): T[] =>
  [...monitors].sort((a, b) => STATUS_WEIGHT[b.status] - STATUS_WEIGHT[a.status]);

export const affectedMonitorName = (
  incident: Incident,
  monitors: Pick<Monitor, "id" | "name">[],
) => monitors.find((monitor) => monitor.id === incident.monitorId)?.name ?? "Monitor removido";
