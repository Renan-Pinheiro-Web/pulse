import { describe, expect, it } from "vitest";
import { usagePercent, usageTone } from "@/lib/plan";

describe("usagePercent", () => {
  it("calcula o percentual de uso", () => {
    expect(usagePercent(50, 200)).toBe(25);
  });

  it("limita em 100 quando ultrapassa", () => {
    expect(usagePercent(250, 200)).toBe(100);
  });

  it("retorna 0 quando o limite é zero", () => {
    expect(usagePercent(10, 0)).toBe(0);
  });
});

describe("usageTone", () => {
  it("é pulse abaixo de 75%", () => {
    expect(usageTone(50)).toBe("pulse");
  });

  it("é amber entre 75 e 89%", () => {
    expect(usageTone(80)).toBe("amber");
  });

  it("é coral a partir de 90%", () => {
    expect(usageTone(95)).toBe("coral");
  });
});
