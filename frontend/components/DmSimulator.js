"use client";

import { useState } from "react";
import { Send, Sparkles, Loader2 } from "lucide-react";

const PRESETS = [
  { label: "Sifariş", text: "Salam, 2 ədəd qara qulaqcıq istəyirəm, qiyməti neçəyədir?" },
  { label: "Şikayət", text: "Sifarişim 2 həftədir gəlmir, çox pis xidmətdir!" },
  { label: "Sual", text: "İşiniz bazar günləri açıqdır?" },
];

export default function DmSimulator({ onSend, isLoading }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim() || isLoading) return;
    onSend(text);
    setText("");
  }

  return (
    <div className="bg-surface border border-line rounded-xl p-5 relative overflow-hidden">
      <div
        className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-agent/[0.06] blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="flex items-center gap-2 mb-1.5 relative">
        <Sparkles size={14} className="text-agent" />
        <h2 className="text-sm font-display font-semibold text-ink">
          DM simulyatoru
        </h2>
      </div>
      <p className="text-xs text-muted mb-4 relative">
        Real Instagram bağlantısı olmadan agenti test et — mesaj göndər, agentin
        müstəqil qərarını izlə.
      </p>

      <form onSubmit={handleSubmit} className="space-y-3 relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Müştəri mesajını buraya yaz..."
          rows={3}
          disabled={isLoading}
          className="w-full bg-surface2 border border-line rounded-lg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-1 focus:ring-agent focus:border-agent/50 resize-none transition-colors disabled:opacity-50"
        />
        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setText(p.text)}
                disabled={isLoading}
                className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-surface2 text-muted hover:text-ink hover:bg-line transition-colors disabled:opacity-40"
              >
                {p.label}
              </button>
            ))}
          </div>
          <button
            type="submit"
            disabled={isLoading || !text.trim()}
            className="flex items-center gap-1.5 text-sm font-medium px-4 py-1.5 rounded-lg bg-agent text-base disabled:opacity-40 disabled:cursor-not-allowed hover:bg-agent/90 active:scale-[0.98] transition-all"
          >
            {isLoading ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Analiz olunur
              </>
            ) : (
              <>
                <Send size={13} />
                Göndər
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
