import React, { useMemo, useState } from "react";
import {
  MessageSquareText,
  Copy,
  Check,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { toast } from "sonner";
import { GoalItem } from "./RoadmapGoalsStep";
import { trackRoadmapMilestone } from "@/lib/tracking";

export const AGENT_URL =
  "https://gemini.google.com/gem/13cM05V-0Sq0D8AkARF0gLE853ceWYBLM?usp=sharing";

export const GOAL_SETTING_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/1QhcZqGzhK2ETW34H8quV6iHKZDxUtMufecXF9NZCDRk/copy";
export const ACTIVITY_TRACKER_URL =
  "https://docs.google.com/spreadsheets/d/1tlCAmguJmmx8Af1URCryk4mDfaulfTQwbEadzoQGeMQ/copy";

interface StarterPromptProps {
  strategyNotes: string;
  systemsNotes: string;
  teamNotes: string;
  goals: GoalItem[];
}

export const buildPrompt = (
  strategyNotes: string,
  systemsNotes: string,
  teamNotes: string,
  goals: GoalItem[],
): string => {
  const hasContent =
    strategyNotes.trim() ||
    systemsNotes.trim() ||
    teamNotes.trim() ||
    goals.some((g) => g.statement.trim());

  const pillar = (label: string, notes: string) =>
    notes.trim()
      ? `${label}:\n${notes.trim()}`
      : `${label}:\n(Not yet reviewed — help me work through this.)`;

  const goalLines = goals
    .map((g, i) => {
      if (!g.statement.trim()) {
        return `Goal ${i + 1}: (Not yet defined — help me pick the right one.)`;
      }
      const parts = [`Goal ${i + 1}: ${g.statement.trim()}`];
      if (g.owner.trim()) parts.push(`  Owner: ${g.owner.trim()}`);
      if (g.due.trim()) parts.push(`  Due: ${g.due.trim()}`);
      if (g.kpis.trim()) parts.push(`  KPIs: ${g.kpis.trim()}`);
      const actions = g.actions.map((a) => a.trim()).filter(Boolean);
      if (actions.length) {
        parts.push(
          `  Key actions:\n${actions.map((a) => `    - ${a}`).join("\n")}`,
        );
      }
      return parts.join("\n");
    })
    .join("\n\n");

  if (!hasContent) {
    return [
      "Hi! I'm starting my 90-Day Growth Roadmap session and I'd love your help.",
      "",
      "I haven't filled in my pillars or goals yet. Can you walk me through the Strategy, Systems & Processes, and Team pillars, then help me define my 3 most important 90-day goals with the right KPIs?",
    ].join("\n");
  }

  return [
    "Hi! Here's where I'm at with my 90-Day Growth Roadmap. I'd love your help refining it.",
    "",
    "Here's my pillar review so far:",
    "",
    pillar("Strategy", strategyNotes),
    "",
    pillar("Systems & Processes", systemsNotes),
    "",
    pillar("Team & Culture", teamNotes),
    "",
    "And here are the 3 goals I'm considering for this sprint:",
    "",
    goalLines,
    "",
    "Based on this, can you:",
    "1. Stress-test my goals against the three pillars — am I missing anything?",
    "2. Suggest a leading (input) + lagging (result) KPI for each goal.",
    "3. Flag the single highest-leverage action I should start this week.",
  ].join("\n");
};

export const RoadmapStarterPrompt: React.FC<StarterPromptProps> = ({
  strategyNotes,
  systemsNotes,
  teamNotes,
  goals,
}) => {
  const [copied, setCopied] = useState(false);

  const prompt = useMemo(
    () => buildPrompt(strategyNotes, systemsNotes, teamNotes, goals),
    [strategyNotes, systemsNotes, teamNotes, goals],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(prompt);
      setCopied(true);
      toast.success(
        "Starter prompt copied! Paste it into your Growth Roadmap Agent chat.",
      );
      trackRoadmapMilestone("starter_prompt_copied");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error(
        "Couldn't copy automatically — select the text and copy manually.",
      );
    }
  };

  return (
    <div
      id="agent"
      className="rounded-3xl border border-border bg-card overflow-hidden shadow-lg scroll-mt-24"
    >
      {/* Header */}
      <div className="flex items-start sm:items-center justify-between gap-4 p-6 md:p-8 border-b border-border bg-secondary/40">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
            <MessageSquareText className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-mono font-bold text-primary uppercase tracking-wider">
              Kick Off Your Chat
            </div>
            <h3 className="text-xl md:text-2xl font-extrabold font-display text-foreground tracking-tight">
              Growth Roadmap Agent
            </h3>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 md:p-8 space-y-4">
        <div className="space-y-3">
          <p className="text-sm text-foreground leading-relaxed font-semibold">
            Get started in 4 steps:
          </p>
          <ol className="space-y-2.5 text-sm text-muted-foreground leading-relaxed">
            <li className="flex items-start gap-2.5">
              <span className="shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center mt-0.5">
                1
              </span>
              <span>
                If you can, work through the{" "}
                <a
                  href="#workshop"
                  className="font-semibold text-primary underline underline-offset-2 hover:opacity-80"
                >
                  Goal Builder
                </a>{" "}
                above — review your pillars, commit to your 3 goals, and assign
                the KPIs that prove they're working.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center mt-0.5">
                2
              </span>
              <span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="font-semibold text-primary underline underline-offset-2 hover:opacity-80 cursor-pointer"
                >
                  Copy the starter prompt
                </button>{" "}
                — it's auto-filled with your pillar notes and goals — and{" "}
                <a
                  href={AGENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackRoadmapMilestone("agent_link_clicked")}
                  className="font-semibold text-primary underline underline-offset-2 hover:opacity-80"
                >
                  open the Agent
                </a>{" "}
                to get targeted, personalised guidance for your 90-day sprint.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center mt-0.5">
                3
              </span>
              <span>
                Or input your goals directly into your{" "}
                <a
                  href={GOAL_SETTING_SHEET_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline underline-offset-2 hover:opacity-80"
                >
                  Goal Setting &amp; KPIs Sheet
                </a>
                .
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center mt-0.5">
                4
              </span>
              <span>
                Track your daily execution using the{" "}
                <a
                  href={ACTIVITY_TRACKER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline underline-offset-2 hover:opacity-80"
                >
                  Input &amp; Activity Tracker
                </a>{" "}
                so you can see what's moving the needle.
              </span>
            </li>
          </ol>
        </div>

        <div className="relative">
          <pre className="max-h-72 overflow-y-auto rounded-2xl bg-muted/60 border border-border p-4 md:p-5 text-xs sm:text-[13px] leading-relaxed text-foreground/90 whitespace-pre-wrap font-mono">
            {prompt}
          </pre>
          <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/80 backdrop-blur border border-border text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-primary" />
            Auto-filled
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoadmapStarterPrompt;
