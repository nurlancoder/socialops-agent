"use client";

import { ShoppingBag, AlertOctagon, HelpCircle, Ban, Package } from "lucide-react";
import WorkflowTrail from "./WorkflowTrail";
import { formatRelativeTime } from "../lib/formatTime";

const INTENT_STYLES = {
  order: {
    label: "Sifariş",
    icon: ShoppingBag,
    color: "text-order",
    bg: "bg-order/10",
    ring: "ring-order/20",
  },
  complaint: {
    label: "Şikayət",
    icon: AlertOctagon,
    color: "text-alert",
    bg: "bg-alert/10",
    ring: "ring-alert/20",
  },
  question: {
    label: "Sual",
    icon: HelpCircle,
    color: "text-question",
    bg: "bg-question/10",
    ring: "ring-question/20",
  },
  spam: {
    label: "Spam",
    icon: Ban,
    color: "text-muted",
    bg: "bg-muted/10",
    ring: "ring-muted/20",
  },
};

export default function OrderCard({ order, isNew }) {
  const style = INTENT_STYLES[order.intent] || INTENT_STYLES.question;
  const Icon = style.icon;

  return (
    <div
      className={`bg-surface border rounded-xl p-4 transition-all duration-300 ${
        isNew ? "border-agent/40 shadow-[0_0_0_1px_rgba(255,106,26,0.15)]" : "border-line hover:border-line/80"
      }`}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${style.bg} ${style.color}`}
          >
            <Icon size={15} strokeWidth={2} />
          </div>
          <div className="min-w-0 pt-0.5">
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-[11px] font-mono font-medium ${style.color}`}>
                {style.label}
              </span>
              {order.confidence != null && (
                <span className="text-[11px] font-mono text-muted">
                  · {Math.round(order.confidence * 100)}% əminlik
                </span>
              )}
            </div>
            <p className="text-sm text-ink leading-snug">{order.originalMessage}</p>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-[11px] font-mono text-muted">
            {formatRelativeTime(order.createdAt)}
          </div>
          <div className="text-[10px] font-mono text-muted/60 mt-0.5">
            {order.customerId}
          </div>
        </div>
      </div>

      {order.extractedData?.product && (
        <div className="flex items-center gap-1.5 text-xs text-ink/80 mb-3 ml-11 font-mono">
          <Package size={12} className="text-muted" />
          {order.extractedData.product}
          {order.extractedData.quantity ? ` × ${order.extractedData.quantity}` : ""}
        </div>
      )}

      <div className="border-t border-line pt-3 ml-11">
        <WorkflowTrail steps={order.workflowLog?.steps} />
      </div>
    </div>
  );
}
