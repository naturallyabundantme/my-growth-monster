import { jsPDF } from "jspdf";
import type { MagnetConfig } from "./leadMagnet";

// Brand palette (kept in sync with src/index.css primary).
const INK: [number, number, number] = [15, 23, 42];
const GREEN: [number, number, number] = [12, 168, 96];
const MUTED: [number, number, number] = [100, 116, 139];
const PALE: [number, number, number] = [241, 245, 249];
const WHITE: [number, number, number] = [255, 255, 255];

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 16;
const CONTENT_W = PAGE_W - MARGIN * 2;

export interface AnswersPdfInput {
  magnet: MagnetConfig;
  name: string;
  email: string;
  answers: Record<string, string>;
}

const today = () =>
  new Date().toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const buildAnswersPdf = ({
  magnet,
  name,
  email,
  answers,
}: AnswersPdfInput): jsPDF => {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  let y = 0;

  const newPageIfNeeded = (needed: number) => {
    if (y + needed > PAGE_H - 24) {
      doc.addPage();
      y = 24;
    }
  };

  const sectionTitle = (label: string) => {
    newPageIfNeeded(16);
    doc.setFillColor(...GREEN);
    doc.rect(MARGIN, y, 3, 5, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...INK);
    doc.text(label.toUpperCase(), MARGIN + 7, y + 4.2);
    y += 11;
  };

  // ---- Header band -------------------------------------------------------
  doc.setFillColor(...INK);
  doc.rect(0, 0, PAGE_W, 40, "F");
  doc.setFillColor(...GREEN);
  doc.rect(0, 40, PAGE_W, 1.6, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  doc.setTextColor(...WHITE);
  doc.text("GROWTH MONSTER", MARGIN, 19);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  doc.text(
    "Growth systems built in-house, then handed to your team.",
    MARGIN,
    26,
  );
  doc.text("growthmonster.org", MARGIN, 32);

  doc.setFontSize(8);
  doc.setTextColor(...WHITE);
  doc.text("PERSONALISED ANSWER SHEET", PAGE_W - MARGIN, 19, {
    align: "right",
  });
  doc.setTextColor(148, 163, 184);
  doc.text(today(), PAGE_W - MARGIN, 25, { align: "right" });

  // ---- Title -------------------------------------------------------------
  y = 54;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(19);
  doc.setTextColor(...INK);
  const titleLines = doc.splitTextToSize(magnet.title, CONTENT_W);
  doc.text(titleLines, MARGIN, y);
  y += titleLines.length * 8 + 2;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...MUTED);
  const subLines = doc.splitTextToSize(magnet.subtitle, CONTENT_W);
  doc.text(subLines, MARGIN, y);
  y += subLines.length * 4.8 + 8;

  // ---- Prepared for ------------------------------------------------------
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, y, PAGE_W - MARGIN, y);
  y += 8;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...MUTED);
  doc.text("PREPARED FOR", MARGIN, y);
  y += 6;

  doc.setFontSize(13);
  doc.setTextColor(...INK);
  doc.text(name || "Growth Monster reader", MARGIN, y);
  y += 5.5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...MUTED);
  doc.text(email || "", MARGIN, y);
  y += 12;

  // ---- Answers -----------------------------------------------------------
  sectionTitle("Your answers");

  magnet.questions.forEach((question, index) => {
    const answer = (answers[question.id] || "—").trim();
    const answerLines = doc.splitTextToSize(answer, CONTENT_W - 14);
    const rowHeight = 12 + answerLines.length * 5;

    newPageIfNeeded(rowHeight + 6);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...MUTED);
    doc.text(`${index + 1}. ${question.label.toUpperCase()}`, MARGIN, y);
    y += 5.5;

    doc.setFillColor(...PALE);
    doc.roundedRect(MARGIN, y - 1, CONTENT_W, rowHeight - 3, 2, 2, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...INK);
    doc.text(answerLines, MARGIN + 5, y + 5);

    y += rowHeight + 3;
  });

  // ---- Next moves --------------------------------------------------------
  y += 4;
  sectionTitle("Your next 3 moves");

  magnet.nextSteps.forEach((step, index) => {
    const stepLines = doc.splitTextToSize(step, CONTENT_W - 12);
    const blockHeight = stepLines.length * 5 + 8;
    newPageIfNeeded(blockHeight);

    doc.setFillColor(...GREEN);
    doc.circle(MARGIN + 3, y + 1.5, 3.2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...WHITE);
    doc.text(String(index + 1), MARGIN + 3, y + 2.7, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    doc.setTextColor(...INK);
    doc.text(stepLines, MARGIN + 10, y + 3);

    y += blockHeight;
  });

  // ---- Call to action ----------------------------------------------------
  newPageIfNeeded(30);
  y += 4;
  doc.setFillColor(...INK);
  doc.roundedRect(MARGIN, y, CONTENT_W, 24, 3, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...WHITE);
  doc.text("Want us to build this for you?", MARGIN + 6, y + 9);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225);
  doc.text(
    "Book a growth audit at growthmonster.org — we find the bottleneck and hand you the plan.",
    MARGIN + 6,
    y + 15.5,
  );

  // ---- Footer ------------------------------------------------------------
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p += 1) {
    doc.setPage(p);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(MARGIN, PAGE_H - 16, PAGE_W - MARGIN, PAGE_H - 16);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    doc.text(
      "Growth Monster · Your answers, your next moves.",
      MARGIN,
      PAGE_H - 11,
    );
    doc.text(`Page ${p} of ${pages}`, PAGE_W - MARGIN, PAGE_H - 11, {
      align: "right",
    });
  }

  return doc;
};

export const downloadAnswersPdf = (input: AnswersPdfInput) => {
  const doc = buildAnswersPdf(input);
  doc.save(`growth-monster-${slug(input.magnet.id)}-answers.pdf`);
};
