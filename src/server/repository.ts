import { queryCollection, type QueryOptions } from "@/lib/query";
import { seededRandom } from "@/lib/random";
import { applyDowntime, averageUptime } from "@/lib/uptime";
import { monitorStatus, overallSystemStatus } from "@/lib/status";
import { isoDaysAgo } from "@/lib/dates";
import type {
  DailyUptime,
  Incident,
  Monitor,
  MonitorProfile,
  ResponseSample,
} from "@/types";
import { incidents } from "./data/incidents";
import { monitors } from "./data/monitors";

const UPTIME_WINDOW_DAYS = 30;
const RESPONSE_WINDOW_HOURS = 24;

const buildBaselineHistory = (monitorId: string): DailyUptime[] =>
  Array.from({ length: UPTIME_WINDOW_DAYS }, (_, index) => {
    const daysBack = UPTIME_WINDOW_DAYS - 1 - index;
    const random = seededRandom(`${monitorId}-day-${daysBack}`);
    const hasNoise = random() < 0.12;
    const downtimeMinutes = hasNoise ? Math.round(random() * 8) : 0;
    const uptimePercent = Math.round(((1440 - downtimeMinutes) / 1440) * 10000) / 100;

    return {
      date: isoDaysAgo(daysBack).slice(0, 10),
      uptimePercent,
      downtimeMinutes,
    };
  });

const applyIncidentsToHistory = (monitorId: string, history: DailyUptime[]) => {
  const monitorIncidents = incidents.filter((incident) => incident.monitorId === monitorId);

  return monitorIncidents.reduce((current, incident) => {
    const date = incident.startedAt.slice(0, 10);
    const end = incident.resolvedAt ? new Date(incident.resolvedAt) : new Date();
    const start = new Date(incident.startedAt);
    const minutes = Math.max(0, Math.round((end.getTime() - start.getTime()) / 60000));

    return applyDowntime(current, date, minutes);
  }, history);
};

const buildResponseHistory = (monitorId: string, baselineMs: number): ResponseSample[] =>
  Array.from({ length: RESPONSE_WINDOW_HOURS }, (_, hour) => {
    const random = seededRandom(`${monitorId}-hour-${hour}`);
    const jitter = (random() - 0.5) * 2 * (baselineMs * 0.25);
    const spike = random() > 0.94 ? baselineMs * (1 + random()) : 0;

    return { hour, responseMs: Math.max(1, Math.round(baselineMs + jitter + spike)) };
  });

const buildProfile = (monitor: Monitor): MonitorProfile => {
  const baseline = buildBaselineHistory(monitor.id);
  const uptimeHistory = applyIncidentsToHistory(monitor.id, baseline);
  const responseHistory = buildResponseHistory(monitor.id, monitor.baselineResponseMs);
  const status = monitorStatus(monitor.id, incidents);
  const latestResponse = responseHistory.at(-1)?.responseMs ?? monitor.baselineResponseMs;

  return {
    ...monitor,
    status,
    currentResponseMs: latestResponse,
    uptime30d: averageUptime(uptimeHistory),
    uptimeHistory,
    responseHistory,
  };
};

let cachedProfiles: MonitorProfile[] | null = null;

export const listMonitorProfiles = (): MonitorProfile[] => {
  if (!cachedProfiles) {
    cachedProfiles = monitors.map(buildProfile);
  }
  return cachedProfiles;
};

export const queryMonitors = (options: QueryOptions<MonitorProfile> = {}) =>
  queryCollection(listMonitorProfiles(), options);

export const findMonitorBySlug = (slug: string) =>
  listMonitorProfiles().find((monitor) => monitor.slug === slug) ?? null;

export const findMonitorById = (id: string) =>
  listMonitorProfiles().find((monitor) => monitor.id === id) ?? null;

export const listIncidents = (): Incident[] => incidents;

export const queryIncidents = (options: QueryOptions<Incident> = {}) =>
  queryCollection(incidents, options);

export const findIncidentById = (id: string) =>
  incidents.find((incident) => incident.id === id) ?? null;

export const incidentsForMonitor = (monitorId: string) =>
  incidents.filter((incident) => incident.monitorId === monitorId);

export const getSystemStatus = () =>
  overallSystemStatus(listMonitorProfiles().map((monitor) => monitor.status));

export const getDashboardMetrics = () => {
  const profiles = listMonitorProfiles();
  const ongoing = incidents.filter((incident) => incident.resolvedAt === null);

  return {
    systemStatus: getSystemStatus(),
    monitorCount: profiles.length,
    operationalCount: profiles.filter((m) => m.status === "operational").length,
    degradedCount: profiles.filter((m) => m.status === "degraded").length,
    downCount: profiles.filter((m) => m.status === "down").length,
    ongoingIncidents: ongoing,
    averageUptime30d:
      Math.round((profiles.reduce((sum, m) => sum + m.uptime30d, 0) / profiles.length) * 100) /
      100,
  };
};

export const getUptimeTrend = () => {
  const profiles = listMonitorProfiles();

  return Array.from({ length: UPTIME_WINDOW_DAYS }, (_, index) => {
    const date = profiles[0]?.uptimeHistory[index]?.date ?? "";
    const average =
      profiles.reduce(
        (sum, monitor) => sum + (monitor.uptimeHistory[index]?.uptimePercent ?? 100),
        0,
      ) / profiles.length;

    return { date, uptimePercent: Math.round(average * 100) / 100 };
  });
};
