import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Home, RotateCcw } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";

const FUNNY_LINES = [
  "Looks like the Growth Monster ate this page.",
  "This page wandered off the growth roadmap.",
  "Even our monster can't find a path here.",
  "You've ventured beyond the funnel — let's get you back.",
  "This URL is more lost than a lead without a sequence.",
];

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(8);
  const [line] = useState(
    () => FUNNY_LINES[Math.floor(Math.random() * FUNNY_LINES.length)],
  );

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  // Friendly auto-redirect countdown back to home.
  useEffect(() => {
    if (countdown <= 0) {
      navigate("/");
      return;
    }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown, navigate]);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 text-center">
      <SEOHead
        title="Page Not Found | Growth Monster"
        description="The page you're looking for doesn't exist. Let's get you back on the growth roadmap."
        canonical="/"
        noIndex
      />

      {/* glow backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_30%,hsl(var(--primary)/0.18),transparent)]" />

      {/* Monster face */}
      <div className="relative z-10 mb-8 select-none">
        <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-[2rem] bg-primary/10 text-7xl shadow-[0_0_40px_-8px_hsl(var(--primary))]">
          🐾
        </div>
        {/* little "404" horns */}
        <div className="mt-3 text-sm font-semibold uppercase tracking-[0.3em] text-primary/70">
          Error 404
        </div>
      </div>

      <h1 className="relative z-10 mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
        Oops! This page got{" "}
        <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          eaten
        </span>
      </h1>

      <p className="relative z-10 mb-2 max-w-md text-lg text-muted-foreground">
        {line}
      </p>
      <p className="relative z-10 mb-8 text-sm text-muted-foreground">
        Taking you home in{" "}
        <span className="font-semibold text-primary">{countdown}</span> seconds…
      </p>

      <div className="relative z-10 flex flex-col items-center gap-3 sm:flex-row">
        <Button
          size="lg"
          asChild
          className="w-full rounded-full px-8 py-6 text-base font-semibold shadow-[0_0_30px_-5px_hsl(var(--primary))] sm:w-auto"
        >
          <a href="/">
            <Home className="mr-2 h-5 w-5" /> Back to Home
          </a>
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={() => {
            setCountdown(8);
            window.location.reload();
          }}
          className="w-full rounded-full border-primary/20 px-8 py-6 text-base font-semibold backdrop-blur-sm hover:bg-primary/10 hover:text-primary sm:w-auto"
        >
          <RotateCcw className="mr-2 h-5 w-5" /> Try Again
        </Button>
      </div>

      <p className="relative z-10 mt-10 text-xs text-muted-foreground/60">
        If you keep landing here, the page may have moved — try the menu above.
      </p>
    </div>
  );
};

export default NotFound;
