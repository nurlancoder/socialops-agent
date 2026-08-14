"use client";

import { MessageSquare, ShoppingBag, AlertTriangle, Zap } from "lucide-react";

export default function StatsBar({ orders }) {
  const total = orders.length;
  const ordersCount = orders.filter((o) => o.intent === "order").length;
  const complaints = orders.filter((o) => o.intent === "complaint").length;
  const autoHandled = orders.filter((o) => o.intent !== "complaint").length;

  const stats = [
    {
      label: "Bugünkü mesajlar",
      value: total,
      icon: MessageSquare,
      color: "text-ink",
      iconBg: "bg-surface2",
    },
    {
      label: "Sifarişlər",
      value: ordersCount,
      icon: ShoppingBag,
      color: "text-order",
      iconBg: "bg-order/10",
    },
    {
      label: "Diqqət tələb edir",
      value: complaints,
      icon: AlertTriangle,
      color: "text-alert",
      iconBg: "bg-alert/10",
    },
    {
      label: "Müstəqil idarə olundu",
      value: total ? `${Math.round((autoHandled / total) * 100)}%` : "—",
      icon: Zap,
      color: "text-agent",
      iconBg: "bg-agent/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map((s) => {
        const Icon = s.icon;
        return (
          <div
            key={s.label}
            className="bg-surface border border-line rounded-xl px-4 py-3.5 flex items-start justify-between"
          >
            <div>
              <div className={`font-display text-2xl font-semibold ${s.color}`}>
                {s.value}
              </div>
              <div className="text-[11px] text-muted mt-0.5 leading-tight">{s.label}</div>
            </div>
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${s.iconBg} ${s.color}`}>
              <Icon size={13} strokeWidth={2} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
