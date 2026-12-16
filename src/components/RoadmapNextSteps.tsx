import React, { useMemo, useState } from "react";
import { Copy, Check, ListChecks, FileSpreadsheet, Link2 } from "lucide-react";
import { toast } from "sonner";
import { GoalItem } from "./RoadmapGoalsStep";
import { trackRoadmapMilestone } from "@/lib/tracking";
import {
  AGENT_URL,
  GOAL_SETTING_SHEET_URL,
  buildPrompt,
} from "./RoadmapStarterPrompt";

interface NextStepsProps {
  strategyNotes: string;
  systemsNotes: string;
  teamNotes: string;
  goals: GoalItem[];
}

export const RoadmapNextSteps: React.FC<NextStepsProps> = ({
  strategyNotes,
  systemsNotes,
  teamNotes,
  goals,
}) => {
  const [copied, setCopied] = useState(false);
  const [urlCopied, setUrlCopied] = useState(false);

  const prompt = useMemo(
    () => buildPrompt(strategyNotes, systemsNotes, teamNotes, goals),
    [strategyNotes, systemsNotes, teamNotes, goals],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(prompt);
      setCopied(true);
      toast.success("Starter prompt copied!");
      trackRoadmapMilestone("starter_prompt_copied");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error(
        "Couldn't copy automatically — select the text and copy manually.",
      );
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard?.writeText(AGENT_URL);
      setUrlCopied(true);
      toast.success(
        "Agent link copied! Open a new tab and paste it into your address bar.",
      );
      trackRoadmapMilestone("agent_url_copied");
      setTimeout(() => setUrlCopied(false), 2500);
    } catch {
      toast.error("Couldn't copy the link automatically.");
    }
  };

  return (
    <div className="rounded-3xl border border-border bg-card overflow-hidden shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 p-6 md:p-8 border-b border-border bg-secondary/40">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
            <ListChecks className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-mono font-bold text-primary uppercase tracking-wider">
              Your Next Steps
            </div>
            <h3 className="text-xl md:text-2xl font-extrabold font-display text-foreground tracking-tight">
              Turn This Into Your Plan
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Get expert eyes on your 90-day plan
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-95 transition-opacity shadow-md shadow-primary/20 cursor-pointer shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span className="hidden sm:inline">Copy Prompt</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleCopyUrl}
            title="Copy the agent's web address to paste into a new tab"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-secondary text-secondary-foreground border border-border text-sm font-bold hover:opacity-90 transition-opacity shadow-md cursor-pointer shrink-0"
          >
            {urlCopied ? (
              <>
                <Check className="w-4 h-4 text-primary" />
                <span className="hidden sm:inline">Link Copied!</span>
              </>
            ) : (
              <>
                <Link2 className="w-4 h-4" />
                <span className="hidden sm:inline">Copy Agent Link</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 md:p-8 space-y-5">
        <ol className="space-y-3 text-sm text-muted-foreground leading-relaxed">
          <li className="flex items-start gap-2.5">
            <span className="shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center mt-0.5">
              1
            </span>
            <span>
              <button
                type="button"
                onClick={handleCopy}
                className="font-semibold text-primary underline underline-offset-2 hover:opacity-80 cursor-pointer"
              >
                Copy the starter prompt
              </button>{" "}
              — it's auto-filled with your pillar notes and goals above.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center mt-0.5">
              2
            </span>
            <span>
              <button
                type="button"
                onClick={handleCopyUrl}
                className="font-semibold text-primary underline underline-offset-2 hover:opacity-80 cursor-pointer"
              >
                Copy the Agent link
              </button>{" "}
              — this grabs the Growth Roadmap Agent's web address.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center mt-0.5">
              3
            </span>
            <span>
              Open a{" "}
              <strong className="text-foreground font-semibold">
                new browser tab
              </strong>{" "}
              and paste the link into your address bar to launch the agent.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center mt-0.5">
              4
            </span>
            <span>
              Paste your starter prompt into{" "}
              <a
                href={AGENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackRoadmapMilestone("agent_link_clicked")}
                className="font-semibold text-primary underline underline-offset-2 hover:opacity-80"
              >
                the agent chat
              </a>{" "}
              for targeted, personalised guidance for your 90-day sprint.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center mt-0.5">
              5
            </span>
            <span>
              Drop the results straight into your{" "}
              <a
                href={GOAL_SETTING_SHEET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline underline-offset-2 hover:opacity-80 inline-flex items-center gap-1"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                Goal Setting &amp; KPIs Sheet
              </a>{" "}
              to keep your goals, actions and KPIs tracked in one place.
            </span>
          </li>
        </ol>

        <div className="relative">
          <pre className="max-h-64 overflow-y-auto rounded-2xl bg-muted/60 border border-border p-4 md:p-5 text-xs sm:text-[13px] leading-relaxed text-foreground/90 whitespace-pre-wrap font-mono">
            {prompt}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default RoadmapNextSteps;
