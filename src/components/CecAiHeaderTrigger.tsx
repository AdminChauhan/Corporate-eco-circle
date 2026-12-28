"use client";

import React, { useState } from "react";

type ChatTier = "guest" | "pro";

export function CecAiHeaderTrigger({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [tier, setTier] = useState<ChatTier>("guest");
  const [proNotice, setProNotice] = useState(false);

  const handleSelectTier = (nextTier: ChatTier) => {
    if (nextTier === "pro") {
      setProNotice(true);
      return;
    }
    setProNotice(false);
    setTier("guest");
  };

  return (
    <div className="relative z-40">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open Private CEC AI Chat"
        title="Private Chat"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/70 bg-white/90 text-slate-900 shadow-sm transition hover:scale-105 dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
      >
        <span aria-hidden="true">💬</span>
      </button>

      {open && (
        <div className="fixed inset-x-3 top-16 z-50 mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-800 dark:bg-slate-950 sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-[440px]">
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-800">
            <div className="flex items-center gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => handleSelectTier("guest")}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  tier === "guest"
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                Free Guest
              </button>

              <button
                type="button"
                onClick={() => handleSelectTier("pro")}
                aria-disabled="true"
                className="flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300"
              >
                <span aria-hidden="true">🔒</span>
                <span>Pro</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Private Chat"
              className="rounded-lg px-2 py-1 text-sm text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              ✕
            </button>
          </div>

          {proNotice && (
            <div className="mb-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-200">
              Pro Private Chat abhi locked hai. Free Guest mode active hai.
            </div>
          )}

          <div className="max-h-[70vh] overflow-y-auto">{children}</div>
        </div>
      )}
    </div>
  );
}