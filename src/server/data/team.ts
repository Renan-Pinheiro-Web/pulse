import type { NotificationChannel, PlanUsage, TeamMember } from "@/types";

export const teamMembers: TeamMember[] = [
  { id: "u-01", name: "Renan Pinheiro", email: "renan@pulso.app", role: "admin", joinedAt: "2025-11-02T09:00:00.000Z" },
  { id: "u-02", name: "Camila Duarte", email: "camila@pulso.app", role: "admin", joinedAt: "2025-11-05T09:00:00.000Z" },
  { id: "u-03", name: "Thiago Almeida", email: "thiago@pulso.app", role: "membro", joinedAt: "2025-11-20T09:00:00.000Z" },
  { id: "u-04", name: "Bianca Rocha", email: "bianca@pulso.app", role: "membro", joinedAt: "2025-12-08T09:00:00.000Z" },
  { id: "u-05", name: "Felipe Nogueira", email: "felipe@pulso.app", role: "membro", joinedAt: "2026-01-15T09:00:00.000Z" },
];

export const notificationChannels: NotificationChannel[] = [
  { id: "c-01", type: "email", target: "time-ops@pulso.app", enabled: true },
  { id: "c-02", type: "slack", target: "#alertas-producao", enabled: true },
  { id: "c-03", type: "webhook", target: "https://hooks.pulso.app/pagerduty", enabled: true },
  { id: "c-04", type: "email", target: "renan@pulso.app", enabled: false },
];

export const planUsage: PlanUsage = {
  tier: "crescimento",
  priceLabel: "R$ 149/mês",
  monitorsUsed: 12,
  monitorsLimit: 20,
  checksUsed: 84200,
  checksLimit: 150000,
  renewsOn: "2026-09-01T00:00:00.000Z",
};

export const PLAN_OPTIONS: Array<{ tier: PlanUsage["tier"]; label: string; price: string; monitors: number; checks: string }> = [
  { tier: "inicial", label: "Inicial", price: "R$ 49/mês", monitors: 5, checks: "30 mil verificações" },
  { tier: "crescimento", label: "Crescimento", price: "R$ 149/mês", monitors: 20, checks: "150 mil verificações" },
  { tier: "escala", label: "Escala", price: "R$ 399/mês", monitors: 75, checks: "600 mil verificações" },
];
