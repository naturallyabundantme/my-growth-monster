import React, { useState } from "react";
import {
  Copy,
  FileText,
  FileSpreadsheet,
  Check,
  ChevronDown,
} from "lucide-react";
import { toast } from "sonner";
import { GoalItem } from "./RoadmapGoalsStep";
import { trackRoadmapMilestone } from "@/lib/tracking";

const APPS_SCRIPT_CODE = `function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Roadmap")
      || SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    const goals = data.goals || [];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp","Strategy","Systems","Team","Goal #","Statement","Owner","Due","Actions","KPIs"]);
    }

    goals.forEach((goal, i) => {
      sheet.appendRow([
        data.timestamp || new Date().toISOString(),
        data.strategyNotes || "",
        data.systemsNotes || "",
        data.teamNotes || "",
        i + 1,
        goal.statement || "",
        goal.owner || "",
        goal.due || "",
        (goal.actions || []).filter(a => a && a.trim()).join(" | "),
        goal.kpis || ""
      ]);
    });

    return ContentService.createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}`;

interface ExportSyncProps {
  strategyNotes: string;
  systemsNotes: string;
  teamNotes: string;
  goals: GoalItem[];
  sheetSyncUrl: string;
  setSheetSyncUrl: (url: string) => void;
  persistState: (partial?: any) => void;
}

