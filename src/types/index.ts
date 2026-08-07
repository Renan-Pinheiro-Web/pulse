export const MONITOR_TYPES = ["http", "ping", "tcp"] as const;
export type MonitorType = (typeof MONITOR_TYPES)[number];

export const MONITOR_CATEGORIES = ["core", "infra", "terceiros"] as const;
export type MonitorCategory = (typeof MONITOR_CATEGORIES)[number];

export type MonitorStatus = "operational" | "degraded" | "down";

export type Monitor = {
  id: string;
  slug: string;
  name: string;
  url: string;
  type: MonitorType;
  category: MonitorCategory;
  checkIntervalSeconds: number;
  baselineResponseMs: number;
  createdAt: string;
};

export type DailyUptime = {
  date: string;
  uptimePercent: number;
  downtimeMinutes: number;
};

export type ResponseSample = {
  hour: number;
  responseMs: number;
};

export type MonitorProfile = Monitor & {
  status: MonitorStatus;
  currentResponseMs: number;
  uptime30d: number;
  uptimeHistory: DailyUptime[];
  responseHistory: ResponseSample[];
};

export const INCIDENT_SEVERITIES = ["minor", "major", "critical"] as const;
export type IncidentSeverity = (typeof INCIDENT_SEVERITIES)[number];

export const INCIDENT_STAGES = [
  "investigando",
  "identificado",
  "monitorando",
  "resolvido",
] as const;
export type IncidentStage = (typeof INCIDENT_STAGES)[number];

export type IncidentUpdate = {
  timestamp: string;
  stage: IncidentStage;
  message: string;
};

export type Incident = {
  id: string;
  code: string;
  monitorId: string;
  title: string;
  severity: IncidentSeverity;
  startedAt: string;
  resolvedAt: string | null;
  updates: IncidentUpdate[];
};

export type SystemStatus = "operational" | "degraded" | "outage";

export const TEAM_ROLES = ["admin", "membro"] as const;
export type TeamRole = (typeof TEAM_ROLES)[number];

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: TeamRole;
  joinedAt: string;
};

export const CHANNEL_TYPES = ["email", "slack", "webhook"] as const;
export type ChannelType = (typeof CHANNEL_TYPES)[number];

export type NotificationChannel = {
  id: string;
  type: ChannelType;
  target: string;
  enabled: boolean;
};

export type PlanTier = "inicial" | "crescimento" | "escala";

export type PlanUsage = {
  tier: PlanTier;
  priceLabel: string;
  monitorsUsed: number;
  monitorsLimit: number;
  checksUsed: number;
  checksLimit: number;
  renewsOn: string;
};

export type Paginated<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
};
