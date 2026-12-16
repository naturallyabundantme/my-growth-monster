import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Download, Check, ArrowRight, ShieldCheck } from "lucide-react";

interface OptinModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  name: string;
  setName: (val: string) => void;
  email: string;
  setEmail: (val: string) => void;
  phone: string;
  setPhone: (val: string) => void;
  submitted: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const RoadmapOptinModal: React.FC<OptinModalProps> = ({
  isOpen,
  onOpenChange,
  name,
  setName,
  email,
  setEmail,
  phone,
  setPhone,
  submitted,
  onSubmit,
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-card border-border rounded-3xl p-8">
        <DialogHeader>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-2">
            <Download className="w-4 h-4" /> 100% Free Instant Download
          </div>
          <DialogTitle className="text-2xl font-bold text-foreground">
            Get Your 90-Day Growth Blueprint
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Enter your details below to unlock immediate access to the Growth
            Tracking Spreadsheet, Visual Process Maps, and Process Checklist.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-foreground">
              Blueprint Access Unlocked!
            </h4>
            <p className="text-xs text-muted-foreground">
              Redirecting you to your access resources now...
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label htmlFor="roadmap-name" className="text-xs font-semibold">
                Full Name
              </Label>
              <Input
                id="roadmap-name"
                type="text"
                placeholder="e.g. Sarah Jenkins"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-xl text-sm"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="roadmap-email" className="text-xs font-semibold">
                Work Email Address
              </Label>
              <Input
                id="roadmap-email"
                type="email"
                placeholder="sarah@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl text-sm"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="roadmap-phone" className="text-xs font-semibold">
                Phone / Mobile Number
              </Label>
              <Input
                id="roadmap-phone"
                type="tel"
                placeholder="+61 400 000 000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rounded-xl text-sm"
              />
            </div>

            <Button
              type="submit"
              className="w-full rounded-2xl py-6 text-sm font-bold shadow-lg shadow-primary/25 mt-4"
            >
              Access Free 90-Day Blueprint
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-muted-foreground pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              <span>100% Privacy. Zero spam. Unsubscribe anytime.</span>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
