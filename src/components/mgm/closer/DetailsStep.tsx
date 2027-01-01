import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
} from "lucide-react";
import type { AuditResult } from "@/lib/growthAudit";
import type { InterestOption } from "@/lib/closerFramework";

interface DetailsStepProps {
  name: string;
  onName: (v: string) => void;
  email: string;
  onEmail: (v: string) => void;
  phone: string;
  onPhone: (v: string) => void;
  company: string;
  onCompany: (v: string) => void;
  website: string;
  onWebsite: (v: string) => void;
  interest: string;
  onInterest: (v: string) => void;
  interestOptions: InterestOption[];
  activeInterest: InterestOption;
  audit: AuditResult | null;
}

export const DetailsStep = ({
  name,
  onName,
  email,
  onEmail,
  phone,
  onPhone,
  company,
  onCompany,
  website,
  onWebsite,
  interest,
  onInterest,
  interestOptions,
  activeInterest,
  audit,
}: DetailsStepProps) => (
  <div className="space-y-4">
    <div className="space-y-1.5">
      <Label htmlFor="closer-name" className="text-sm font-semibold">
        Full Name
      </Label>
      <Input
        id="closer-name"
        type="text"
        placeholder="e.g. Alex Smith"
        value={name}
        onChange={(e) => onName(e.target.value)}
        required
        className="rounded-lg border-border bg-background focus:border-primary"
      />
    </div>

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="space-y-1.5">
        <Label htmlFor="closer-email" className="text-sm font-semibold">
          Email Address
        </Label>
        <Input
          id="closer-email"
          type="email"
          placeholder="alex@company.com"
          value={email}
          onChange={(e) => onEmail(e.target.value)}
          required
          className="rounded-lg border-border bg-background focus:border-primary"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="closer-phone" className="text-sm font-semibold">
          Phone
        </Label>
        <Input
          id="closer-phone"
          type="tel"
          placeholder="04XX XXX XXX"
          value={phone}
          onChange={(e) => onPhone(e.target.value)}
          required
          className="rounded-lg border-border bg-background focus:border-primary"
        />
      </div>
    </div>

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="space-y-1.5">
        <Label htmlFor="closer-company" className="text-sm font-semibold">
          Company
        </Label>
        <Input
          id="closer-company"
          type="text"
          placeholder="e.g. Northline Roofing"
          value={company}
          onChange={(e) => onCompany(e.target.value)}
          className="rounded-lg border-border bg-background focus:border-primary"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="closer-website" className="text-sm font-semibold">
          Website
        </Label>
        <Input
          id="closer-website"
          type="text"
          placeholder="yourcompany.com"
          value={website}
          onChange={(e) => onWebsite(e.target.value)}
          className="rounded-lg border-border bg-background focus:border-primary"
        />
      </div>
    </div>

    <div className="space-y-1.5">
      <Label htmlFor="closer-interest" className="text-sm font-semibold">
        I'm interested in
      </Label>
      <Select value={interest} onValueChange={onInterest}>
        <SelectTrigger
          id="closer-interest"
          className="rounded-lg bg-background"
        >
          <SelectValue placeholder="Choose an option" />
        </SelectTrigger>
        <SelectContent>
          {interestOptions.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.value}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {activeInterest.hint}
      </p>
    </div>

    {audit ? (
      <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-primary">
            <Activity className="h-3.5 w-3.5" /> Audit attached
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {audit.overall}/100 · {audit.health.label}
          </span>
        </div>
        <p className="mt-2.5 flex items-start gap-2 text-sm font-semibold text-foreground">
          {audit.hasBottleneck ? (
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          )}
          <span>
            {audit.hasBottleneck
              ? audit.bottleneckLabel
              : "No critical bottleneck"}
            <span className="block text-xs font-normal text-muted-foreground">
              {audit.hasBottleneck
                ? audit.bottleneckTitle
                : `Thinnest layer: ${audit.bottleneckLabel} · ${audit.bottleneckPhase}`}
            </span>
          </span>
        </p>
        <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">
            {audit.hasBottleneck ? "Fix first:" : "Next move:"}
          </span>{" "}
          {audit.fixes[0]}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Your answers
            travel with this request
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ClipboardCheck className="h-3.5 w-3.5 text-primary" /> Nothing gets
            asked twice
          </span>
        </div>
        <a
          href="#growth-audit"
          className="mt-3 inline-block text-xs font-semibold text-primary underline-offset-4 hover:underline"
        >
          Retake the audit
        </a>
      </div>
    ) : (
      <p className="rounded-2xl border border-border/60 bg-secondary/5 p-4 text-center text-xs leading-relaxed text-muted-foreground">
        Not taken the audit yet?{" "}
        <a
          href="#growth-audit"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Run the 2-minute growth audit
        </a>{" "}
        and this survey will be labelled with your bottleneck.
      </p>
    )}
  </div>
);
