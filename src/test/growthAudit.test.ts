import { describe, it, expect } from "vitest";
import {
  SCALE_MOVES,
  SCALE_TITLE,
  computeAuditResult,
} from "@/lib/growthAudit";

/* Healthy business: every stage at or above the checklist KPIs. */
const healthy = {
  enquiries: 100,
  booked: 35,
  showed: 30,
  won: 9,
  wrongFit: 5,
  jobValue: 2000,
  speed: 3,
  retention: 3,
};

describe("computeAuditResult (Theory of Constraints)", () => {
  it("does not invent a constraint when every stage is on target", () => {
    const result = computeAuditResult(healthy);

    expect(result.overall).toBe(100);
    expect(result.hasBottleneck).toBe(false);
    expect(result.bottleneckTitle).toBe(SCALE_TITLE);
    expect(result.fixes).toEqual(SCALE_MOVES);
    expect(result.secondaryLabels).toEqual([]);
    expect(result.leak).toBeNull();
  });

  it("names show rate as the constraint when it is under 45%", () => {
    const result = computeAuditResult({ ...healthy, showed: 14, won: 4 });

    expect(result.hasBottleneck).toBe(true);
    expect(result.bottleneckId).toBe("show");
    expect(result.checklist).toBe("Show Rates Checklist");
    expect(result.playbookKey).toBe("conversion");
    expect(result.fixes).toHaveLength(3);
  });

  it("estimates the leak in their own numbers", () => {
    // 100 enquiries, 35 booked, 14 showed (40%), 4 won.
    const result = computeAuditResult({ ...healthy, showed: 14, won: 4 });

    expect(result.leak).not.toBeNull();
    expect(result.leak!.fixedJobs).toBeGreaterThan(result.leak!.currentJobs);
    expect(result.leak!.extraRevenue).toBeGreaterThan(0);
  });

  it("routes close rate to sales coaching", () => {
    const result = computeAuditResult({ ...healthy, won: 2 });

    expect(result.bottleneckId).toBe("close");
    expect(result.bottleneckPhase).toBe(
      "Add-on · Performance Coaching & Accountability",
    );
  });

  it("flags untracked numbers before anything else", () => {
    const result = computeAuditResult({ speed: 3, retention: 3 });

    expect(result.bottleneckId).toBe("tracking");
    expect(result.playbookKey).toBe("data");
  });

  it("scores an empty answer set as critical, not perfect", () => {
    const result = computeAuditResult({});

    expect(result.overall).toBe(0);
    expect(result.hasBottleneck).toBe(true);
  });
});
