import { describe, it, expect } from "vitest";
import {
  SCALE_MOVES,
  SCALE_TITLE,
  computeAuditResult,
} from "@/lib/growthAudit";
import { findStage, recommendSolution } from "@/lib/stageFinder";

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

/* Stage answers: everything runs through the owner. */
const ownerLed = { setup: "system", pain: "holding", team: "just-me" };

describe("findStage (stage before recommendation)", () => {
  it("returns nothing until a stage question is answered", () => {
    expect(findStage({})).toBeNull();
  });

  it("finds the managed stage when everything runs through the owner", () => {
    const stage = findStage(ownerLed);

    expect(stage?.id).toBe("05");
    expect(stage?.name).toBe("Managed Growth Systems");
    expect(stage?.pains).toHaveLength(3);
  });

  it("anchors on the setup answer, not on the loudest pain", () => {
    const stage = findStage({
      setup: "nothing",
      pain: "quiet-weeks",
      team: "not-built",
    });

    expect(stage?.id).toBe("0a");
  });
});

describe("recommendSolution (stage + numbers)", () => {
  it("recommends the rung that fits the stage", () => {
    const stage = findStage(ownerLed)!;
    const recommendation = recommendSolution(stage, {
      hasBottleneck: false,
      bottleneckId: "retention",
      bottleneckLabel: "Repeat & referral",
    });

    expect(recommendation.rungId).toBe("05");
    expect(recommendation.price).toContain("A$2,997");
  });

  it("never sells ads while follow-up is still leaking", () => {
    const stage = findStage({
      setup: "coaching",
      pain: "quiet-weeks",
      team: "untrained",
    })!;
    const recommendation = recommendSolution(stage, {
      hasBottleneck: true,
      bottleneckId: "booking",
      bottleneckLabel: "Enquiry → booked",
    });

    expect(recommendation.rungId).toBe("02");
    expect(recommendation.orderNote).toContain("ads");
  });

  it("moves to the coaching add-on when a trained team has no accountability", () => {
    const stage = findStage({
      setup: "system",
      pain: "holding",
      team: "no-accountability",
    })!;
    const recommendation = recommendSolution(stage, {
      hasBottleneck: false,
      bottleneckId: "retention",
      bottleneckLabel: "Repeat & referral",
    });

    expect(recommendation.rungId).toBe("06");
  });

  it("adds coaching when the close rate is the constraint", () => {
    const stage = findStage(ownerLed)!;
    const recommendation = recommendSolution(stage, {
      hasBottleneck: true,
      bottleneckId: "close",
      bottleneckLabel: "Close rate",
    });

    expect(recommendation.addOn?.name).toBe(
      "Performance Coaching & Accountability",
    );
  });

  it("adds ads when nothing is broken and the stage is managed", () => {
    const stage = findStage(ownerLed)!;
    const recommendation = recommendSolution(stage, {
      hasBottleneck: false,
      bottleneckId: "retention",
      bottleneckLabel: "Repeat & referral",
    });

    expect(recommendation.addOn?.name).toContain("Ads Growth");
  });
});

describe("computeAuditResult carries the stage", () => {
  it("attaches the stage and the recommended rung to the result", () => {
    const result = computeAuditResult(healthy, ownerLed);

    expect(result.stage?.id).toBe("05");
    expect(result.recommendation?.rungId).toBe("05");
    expect(result.answerLabels["Growth stage"]).toContain("Managed Growth");
  });

  it("leaves the stage empty when the stage questions were skipped", () => {
    const result = computeAuditResult(healthy);

    expect(result.stage).toBeNull();
    expect(result.recommendation).toBeNull();
  });
});
