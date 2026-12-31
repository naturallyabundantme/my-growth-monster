import { describe, it, expect } from "vitest";
import {
  AUDIT_LAYERS,
  SCALE_MOVES,
  SCALE_TITLE,
  computeAuditResult,
} from "@/lib/growthAudit";

const allScores = (score: number) =>
  Object.fromEntries(AUDIT_LAYERS.map((l) => [l.id, score]));

describe("computeAuditResult", () => {
  it("does not invent a bottleneck when every layer is maxed", () => {
    const result = computeAuditResult(allScores(3));

    expect(result.overall).toBe(100);
    expect(result.hasBottleneck).toBe(false);
    expect(result.bottleneckTitle).toBe(SCALE_TITLE);
    expect(result.fixes).toEqual(SCALE_MOVES);
    expect(result.secondaryLabels).toEqual([]);
  });

  it("does not call a solid layer (2/3) a bottleneck", () => {
    const result = computeAuditResult({
      ...allScores(3),
      team: 2,
    });

    expect(result.hasBottleneck).toBe(false);
    // still names the thinnest layer as the scaling focus
    expect(result.bottleneckId).toBe("team");
    expect(result.bottleneckPhase).toBe(
      "Add-on · Performance Coaching & Accountability",
    );
  });

  it("names the weakest layer as the bottleneck when it is genuinely broken", () => {
    const result = computeAuditResult({
      ...allScores(3),
      conversion: 1,
    });

    expect(result.hasBottleneck).toBe(true);
    expect(result.bottleneckId).toBe("conversion");
    expect(result.bottleneckTitle).toBe(
      "Leads are going cold before they convert",
    );
    expect(result.bottleneckPhase).toBe("Month 04+ · Manage & report");
    expect(result.fixes).toHaveLength(3);
  });

  it("flags secondary constraints only when they are also broken", () => {
    const result = computeAuditResult({
      ...allScores(3),
      data: 0,
      crm: 1,
      ai: 2,
    });

    expect(result.hasBottleneck).toBe(true);
    expect(result.bottleneckId).toBe("data");
    expect(result.secondaryLabels).toEqual(["CRM & pipeline ops"]);
  });

  it("scores an empty answer set as critical, not perfect", () => {
    const result = computeAuditResult({});

    expect(result.overall).toBe(0);
    expect(result.hasBottleneck).toBe(true);
  });
});
