import type { QueryOptions } from "@/lib/query";
import { MONITORS_PER_PAGE, INCIDENTS_PER_PAGE } from "@/lib/constants";
import {
  INCIDENT_SEVERITIES,
  MONITOR_CATEGORIES,
  type Incident,
  type IncidentSeverity,
  type MonitorCategory,
  type MonitorProfile,
  type MonitorStatus,
} from "@/types";

export type SearchParams = Record<string, string | string[] | undefined>;

export const readParam = (params: SearchParams, key: string) => {
  const value = params[key];
  return Array.isArray(value) ? value[0] : (value ?? "");
};

export const readPage = (params: SearchParams) => {
  const page = Number(readParam(params, "pagina"));
  return Number.isFinite(page) && page > 0 ? page : 1;
};

const isCategory = (value: string): value is MonitorCategory =>
  MONITOR_CATEGORIES.includes(value as MonitorCategory);

const isStatus = (value: string): value is MonitorStatus =>
  ["operational", "degraded", "down"].includes(value);

const isSeverity = (value: string): value is IncidentSeverity =>
  INCIDENT_SEVERITIES.includes(value as IncidentSeverity);

export const buildMonitorQuery = (params: SearchParams): QueryOptions<MonitorProfile> => {
  const category = readParam(params, "categoria");
  const status = readParam(params, "status");

  return {
    search: { term: readParam(params, "busca"), fields: ["name", "url"] },
    match: {
      category: isCategory(category) ? category : undefined,
      status: isStatus(status) ? status : undefined,
    },
    sort: { field: "name", direction: "asc" },
    page: readPage(params),
    pageSize: MONITORS_PER_PAGE,
  };
};

export const buildIncidentQuery = (params: SearchParams): QueryOptions<Incident> => {
  const severity = readParam(params, "severidade");

  return {
    search: { term: readParam(params, "busca"), fields: ["title", "code"] },
    match: { severity: isSeverity(severity) ? severity : undefined },
    sort: { field: "startedAt", direction: "desc" },
    page: readPage(params),
    pageSize: INCIDENTS_PER_PAGE,
  };
};
