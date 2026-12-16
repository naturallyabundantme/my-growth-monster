import React from "react";
import { Target, Plus, Trash2, Save, RotateCcw } from "lucide-react";

export interface GoalItem {
  id: number;
  statement: string;
  owner: string;
  due: string;
  actions: string[];
  kpis: string;
}

interface GoalsStepProps {
  goals: GoalItem[];
  setGoals: (goals: GoalItem[]) => void;
  goalsDefinedCount: number;
  persistState: (partial?: any) => void;
  handleReset: () => void;
  handleManualSave: () => void;
}

export const RoadmapGoalsStep: React.FC<GoalsStepProps> = ({
  goals,
  setGoals,
  goalsDefinedCount,
  persistState,
  handleReset,
  handleManualSave,
}) => {
  const updateGoalField = (
    index: number,
    field: keyof GoalItem,
    value: any,
  ) => {
    const updated = goals.map((g, i) =>
      i === index ? { ...g, [field]: value } : g,
    );
    setGoals(updated);
    persistState({ goals: updated });
  };

  const updateGoalAction = (
    goalIndex: number,
    actionIndex: number,
    value: string,
  ) => {
    const updated = goals.map((g, i) => {
      if (i !== goalIndex) return g;
      const newActions = [...g.actions];
      newActions[actionIndex] = value;
      return { ...g, actions: newActions };
    });
    setGoals(updated);
    persistState({ goals: updated });
  };

  const addGoalAction = (goalIndex: number) => {
    const updated = goals.map((g, i) => {
      if (i !== goalIndex) return g;
      return { ...g, actions: [...g.actions, ""] };
    });
    setGoals(updated);
    persistState({ goals: updated });
  };

  const removeGoalAction = (goalIndex: number, actionIndex: number) => {
    const updated = goals.map((g, i) => {
      if (i !== goalIndex) return g;
      const newActions = g.actions.filter((_, idx) => idx !== actionIndex);
      return { ...g, actions: newActions.length ? newActions : [""] };
    });
    setGoals(updated);
    persistState({ goals: updated });
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-6 md:p-10 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-2">
            <Target className="w-3.5 h-3.5" />
            Step 02 · The 3 Goals
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold font-display text-foreground tracking-tight">
            Define Your 3 Main 90-Day Goals
          </h3>
          <p className="text-sm text-muted-foreground mt-1.5 max-w-2xl">
            From your review, commit to three goals. For each: the actions that
            produce it and the KPIs that prove it's working.
          </p>
        </div>
        <div className="text-xs text-muted-foreground font-mono">
          {goalsDefinedCount}/3 goals defined
        </div>
      </div>

      <div className="space-y-6 mt-6">
        {goals.map((goal, goalIdx) => {
          const isDefined = goal.statement.trim().length > 5;
          return (
            <div
              key={goal.id}
              className="rounded-2xl border border-border bg-muted/40 p-5 md:p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold font-display text-sm">
                    {goalIdx + 1}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Goal {goalIdx + 1}
                  </span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded border ${
                    isDefined
                      ? "bg-primary/20 text-primary border-primary/30 font-bold"
                      : "bg-muted text-muted-foreground border-border"
                  }`}
                >
                  {isDefined ? "Defined" : "Draft"}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-8">
                  <label className="block text-xs font-semibold text-foreground mb-1.5">
                    Goal statement
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Add $250k in new qualified pipeline by Day 90"
                    value={goal.statement}
                    onChange={(e) =>
                      updateGoalField(goalIdx, "statement", e.target.value)
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Owner
                    </label>
                    <input
                      type="text"
                      placeholder="Name / role"
                      value={goal.owner}
                      onChange={(e) =>
                        updateGoalField(goalIdx, "owner", e.target.value)
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-card border border-border text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Due
                    </label>
                    <input
                      type="text"
                      placeholder="Day 90"
                      value={goal.due}
                      onChange={(e) =>
                        updateGoalField(goalIdx, "due", e.target.value)
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-card border border-border text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-2">
                    Key Actions (the inputs)
                  </label>
                  <div className="space-y-2">
                    {goal.actions.map((act, actIdx) => (
                      <div key={actIdx} className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="An action that moves this goal..."
                          value={act}
                          onChange={(e) =>
                            updateGoalAction(goalIdx, actIdx, e.target.value)
                          }
                          className="flex-1 px-3 py-2 rounded-lg bg-card border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                        {goal.actions.length > 1 && (
                          <button
                            onClick={() => removeGoalAction(goalIdx, actIdx)}
                            className="p-1.5 text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                            title="Remove action"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      onClick={() => addGoalAction(goalIdx)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline cursor-pointer pt-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add action
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-2">
                    KPIs to track (proof it's working)
                  </label>
                  <textarea
                    value={goal.kpis}
                    onChange={(e) =>
                      updateGoalField(goalIdx, "kpis", e.target.value)
                    }
                    placeholder="e.g. 40 qualified demos/mo, 22% close rate, $12k avg deal, 3.2x pipeline velocity"
                    rows={3}
                    className="w-full px-3 py-2.5 rounded-lg bg-card border border-border text-xs text-foreground leading-relaxed focus:outline-none focus:ring-1 focus:ring-primary resize-y"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-muted/60 border border-border">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Save className="w-4 h-4 text-primary" />
          <span>
            Workspace autosaves to this browser. Click save to lock it in.
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-border text-muted-foreground text-xs font-semibold hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            onClick={handleManualSave}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-95 transition-all shadow-md shadow-primary/20 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            Save Workspace
          </button>
        </div>
      </div>
    </div>
  );
};
