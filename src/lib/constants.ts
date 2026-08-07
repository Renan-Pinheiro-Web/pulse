import type { ChannelType, IncidentSeverity, IncidentStage, MonitorCategory, MonitorStatus, MonitorType, SystemStatus, TeamRole } from "@/types";

export const MONITOR_STATUS_LABELS: Record<MonitorStatus, string> = {
  operational: "Operacional",
  degraded: "Degradado",
  down: "Fora do ar",
};

export const SYSTEM_STATUS_LABELS: Record<SystemStatus, string> = {
  operational: "Todos os sistemas operacionais",
  degraded: "Degradação parcial",
  outage: "Interrupção em andamento",
};

export const SEVERITY_LABELS: Record<IncidentSeverity, string> = {
  minor: "Menor",
  major: "Maior",
  critical: "Crítico",
};

export const STAGE_LABELS: Record<IncidentStage, string> = {
  investigando: "Investigando",
  identificado: "Identificado",
  monitorando: "Monitorando",
  resolvido: "Resolvido",
};

export const MONITOR_TYPE_LABELS: Record<MonitorType, string> = {
  http: "HTTP",
  ping: "Ping",
  tcp: "TCP",
};

export const CATEGORY_LABELS: Record<MonitorCategory, string> = {
  core: "Core",
  infra: "Infraestrutura",
  terceiros: "Terceiros",
};

export const CHANNEL_LABELS: Record<ChannelType, string> = {
  email: "E-mail",
  slack: "Slack",
  webhook: "Webhook",
};

export const ROLE_LABELS: Record<TeamRole, string> = {
  admin: "Administrador",
  membro: "Membro",
};

export const MONITORS_PER_PAGE = 8;
export const INCIDENTS_PER_PAGE = 8;
