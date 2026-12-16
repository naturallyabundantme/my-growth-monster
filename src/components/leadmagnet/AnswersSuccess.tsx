import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { MagnetConfig } from "@/lib/leadMagnet";
import { downloadAnswersPdf } from "@/lib/answersPdf";

interface AnswersSuccessProps {
  magnet: MagnetConfig;
  name: string;
  email: string;
  answers: Record<string, string>;
  /** Where the visitor continues to after grabbing their PDF. */
  continueHref: string;
  continueLabel: string;
  /** Compact styling for the modal-based opt-ins. */
  dense?: boolean;
}

export const AnswersSuccess = ({
  magnet,
  name,
  email,
  answers,
  continueHref,
  continueLabel,
  dense = false,
}: AnswersSuccessProps) => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    downloadAnswersPdf({ magnet, name, email, answers });
    setDownloaded(true);
  };

  return (
    <div
      className={dense ? "space-y-4 py-2 text-center" : "space-y-5 text-center"}
    >
      <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
      <div className="space-y-1.5">
        <h3 className="text-lg font-bold font-display text-foreground">
          Your answers are in
        </h3>
        <p className="text-sm text-muted-foreground">
          We&apos;ve built your personalised answer sheet. Download the PDF now
          — a copy is also on its way to{" "}
          <span className="font-semibold text-foreground">
            {email || "your inbox"}
          </span>
          .
        </p>
      </div>

      <Button
        type="button"
        onClick={handleDownload}
        className="w-full rounded-xl py-6 font-display font-bold text-base shadow-lg shadow-primary/20"
      >
        <Download className="h-4 w-4" />
        {downloaded ? "Download PDF again" : "Download my PDF"}
      </Button>

      <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <Mail className="h-3.5 w-3.5 text-primary" />
        <span>Check your inbox for your emailed copy.</span>
      </div>

      <Button
        asChild
        variant="ghost"
        className="w-full text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        <Link to={continueHref}>
          {continueLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
};

export default AnswersSuccess;
