import { describe, expect, it } from "vitest";
import {
  applyDowntime,
  averageUptime,
  currentStreakDays,
  totalDowntimeMinutes,
} from "@/lib/uptime";
import type { DailyUptime } from "@/types";

const day = (date: string, uptimePercent: number, downtimeMinutes: number): DailyUptime => ({
  date,
  uptimePercent,
  downtimeMinutes,
});

describe("averageUptime", () => {
  it("retorna 100 para histórico vazio", () => {
    expect(averageUptime([])).toBe(100);
  });

  it("calcula a média dos dias", () => {
    const history = [day("2026-08-01", 100, 0), day("2026-08-02", 98, 30)];
    expect(averageUptime(history)).toBe(99);
  });
});

describe("totalDowntimeMinutes", () => {
  it("soma a indisponibilidade de todos os dias", () => {
    const history = [day("2026-08-01", 100, 0), day("2026-08-02", 98, 30), day("2026-08-03", 99, 15)];
    expect(totalDowntimeMinutes(history)).toBe(45);
  });
});

describe("currentStreakDays", () => {
  it("conta dias consecutivos de 100% a partir do fim", () => {
    const history = [day("2026-08-01", 98, 30), day("2026-08-02", 100, 0), day("2026-08-03", 100, 0)];
    expect(currentStreakDays(history)).toBe(2);
  });

  it("é zero quando o último dia teve indisponibilidade", () => {
    const history = [day("2026-08-01", 100, 0), day("2026-08-02", 97, 40)];
    expect(currentStreakDays(history)).toBe(0);
  });
});

describe("applyDowntime", () => {
  it("recalcula uptime ao aplicar indisponibilidade a um dia", () => {
    const history = [day("2026-08-01", 100, 0)];
    const result = applyDowntime(history, "2026-08-01", 72);
    expect(result[0].downtimeMinutes).toBe(72);
    expect(result[0].uptimePercent).toBe(95);
  });

  it("acumula indisponibilidade sobre a já existente", () => {
    const history = [day("2026-08-01", 95, 72)];
    const result = applyDowntime(history, "2026-08-01", 72);
    expect(result[0].downtimeMinutes).toBe(144);
  });

  it("não altera dias diferentes da data informada", () => {
    const history = [day("2026-08-01", 100, 0), day("2026-08-02", 100, 0)];
    const result = applyDowntime(history, "2026-08-01", 30);
    expect(result[1].downtimeMinutes).toBe(0);
  });
});