export const RoadmapExportSync: React.FC<ExportSyncProps> = ({
  strategyNotes,
  systemsNotes,
  teamNotes,
  goals,
  sheetSyncUrl,
  setSheetSyncUrl,
  persistState,
}) => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showHowToSync, setShowHowToSync] = useState(false);

  const generateMarkdown = () => {
    return `# 90-Day Growth Roadmap Workspace

## Step 01: Diagnostic Review

### Pillar 01: Strategy
${strategyNotes.trim() || "_No notes provided._"}

### Pillar 02: Systems & Processes
${systemsNotes.trim() || "_No notes provided._"}

### Pillar 03: Team & Culture
${teamNotes.trim() || "_No notes provided._"}

---

## Step 02: The 3 Main 90-Day Goals

${goals
  .map(
    (g, idx) => `### Goal ${idx + 1}: ${g.statement || "Untitled Goal"}
- **Owner:** ${g.owner || "Unassigned"}
- **Due Date:** ${g.due || "Day 90"}

**Key Actions (The Inputs):**
${
  g.actions
    .filter((a) => a.trim())
    .map((a) => `- ${a}`)
    .join("\n") || "- None defined"
}

**KPIs To Track (Proof It's Working):**
${g.kpis.trim() || "None specified"}
`,
  )
  .join("\n---\n\n")}

---
*Generated via Growth Monster 90-Day Growth Roadmap (growthmonster.org)*
`;
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(generateMarkdown());
    setCopied(true);
    toast.success("Markdown copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
    trackRoadmapMilestone("export_markdown_copied");
  };

  const handleDownloadMarkdown = () => {
    const element = document.createElement("a");
    const file = new Blob([generateMarkdown()], { type: "text/markdown" });
    element.href = URL.createObjectURL(file);
    element.download = "growth-monster-90-day-roadmap.md";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success("Downloaded roadmap.md");
    trackRoadmapMilestone("export_markdown_downloaded");
  };

  const handleDownloadCsv = () => {
    const rows = [
      ["Section", "Pillar / Goal", "Field", "Content"],
      [
        "Diagnostic Review",
        "Strategy",
        "Notes",
        `"${strategyNotes.replace(/"/g, '""')}"`,
      ],
      [
        "Diagnostic Review",
        "Systems & Processes",
        "Notes",
        `"${systemsNotes.replace(/"/g, '""')}"`,
      ],
      [
        "Diagnostic Review",
        "Team & Culture",
        "Notes",
        `"${teamNotes.replace(/"/g, '""')}"`,
      ],
    ];

    goals.forEach((g, idx) => {
      rows.push([
        "Goals",
        `Goal ${idx + 1}`,
        "Goal Statement",
        `"${(g.statement || "").replace(/"/g, '""')}"`,
      ]);
      rows.push([
        "Goals",
        `Goal ${idx + 1}`,
        "Owner",
        `"${(g.owner || "").replace(/"/g, '""')}"`,
      ]);
      rows.push([
        "Goals",
        `Goal ${idx + 1}`,
        "Due",
        `"${(g.due || "").replace(/"/g, '""')}"`,
      ]);
      rows.push([
        "Goals",
        `Goal ${idx + 1}`,
        "Actions",
        `"${g.actions
          .filter((a) => a.trim())
          .join("; ")
          .replace(/"/g, '""')}"`,
      ]);
      rows.push([
        "Goals",
        `Goal ${idx + 1}`,
        "KPIs",
        `"${(g.kpis || "").replace(/"/g, '""')}"`,
      ]);
    });

    const csvContent =
      "data:text/csv;charset=utf-8," + rows.map((e) => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "growth-monster-90-day-roadmap.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Downloaded roadmap.csv");
    trackRoadmapMilestone("export_csv_downloaded");
  };

  const handleSyncToSheets = async () => {
    if (!sheetSyncUrl.trim()) {
      toast.error("Please enter a valid Google Apps Script Web App URL first.");
      return;
    }
    setIsSyncing(true);
    try {
      const payload = {
        timestamp: new Date().toISOString(),
        strategyNotes,
        systemsNotes,
        teamNotes,
        goals,
      };
      await fetch(sheetSyncUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      toast.success("Sync payload dispatched to Google Sheets!");
      trackRoadmapMilestone("sheets_synced");
    } catch {
      toast.error("Failed to connect to Apps Script webhook.");
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="rounded-3xl border border-border bg-card p-6 flex flex-col justify-between">
        <div>
          <h4 className="text-base font-bold font-display text-foreground mb-1">
            Export your workspace
          </h4>
          <p className="text-xs text-muted-foreground mb-4">
            Save as Markdown for Google Docs, or CSV for Google Sheets.
          </p>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <button
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-muted border border-border text-xs font-semibold hover:text-foreground hover:border-primary/40 transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-primary" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              Copy Markdown
            </button>
            <button
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-muted border border-border text-xs font-semibold hover:text-foreground hover:border-primary/40 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              .md File
            </button>
            <button
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary/10 border border-primary/30 text-primary text-xs font-bold hover:bg-primary/20 transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              .csv for Sheets
            </button>
          </div>
        </div>

        <div className="space-y-1.5 text-[11px] text-muted-foreground pt-3 border-t border-border">
          <p>
            <strong className="text-foreground">Google Docs:</strong> download
            the .md file (or copy Markdown), open a new Google Doc →{" "}
            <em>File → Import → Upload</em>, or simply paste.
          </p>
          <p>
            <strong className="text-foreground">Google Sheets:</strong> download
            the .csv, open a new sheet → <em>File → Import → Upload</em> to land
            your review, goals, actions &amp; KPIs in rows.
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-border bg-card p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-base font-bold font-display text-foreground">
              Sync to Google Sheets
            </h4>
            <button
              onClick={handleSyncToSheets}
              disabled={isSyncing}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-95 transition-all shadow-md shadow-primary/20 cursor-pointer disabled:opacity-50"
            >
              {isSyncing ? "Syncing..." : "Sync Now"}
            </button>
          </div>
          <p className="text-xs text-muted-foreground mb-4">
            One-click push of your full workspace into a live Google Sheet.
          </p>

          <div className="space-y-1.5">
            <label className="block text-[11px] font-semibold text-muted-foreground">
              Google Sheets Sync URL{" "}
              <span className="font-mono text-[10px]">
                (Apps Script Web App)
              </span>
            </label>
            <input
              type="url"
              placeholder="https://script.google.com/macros/s/.../exec"
              value={sheetSyncUrl}
              onChange={(e) => {
                setSheetSyncUrl(e.target.value);
                persistState({ sheetSyncUrl: e.target.value });
              }}
              className="w-full px-3 py-2 rounded-xl bg-muted border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary font-mono"
            />
            <p className="text-[11px] text-muted-foreground">
              Add your sync URL to enable one-click sync — or use the .csv
              export above.
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-border mt-3">
          <button
            onClick={() => setShowHowToSync(!showHowToSync)}
            className="inline-flex items-center justify-between w-full text-xs font-semibold text-primary hover:underline cursor-pointer"
          >
            <span>How to connect your Google Sheet (5 steps)</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${showHowToSync ? "rotate-180" : ""}`}
            />
          </button>
          {showHowToSync && (
            <div className="mt-3 text-[11px] text-muted-foreground space-y-3 bg-muted/50 p-4 rounded-xl border border-border">
              <div className="flex gap-2">
                <span className="font-bold text-primary shrink-0">1.</span>
                <span>Open your master tracking Google Sheet</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-primary shrink-0">2.</span>
                <span>
                  Go to <em>Extensions → Apps Script</em>
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-primary shrink-0">3.</span>
                <span>
                  Delete any code in the editor, then paste the ready-made code
                  below (click the button to copy it)
                </span>
              </div>
              <div className="rounded-lg border border-border bg-background p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                    Code.gs
                  </span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(APPS_SCRIPT_CODE);
                      toast.success("Apps Script code copied!");
                    }}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-primary/10 border border-primary/30 text-primary text-[10px] font-bold hover:bg-primary/20 transition-colors cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    Copy code
                  </button>
                </div>
                <pre className="text-[10px] leading-relaxed text-muted-foreground overflow-x-auto whitespace-pre font-mono">
                  {APPS_SCRIPT_CODE}
                </pre>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-primary shrink-0">4.</span>
                <span>
                  Click <em>Deploy → New deployment → Web app</em>, set "Who has
                  access" to <strong>Anyone</strong>, then copy the
                  <em> /exec</em> URL
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-primary shrink-0">5.</span>
                <span>
                  Paste that URL in the field above and click{" "}
                  <strong>Sync Now</strong>
                </span>
              </div>
              <p className="pt-2 text-[10px] text-muted-foreground border-t border-border">
                No coding needed — just copy, paste, and deploy. The script
                appends a row for each of your 3 goals every time you sync.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
