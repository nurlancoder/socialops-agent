"use client";

import { Brain, Database, Bell, AlertTriangle, Check } from "lucide-react";

const STEP_CONFIG = {
  intent_analysis: { label: "Niyyət təhlili", icon: Brain },
  save_order: { label: "Firestore-a yazma", icon: Database },
  save_local: { label: "Brauzerə yazma", icon: Database },
  owner_notification: { label: "Bildiriş", icon: Bell },
  priority_alert: { label: "Prioritet xəbərdarlıq", icon: AlertTriangle },
};

/**
 * WorkflowTrail — layihənin signature elementi.
 * Backend-in qaytardığı workflowLog.steps massivini hərfi mənada
 * vizuallaşdırır: agent-in HANSI addımları, HANSI ardıcıllıqla,
 * müstəqil şəkildə icra etdiyini göstərir. Bu, "sadəcə chat deyil,
 * real çoxaddımlı hərəkət" fərqləndiricisini vizuala çevirir.
 */
export default function WorkflowTrail({ steps = [] }) {
  if (!steps.length) {
    return (
      <p className="text-xs text-muted font-mono italic">
        Addım tarixçəsi yoxdur
      </p>
    );
  }

  // Eyni addımın "started" və "completed" hallarını birləşdiririk ki,
  // hər addım yalnız bir dəfə, son statusu ilə görünsün.
  const merged = [];
  for (const step of steps) {
    const existing = merged.find((s) => s.step === step.step);
    if (existing) {
      existing.status = step.status;
      existing.orderId = step.orderId || existing.orderId;
    } else {
      merged.push({ ...step });
    }
  }

  return (
    <div className="flex items-center gap-0 overflow-x-auto">
      {merged.map((step, i) => {
        const isLast = i === merged.length - 1;
        const config = STEP_CONFIG[step.step] || { label: step.step, icon: Check };
        const Icon = config.icon;
        const isDone = step.status === "completed" || step.status === "triggered";
        const isSkipped = step.status === "skipped";

        return (
          <div key={step.step} className="flex items-center shrink-0">
            <div className="flex flex-col items-center gap-1.5 px-2 group relative">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                  isSkipped
                    ? "bg-surface2 text-muted"
                    : isDone
                    ? "bg-agent/15 text-agent ring-1 ring-agent/30"
                    : "bg-surface2 text-muted animate-pulse"
                }`}
              >
                <Icon size={13} strokeWidth={2} />
              </div>
              <span className="text-[10px] font-mono text-muted whitespace-nowrap">
                {config.label}
              </span>
            </div>
            {!isLast && (
              <div
                className={`w-6 h-px mb-4 ${isDone ? "bg-agent/40" : "bg-line"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
