import React, { useState, useEffect } from "react";
import {
  Eye,
  Target,
  Copy,
  Bot,
  FileSpreadsheet,
  LineChart,
  Gauge,
  RotateCcw,
  Compass,
} from "lucide-react";

interface NavItem {
  id?: string; // scroll target
  label: string;
  icon: React.ElementType;
}

// The full Growth Roadmap process, in order:
// Overview > Goal Builder > Copy Prompt > AI Chat > Record Results >
// Track Performance > Keep Historical Records (CEO Dashboard) > Repeat
const NAV_ITEMS: NavItem[] = [
  { id: "session-guide", label: "Overview", icon: Eye },
  { id: "workshop", label: "Goal Builder", icon: Target },
  { id: "next-steps", label: "Copy Prompt", icon: Copy },
  { id: "next-steps", label: "AI Chat", icon: Bot },
  { id: "record", label: "Record Results", icon: FileSpreadsheet },
  { id: "deliverables", label: "Track Performance", icon: LineChart },
  { id: "ceo-dashboard", label: "CEO Dashboard", icon: Gauge },
  { label: "Repeat", icon: RotateCcw },
];

export const RoadmapSideNav: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("");
  const [open, setOpen] = useState(false);

  // Scroll-spy: highlight the last step whose top has passed the offset line.
  // Iterating in NAV order (which matches page order) and overwriting handles
  // nested anchors (e.g. #ceo-dashboard inside #deliverables) correctly.
  useEffect(() => {
    const offset = 160;
    const onScroll = () => {
      let current = "";
      for (const item of NAV_ITEMS) {
        if (!item.id) continue;
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle step navigation"
        className="lg:hidden fixed bottom-5 right-5 z-50 w-11 h-11 rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30 flex items-center justify-center cursor-pointer"
      >
        <Compass className="w-5 h-5" />
      </button>

      {/* Mobile drawer */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="absolute right-0 top-0 bottom-0 w-64 max-w-[80vw] bg-card border-l border-border p-4 overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider mb-3">
              Your process steps
            </div>
            <SideNavList
              activeId={activeId}
              items={NAV_ITEMS}
              onJump={scrollTo}
              onTop={scrollToTop}
            />
          </div>
        </div>
      )}

      {/* Desktop floating compact icon rail */}
      <aside className="hidden lg:flex fixed top-1/2 -translate-y-1/2 right-3 z-30">
        <div className="rounded-2xl border border-border bg-card/85 backdrop-blur-md shadow-lg p-1.5 flex flex-col gap-1">
          <SideNavList
            activeId={activeId}
            items={NAV_ITEMS}
            onJump={scrollTo}
            onTop={scrollToTop}
            compact
          />
        </div>
      </aside>
    </>
  );
};

const SideNavList: React.FC<{
  activeId: string;
  items: NavItem[];
  onJump: (id: string) => void;
  onTop: () => void;
  compact?: boolean;
}> = ({ activeId, items, onJump, onTop, compact }) => (
  <nav className="flex flex-col gap-1">
    {items.map((item, i) => {
      const Icon = item.icon;
      const isActive = !!item.id && activeId === item.id;

      const handleClick = () => {
        if (item.id) {
          onJump(item.id);
        } else {
          onTop();
        }
      };

      if (compact) {
        return (
          <button
            key={i}
            type="button"
            onClick={handleClick}
            aria-label={item.label}
            aria-current={isActive ? "true" : undefined}
            className={`group relative flex items-center justify-center w-9 h-9 rounded-xl transition-all cursor-pointer ${
              isActive
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            <Icon className="w-4 h-4" />
            <span
              className={`absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full text-[9px] font-bold font-mono flex items-center justify-center ${
                isActive
                  ? "bg-primary-foreground text-primary"
                  : "bg-muted text-muted-foreground border border-border"
              }`}
            >
              {i + 1}
            </span>
            <span className="pointer-events-none absolute right-full mr-2.5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-foreground px-2 py-1 text-[11px] font-semibold text-background opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 z-10">
              {item.label}
            </span>
          </button>
        );
      }

      return (
        <button
          key={i}
          type="button"
          onClick={handleClick}
          aria-current={isActive ? "true" : undefined}
          className={`group inline-flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
            isActive
              ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <span
            className={`flex items-center justify-center w-6 h-6 rounded-lg text-[10px] font-bold font-mono shrink-0 ${
              isActive
                ? "bg-primary-foreground/20 text-primary-foreground"
                : "bg-muted text-muted-foreground group-hover:text-foreground"
            }`}
          >
            {i + 1}
          </span>
          <span className="leading-tight text-left">{item.label}</span>
          <Icon
            className={`w-3.5 h-3.5 ml-auto shrink-0 ${
              isActive ? "opacity-90" : "opacity-0 group-hover:opacity-60"
            }`}
          />
        </button>
      );
    })}
  </nav>
);

export default RoadmapSideNav;
