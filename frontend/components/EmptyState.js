"use client";

import { Inbox } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-12 h-12 rounded-full bg-surface2 flex items-center justify-center mb-4">
        <Inbox size={20} className="text-muted" />
      </div>
      <p className="text-sm text-ink font-medium mb-1">Hələ mesaj yoxdur</p>
      <p className="text-xs text-muted max-w-xs">
        Yuxarıdakı DM simulyatorundan bir mesaj göndər — agent onu təhlil edib
        müstəqil qərar verəcək.
      </p>
    </div>
  );
}
