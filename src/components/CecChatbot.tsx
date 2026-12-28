"use client";

import React, { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";

type Message = {
  id: number;
  sender: "bot" | "user";
  text: string;
  imageDataUrl?: string | null;
};

type BotMode = "guest" | "pro";
type ChatKind = "chat" | "image";
type LangMode = "hinglish" | "en";

type QuotaState = {
  wordsRemaining: number;
  photosRemaining: number;
  wordsLimit: number;
  photosLimit: number;
};

const QUICK_REPLIES = [
  "What is CEC?",
  "Live Tools",
  "Upcoming Apps",
  "Resume Tracker",
  "How to Contact?",
];

function getFallbackReply(input: string): string {
  const q = input.toLowerCase();

  if (q.includes("what is cec") || q.includes("about") || q.includes("corporate eco circle")) {
    return "Corporate Eco Circle (CEC) ek unified digital ecosystem hai jo HRMS, Resume Tracker, Document Converter aur upcoming social apps (REVU, VIRO, NOVRA) ko ek hi roof ke neeche laata hai.";
  }
  if (q.includes("live tool") || q.includes("tools") || q.includes("hrms") || q.includes("converter")) {
    return "Hamare Live & Active Tools:\n• HRMS: Leave, expense, appreciation aur report management.\n• Resume Tracker: Shareable job links, automated screening, 60s English & Hindi voice AI interviews.\n• Document Converter: 20+ smart file utilities ek workspace mein.";
  }
  if (q.includes("resume")) {
    return "Resume Tracker mein Smart Admin & Admin dashboards, rule-based screening, 60-second English/Hindi voice AI interviews, aur candidate rejection appeal workflow milta hai.";
  }
  if (q.includes("upcoming") || q.includes("revu") || q.includes("viro") || q.includes("novra") || q.includes("app")) {
    return "Upcoming Applications pipeline:\n• REVU: Fast aur clean messaging app.\n• VIRO: Meaningful feeds ke liye social media.\n• NOVRA: Community & social networking platform.";
  }
  if (q.includes("why") || q.includes("different")) {
    return "Market mein alag-alag scattered tools ke bajay CEC ek hi login, unified workflows, bilingual (EN/HI) AI screening aur clean admin control deta hai.";
  }
  if (q.includes("contact") || q.includes("support") || q.includes("demo") || q.includes("feedback")) {
    return "Aap website ke Contact ya Feedback section se directly connect kar sakte hain. Agar kisi tool ka demo ya access chahiye, to apna query wahan drop kar dein!";
  }

  return "Main CEC hoon! Aap mujhse CEC, HRMS, Resume Tracker, Document Converter, ya upcoming apps (REVU, VIRO, NOVRA) ke baare mein pooch sakte hain.";
}

function isHomeSlidesScreenActive(): boolean {
  const blocking = document.querySelectorAll(
    '[role="dialog"][aria-modal="true"], [data-quick-links-open="true"], [data-modal-open="true"], [data-drawer-open="true"]'
  );
  for (const el of blocking) {
    if (el.closest("[data-cec-chatbot='true']")) continue;
    const rect = el.getBoundingClientRect();
    const style = window.getComputedStyle(el);
    if (
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      parseFloat(style.opacity) > 0 &&
      rect.width > 120 &&
      rect.height > 120
    ) {
      return false;
    }
  }

  const hero = document.getElementById("hero-cec-page");
  if (!hero) return false;

  const homeContainer =
    (hero.closest('[data-home-screen="true"]') as HTMLElement | null) ||
    (hero.parentElement as HTMLElement | null);

  if (!homeContainer) return false;

  const containerStyle = window.getComputedStyle(homeContainer);
  const containerRect = homeContainer.getBoundingClientRect();
  if (
    containerStyle.display === "none" ||
    containerStyle.visibility === "hidden" ||
    parseFloat(containerStyle.opacity) === 0 ||
    containerRect.height === 0
  ) {
    return false;
  }

  return containerRect.bottom > 80;
}

export default function CecChatbot() {
  const pathname = usePathname();
  const normalizedPath = (pathname || "/").replace(/\/+$/, "") || "/";
  const isHomeRoute = normalizedPath === "/";

  const [allowedOnHomeSlides, setAllowedOnHomeSlides] = useState(false);
  const [open, setOpen] = useState(false);
  const [privateBarOpen, setPrivateBarOpen] = useState(true);
  const [botMode, setBotMode] = useState<BotMode>("guest");
  const [proLockedMsg, setProLockedMsg] = useState(false);
  const [chatKind, setChatKind] = useState<ChatKind>("chat");
  const [lang, setLang] = useState<LangMode>("hinglish");
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [quota, setQuota] = useState<QuotaState>({
    wordsRemaining: 5000,
    photosRemaining: 5,
    wordsLimit: 5000,
    photosLimit: 5,
  });
  const [attachedFile, setAttachedFile] = useState<{
    name: string;
    mime: string;
    base64: string;
  } | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "bot",
      text: "Hi! Main CEC hoon. Free Guest private mode active hai — aapki kya madad kar sakta hoon?",
    },
  ]);

  const endRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isHomeRoute) {
      setOpen(false);
      setAllowedOnHomeSlides(false);
      return;
    }

    let rafId: number | null = null;

    const syncState = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const active = isHomeSlidesScreenActive();
        setAllowedOnHomeSlides(active);
        if (!active) {
          setOpen(false);
        }
      });
    };

    syncState();

    window.addEventListener("scroll", syncState, { passive: true });
    window.addEventListener("resize", syncState);
    window.addEventListener("hashchange", syncState);

    const observer = new MutationObserver(syncState);
    observer.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ["class", "style", "data-state", "aria-hidden", "open"],
    });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", syncState);
      window.removeEventListener("resize", syncState);
      window.removeEventListener("hashchange", syncState);
      observer.disconnect();
    };
  }, [isHomeRoute]);

  useEffect(() => {
    if (!open) return;
    fetch("/api/cec-ai", { method: "GET" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: QuotaState | null) => {
        if (data && typeof data.wordsRemaining === "number") {
          setQuota(data);
        }
      })
      .catch(() => {});
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, proLockedMsg, privateBarOpen]);

  if (!isHomeRoute || !allowedOnHomeSlides) return null;

  const isLocked = botMode === "pro" || proLockedMsg;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const base64 = result.includes(",") ? result.split(",")[1] : "";
      if (base64) {
        setAttachedFile({
          name: file.name,
          mime: file.type || "application/octet-stream",
          base64,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const sendMessage = async (text: string) => {
    if (isLocked) {
      setProLockedMsg(true);
      return;
    }

    const trimmed = text.trim();
    if (!trimmed && !attachedFile) return;

    const displayPrompt =
      trimmed || (attachedFile ? `Analyze: ${attachedFile.name}` : "");

    const userMsg: Message = {
      id: Date.now(),
      sender: "user",
      text: displayPrompt,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setSending(true);

    const payload = {
      mode: chatKind,
      lang,
      prompt: trimmed,
      fileName: attachedFile?.name,
      fileMime: attachedFile?.mime,
      fileBase64: attachedFile?.base64,
    };

    setAttachedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";

    try {
      const res = await fetch("/api/cec-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        text?: string;
        error?: string;
        imageDataUrl?: string | null;
        wordsRemaining?: number;
        photosRemaining?: number;
      };

      if (typeof data.wordsRemaining === "number") {
        setQuota((q) => ({
          ...q,
          wordsRemaining: data.wordsRemaining!,
          photosRemaining:
            typeof data.photosRemaining === "number"
              ? data.photosRemaining
              : q.photosRemaining,
        }));
      }

      const replyText =
        data.error ||
        data.text ||
        (chatKind === "chat" ? getFallbackReply(trimmed) : "Image ready nahi ho payi.");

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: replyText,
          imageDataUrl: data.imageDataUrl || null,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: getFallbackReply(trimmed),
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      data-cec-chatbot="true"
      className="fixed bottom-5 right-5 z-[9999] flex flex-col items-end font-sans"
    >
      {open && (
        <div className="mb-3 w-[340px] sm:w-[390px] h-[515px] rounded-2xl bg-[#141414] border border-[#C59B27]/40 shadow-2xl flex flex-col overflow-hidden text-[#F4F4F2]">
          {/* Header with Private Chat icon button + Lang + Close */}
          <div className="px-3.5 py-2.5 bg-[#1B1B1B] border-b border-[#C59B27]/25 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 shrink-0 rounded-full bg-[#C59B27] text-[#141414] flex items-center justify-center font-black text-xs">
                AI
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold leading-tight truncate">CEC AI</p>
                <p className="text-[10px] text-emerald-400 leading-tight truncate">
                  {isLocked ? "Pro Locked" : "Free Guest • Online"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {/* Private Chat Icon Toggle */}
              <button
                type="button"
                onClick={() => setPrivateBarOpen((prev) => !prev)}
                aria-label="Private Chat"
                title="Private Chat (Free Guest / Pro)"
                className={`h-8 px-2 rounded-lg border text-xs font-semibold flex items-center gap-1 transition ${
                  privateBarOpen
                    ? "border-[#C59B27] bg-[#C59B27]/20 text-[#F4D06F]"
                    : "border-white/15 bg-white/5 text-white/80 hover:border-[#C59B27]/60"
                }`}
              >
                <span aria-hidden="true">🔒</span>
                <span>Pvt</span>
              </button>

              {/* Language toggle */}
              <button
                type="button"
                onClick={() => setLang((l) => (l === "hinglish" ? "en" : "hinglish"))}
                title="Toggle language"
                className="h-8 px-2 rounded-lg border border-white/15 bg-white/5 text-[11px] font-semibold text-white/85 hover:border-[#C59B27]/60 transition"
              >
                {lang === "hinglish" ? "文/A" : "EN"}
              </button>

              {/* Close */}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="h-8 w-8 rounded-lg text-[#F4F4F2]/75 hover:text-white hover:bg-white/10 flex items-center justify-center text-base transition"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Private Chat Tabs: Free Guest (active) + Pro (locked) */}
          {privateBarOpen && (
            <div className="px-3.5 py-2 bg-[#171717] border-b border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setProLockedMsg(false);
                    setBotMode("guest");
                  }}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                    botMode === "guest" && !proLockedMsg
                      ? "bg-[#C59B27] text-[#141414]"
                      : "bg-white/5 text-white/70 hover:text-white"
                  }`}
                >
                  Free Guest
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setBotMode("pro");
                    setProLockedMsg(true);
                  }}
                  aria-disabled="true"
                  className="flex items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-300"
                >
                  <span aria-hidden="true">🔒</span>
                  <span>Pro</span>
                </button>
              </div>

              <span className="text-[10px] text-white/75 truncate">
                {quota.wordsRemaining}w • {quota.photosRemaining}p
              </span>
            </div>
          )}

          {/* Sub-bar: Mode (Chat / Photo) */}
          <div className="px-3.5 py-1.5 bg-[#151515] border-b border-white/10 flex items-center justify-between gap-2 text-[10px] text-white/75">
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={isLocked}
                onClick={() => setChatKind("chat")}
                className={`px-2 py-0.5 rounded font-semibold ${
                  chatKind === "chat"
                    ? "bg-white/15 text-white"
                    : "text-white/50 hover:text-white"
                }`}
              >
                Chat
              </button>
              <button
                type="button"
                disabled={isLocked}
                onClick={() => setChatKind("image")}
                className={`px-2 py-0.5 rounded font-semibold ${
                  chatKind === "image"
                    ? "bg-white/15 text-white"
                    : "text-white/50 hover:text-white"
                }`}
              >
                🖼 Photo
              </button>
            </div>
            <span className="text-white/55">Private Guest Quota</span>
          </div>

          {proLockedMsg && (
            <div className="mx-3 mt-2 rounded-xl border border-amber-400/40 bg-amber-500/15 px-3 py-2 text-xs text-amber-200 flex items-center justify-between gap-2">
              <span>Pro Private Chat abhi locked hai. Free Guest use karo.</span>
              <button
                type="button"
                onClick={() => {
                  setProLockedMsg(false);
                  setBotMode("guest");
                }}
                className="shrink-0 rounded bg-amber-300 px-2 py-0.5 text-[11px] font-bold text-[#141414]"
              >
                Switch
              </button>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 text-sm">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line leading-relaxed ${
                    m.sender === "user"
                      ? "bg-[#C59B27] text-[#141414] font-medium rounded-br-sm"
                      : "bg-[#222222] text-[#F4F4F2] border border-white/10 rounded-bl-sm"
                  }`}
                >
                  {m.text}
                  {m.imageDataUrl && (
                    <img
                      src={m.imageDataUrl}
                      alt="Generated by CEC AI"
                      className="mt-2 rounded-xl max-h-48 w-full object-contain border border-white/10"
                    />
                  )}
                </div>
              </div>
            ))}
            {sending && (
              <div className="text-xs text-[#C59B27] animate-pulse">Thinking...</div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-3 py-2 border-t border-white/10 flex gap-1.5 overflow-x-auto no-scrollbar">
            {QUICK_REPLIES.map((qr) => (
              <button
                key={qr}
                type="button"
                disabled={isLocked || sending}
                onClick={() => sendMessage(qr)}
                className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/5 hover:bg-[#C59B27]/20 border border-white/15 hover:border-[#C59B27]/60 text-[#F4F4F2] disabled:opacity-40 transition"
              >
                {qr}
              </button>
            ))}
          </div>

          {/* Attached File Chip */}
          {attachedFile && (
            <div className="px-3 py-1 bg-[#1D1D1D] border-t border-white/10 flex items-center justify-between text-[11px] text-amber-200">
              <span className="truncate">{attachedFile.name}</span>
              <button
                type="button"
                onClick={() => setAttachedFile(null)}
                className="ml-2 text-white/70 hover:text-white"
              >
                ✕
              </button>
            </div>
          )}

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-2.5 bg-[#1B1B1B] border-t border-white/10 flex items-center gap-1.5"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf,.txt,.csv"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={isLocked || sending}
              onClick={() => fileInputRef.current?.click()}
              title="Attach file"
              className="px-2.5 py-2 rounded-xl bg-[#0F0F0F] border border-white/15 text-xs text-white/80 hover:border-[#C59B27] disabled:opacity-40"
            >
              +
            </button>
            <input
              type="text"
              disabled={isLocked || sending}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isLocked
                  ? "Pro locked — Free Guest chuniye"
                  : chatKind === "image"
                  ? "Photo ka prompt likhein..."
                  : "Apna sawal likhein..."
              }
              className="flex-1 min-w-0 rounded-xl bg-[#0F0F0F] border border-white/15 px-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#C59B27] disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLocked || sending}
              className="px-3 py-2 rounded-xl bg-[#C59B27] hover:bg-[#d8ac32] text-[#141414] font-bold text-sm disabled:opacity-40 transition"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open Private CEC"
        className="h-14 px-4 rounded-full bg-[#C59B27] hover:bg-[#d8ac32] text-[#141414] font-black text-sm shadow-xl flex items-center gap-2 border-2 border-[#141414]/20 transition-transform hover:scale-105"
      >
        <span className="text-base">{open ? "✕" : "AI"}</span>
        <span>{open ? "Close" : "CEC"}</span>
        {!open && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#141414] text-[#F4D06F] px-2 py-0.5 text-[10px] font-bold">
            <span aria-hidden="true">🔒</span>
            <span>Private</span>
          </span>
        )}
      </button>
    </div>
  );
}