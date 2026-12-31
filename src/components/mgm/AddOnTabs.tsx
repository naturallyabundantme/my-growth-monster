import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { OFFER } from "@/lib/offer";

const ADD_ONS = OFFER.addOns;

/** Add-ons as tabs. Links like #add-on-ads-growth open the matching tab. */
export const AddOnTabs = () => {
  const [activeId, setActiveId] = useState(ADD_ONS[0].id);

  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.slice(1);
      if (ADD_ONS.some((a) => a.id === id)) setActiveId(id);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const select = (id: string) => {
    setActiveId(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  const active = ADD_ONS.find((a) => a.id === activeId) ?? ADD_ONS[0];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Add-ons"
        className="grid grid-cols-3 gap-1 rounded-2xl border border-border/50 bg-secondary/5 p-1"
      >
        {ADD_ONS.map((addOn) => {
          const selected = addOn.id === active.id;
          return (
            <button
              key={addOn.id}
              id={addOn.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${addOn.id}-panel`}
              onClick={() => select(addOn.id)}
              className={`scroll-mt-28 rounded-xl px-2 py-2 text-xs font-semibold leading-tight transition-colors ${
                selected
                  ? "bg-primary text-primary-foreground shadow"
                  : "text-muted-foreground hover:bg-primary/10 hover:text-foreground"
              }`}
            >
              {addOn.tab}
            </button>
          );
        })}
      </div>

      <div
        id={`${active.id}-panel`}
        role="tabpanel"
        aria-labelledby={active.id}
        className="mt-4 rounded-2xl border border-primary/30 bg-secondary/5 p-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <p className="font-semibold text-foreground">{active.name}</p>
          <p className="font-mono text-sm font-bold text-primary">
            {active.price}
          </p>
        </div>
        <p className="mt-0.5 text-[11px] uppercase tracking-wider text-muted-foreground">
          {active.timing}
        </p>
        <ul className="mt-3 space-y-2">
          {active.includes.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-sm leading-relaxed text-foreground"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {item}
            </li>
          ))}
        </ul>
        {active.notIncluded && (
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Not included:</span>{" "}
            {active.notIncluded.join(" · ")}
          </p>
        )}
      </div>
    </div>
  );
};
