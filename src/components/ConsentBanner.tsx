import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getConsentChoice,
  loadAnalytics,
  setConsentChoice,
} from "@/lib/consent";

/**
 * Cookie / analytics consent bar. Analytics tags stay unloaded until the
 * visitor accepts, and the choice is remembered in localStorage.
 */
export const ConsentBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const choice = getConsentChoice();
    if (choice === "granted") {
      loadAnalytics();
    } else if (choice === null) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const accept = () => {
    setConsentChoice("granted");
    loadAnalytics();
    setVisible(false);
  };

  const decline = () => {
    setConsentChoice("denied");
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Analytics cookies"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-border/60 bg-card/98 p-4 shadow-2xl backdrop-blur md:p-5"
    >
      <div className="container mx-auto flex max-w-5xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            We use analytics cookies (Google Analytics, Meta Pixel and Microsoft
            Clarity) to see which pages work and to measure our ads. They stay
            off until you accept.{" "}
            <Link
              to="/privacy"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 gap-2.5">
          <Button
            variant="outline"
            onClick={decline}
            className="rounded-full px-5 font-semibold"
          >
            Only essential
          </Button>
          <Button onClick={accept} className="rounded-full px-5 font-semibold">
            Accept analytics
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConsentBanner;
