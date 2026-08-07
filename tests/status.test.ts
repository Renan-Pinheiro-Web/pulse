import { describe, expect, it } from "vitest";
import {
  incidentDurationMinutes,
  monitorStatus,
  overallSystemStatus,
  ongoingIncidentsFor,
} from "@/lib/status";
import type { Incident } from "@/types";

const makeIncident = (over: Partial<Incident>): Incident => ({
  id: "i-x",
  code: "INC-X",
  monitorId: "m-01",
  title: "Teste",
  severity: "minor",
  startedAt: "2026-08-01T10:00:00.000Z",
  resolvedAt: null,
  updates: [],
  ...over,
});

describe("monitorStatus", () => {
  it("é operacional sem incidentes ativos", () => {
    expect(monitorStatus("m-01", [])).toBe("operational");
  });

  it("fica degradado com incidente menor em aberto", () => {
    const incidents = [makeIncident({ severity: "minor" })];
    expect(monitorStatus("m-01", incidents)).toBe("degraded");
  });

  it("fica fora do ar com incidente crítico", () => {
    const incidents = [makeIncident({ severity: "critical" })];
    expect(monitorStatus("m-01", incidents)).toBe("down");
  });

  it("usa o pior status entre vários incidentes ativos", () => {
    const incidents = [
      makeIncident({ id: "a", severity: "minor" }),
      makeIncident({ id: "b", severity: "major" }),
    ];
    expect(monitorStatus("m-01", incidents)).toBe("down");
  });

  it("ignora incidentes resolvidos", () => {
    const incidents = [makeIncident({ severity: "critical", resolvedAt: "2026-08-01T11:00:00.000Z" })];
    expect(monitorStatus("m-01", incidents)).toBe("operational");
  });

  it("ignora incidentes de outro monitor", () => {
    const incidents = [makeIncident({ monitorId: "m-99", severity: "critical" })];
    expect(monitorStatus("m-01", incidents)).toBe("operational");
  });
});

describe("overallSystemStatus", () => {
  it("é operacional quando tudo está operacional", () => {
    expect(overallSystemStatus(["operational", "operational"])).toBe("operational");
  });

  it("é degradado quando há ao menos um degradado", () => {
    expect(overallSystemStatus(["operational", "degraded"])).toBe("degraded");
  });

  it("é interrupção quando há ao menos um fora do ar", () => {
    expect(overallSystemStatus(["degraded", "down"])).toBe("outage");
  });
});

describe("ongoingIncidentsFor", () => {
  it("retorna só os incidentes ativos do monitor", () => {
    const incidents = [
      makeIncident({ id: "a", monitorId: "m-01" }),
      makeIncident({ id: "b", monitorId: "m-01", resolvedAt: "2026-08-01T11:00:00.000Z" }),
      makeIncident({ id: "c", monitorId: "m-02" }),
    ];
    expect(ongoingIncidentsFor("m-01", incidents)).toHaveLength(1);
  });
});

describe("incidentDurationMinutes", () => {
  it("calcula duração de incidente resolvido", () => {
    const incident = makeIncident({
      startedAt: "2026-08-01T10:00:00.000Z",
      resolvedAt: "2026-08-01T10:45:00.000Z",
    });
    expect(incidentDurationMinutes(incident, new Date("2026-08-01T12:00:00.000Z"))).toBe(45);
  });

  it("usa o momento atual para incidente em aberto", () => {
    const incident = makeIncident({ startedAt: "2026-08-01T10:00:00.000Z", resolvedAt: null });
    const now = new Date("2026-08-01T10:30:00.000Z");
    expect(incidentDurationMinutes(incident, now)).toBe(30);
  });
});
