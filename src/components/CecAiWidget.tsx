"use client";

import React, { useEffect, useRef, useState } from "react";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  imageDataUrl?: string | null;
  attachmentName?: string | null;
};

type LangMode = "en" | "hinglish";
type ThemeMode = "dark" | "light";
type AccountTier = "guest" | "pro";

const GUEST_STORAGE_KEY = "cec_ai_guest_session_v1";
const PRIVATE_GUEST_STORAGE_KEY = "cec_ai_private_guest_session_v1";
const PRO_PRIVATE_STORAGE_KEY = "cec_ai_pro_private_session_v1";

const WEBSITE_CARDS = [
  {
    id: "cec",
    titleEn: "Corporate Eco Circle",
    titleHi: "Corporate Eco Circle",
    promptEn: "Briefly explain Corporate Eco Circle portal.",
    promptHi: "Corporate Eco Circle portal ke baare me short me batao.",
  },
  {
    id: "apps",
    titleEn: "CEC Application",
    titleHi: "CEC Application",
    promptEn: "Briefly explain CEC applications (REVU, VIRO, NOVRA).",
    promptHi: "CEC applications (REVU, VIRO, NOVRA) short me batao.",
  },
  {
    id: "tools",
    titleEn: "CEC Tools",
    titleHi: "CEC Tools",
    promptEn: "Briefly explain CEC tools (HRMS, Resume Tracker, Document Converter).",
    promptHi: "CEC tools (HRMS, Resume Tracker, Document Converter) short me batao.",
  },
  {
    id: "contact",
    titleEn: "Contact",
    titleHi: "Contact",
    promptEn: "How to contact Corporate Eco Circle or submit feedback/demo requests.",
    promptHi: "Corporate Eco Circle se contact ya demo/feedback kaise bhejein?",
  },
];

const PRO_PACKS = [
  {
    id: "starter",
    name: "Pro Starter",
    price: "₹499 / mo",
    featuresEn: ["25,000 words/day", "50 photos/day", "Priority private queue"],
    featuresHi: ["25,000 words/day", "50 photos/day", "Priority private queue"],
  },
  {
    id: "team",
    name: "Pro Team",
    price: "₹1,499 / mo",
    featuresEn: ["100,000 words/day", "200 photos/day", "Shared workspace history"],
    featuresHi: ["100,000 words/day", "200 photos/day", "Shared workspace history"],
  },
  {
    id: "enterprise",
    name: "Pro Enterprise",
    price: "Custom",
    featuresEn: ["Unlimited quotas", "Custom models & SSO", "Dedicated support"],
    featuresHi: ["Unlimited quotas", "Custom models & SSO", "Dedicated support"],
  },
];

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good morning!";
  if (hour >= 12 && hour < 17) return "Good afternoon!";
  return "Good evening!";
}

function buildWelcomeMessage(
  lang: LangMode,
  isPrivate: boolean,
  tier: AccountTier
): ChatMessage {
  const greeting = getTimeGreeting();
  if (isPrivate && tier === "pro") {
    return {
      id: "welcome-pro",
      role: "assistant",
      text:
        lang === "en"
          ? `${greeting} Pro packs are preview-only right now. Purchase is currently disabled.`
          : `${greeting} Pro packs abhi preview mode mein hain. Purchase filhal disabled hai.`,
    };
  }
  if (isPrivate) {
    return {
      id: "welcome-private",
      role: "assistant",
      text:
        lang === "en"
          ? `${greeting} Private Chat (Free Guest) is active. Upload an image/file for a quick brief or ask questions (5,000 words/day per device).`
          : `${greeting} Private Chat (Free Guest) active hai. Image/file upload karke brief lo ya sawaal poochho (5,000 words/day per device).`,
    };
  }
  return {
    id: "welcome-public",
    role: "assistant",
    text:
      lang === "en"
        ? `${greeting} Welcome to CEC. Ask only about this website, HRMS, Resume Tracker, slides, or navigation.`
        : `${greeting} CEC mein aapka swagat hai. Yahan sirf is website, HRMS, Resume Tracker, slides ya navigation ke baare mein poochhein.`,
  };
}

function isPersonalQuery(prompt: string): boolean {
  const q = prompt.toLowerCase();
  return /\b(my name|who am i|meri umar|my age|girlfriend|boyfriend|crush|marriage|shaadi|family|parents|salary|bank|password|personal life|relationship|love life|mera mood|how do i look)\b/.test(
    q
  );
}

export default function CecAiWidget() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<LangMode>("en");
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [privateChat, setPrivateChat] = useState(false);
  const [tier, setTier] = useState<AccountTier>("guest");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [wordsRemaining, setWordsRemaining] = useState(5000);
  const [photosRemaining, setPhotosRemaining] = useState(5);
  const [attachment, setAttachment] = useState<{
    name: string;
    mime: string;
    base64: string;
    previewUrl?: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const activeStorageKey = !privateChat
    ? GUEST_STORAGE_KEY
    : tier === "pro"
      ? PRO_PRIVATE_STORAGE_KEY
      : PRIVATE_GUEST_STORAGE_KEY;

  const isPrivateGuest = privateChat && tier === "guest";
  const isProView = privateChat && tier === "pro";

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    buildWelcomeMessage("en", false, "guest"),
  ]);

  const handleCloseChat = () => {
    try {
      // Delete website chat + private guest chat, keep Pro private chat
      sessionStorage.removeItem(GUEST_STORAGE_KEY);
      sessionStorage.removeItem(PRIVATE_GUEST_STORAGE_KEY);
    } catch {
      // ignore
    }

    setAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setInput("");
    setLoading(false);

    if (privateChat && tier === "pro") {
      try {
        const savedPro = sessionStorage.getItem(PRO_PRIVATE_STORAGE_KEY);
        const parsed = savedPro ? (JSON.parse(savedPro) as ChatMessage[]) : null;
        setMessages(
          Array.isArray(parsed) && parsed.length > 0
            ? parsed
            : [buildWelcomeMessage(lang, true, "pro")]
        );
      } catch {
        setMessages([buildWelcomeMessage(lang, true, "pro")]);
      }
    } else {
      setTier("guest");
      setMessages([buildWelcomeMessage(lang, privateChat, "guest")]);
    }

    setOpen(false);
  };

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(activeStorageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
          return;
        }
      }
    } catch {
      // ignore
    }
    setMessages([buildWelcomeMessage(lang, privateChat, tier)]);
  }, [activeStorageKey, lang, privateChat, tier]);

  useEffect(() => {
    if (!(privateChat && tier === "guest")) return;
    fetch("/api/cec-ai")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { wordsRemaining?: number; photosRemaining?: number } | null) => {
        if (typeof d?.wordsRemaining === "number") setWordsRemaining(d.wordsRemaining);
        if (typeof d?.photosRemaining === "number") setPhotosRemaining(d.photosRemaining);
      })
      .catch(() => {});
  }, [privateChat, tier]);

  useEffect(() => {
    if (!open) return;
    try {
      sessionStorage.setItem(activeStorageKey, JSON.stringify(messages));
    } catch {
      // ignore
    }
  }, [messages, activeStorageKey, open]);

  useEffect(() => {
    if (!open) return;
    const raf = window.requestAnimationFrame(() => {
      messagesEndRef.current?.scrollIntoView({
        behavior: messages.length <= 1 ? "auto" : "smooth",
        block: "end",
      });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [messages, loading, open, privateChat, tier]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isPrivateGuest) return;
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 6 * 1024 * 1024) {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-err`,
          role: "assistant",
          text: lang === "en" ? "Max file size is 6MB." : "File ka size 6MB se kam hona chahiye.",
        },
      ]);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const commaIdx = result.indexOf(",");
      const base64 = commaIdx >= 0 ? result.slice(commaIdx + 1) : "";
      setAttachment({
        name: file.name,
        mime: file.type || "application/octet-stream",
        base64,
        previewUrl: file.type.startsWith("image/") ? result : undefined,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const runRequest = async (customPrompt?: string) => {
    if (isProView) return;

    const prompt = (customPrompt ?? input).trim();
    if (!prompt && !attachment) return;
    if (loading) return;

    const isImageUpload = Boolean(attachment?.mime.startsWith("image/"));
    const analysisPrompt =
      prompt ||
      (isImageUpload
        ? lang === "en"
          ? "Analyze this image and give a concise brief: main subject, visible text/data, key takeaways, and any issues."
          : "Is image ko analyze karke short brief do: main subject, visible text/data, key points aur koi issue ho to."
        : lang === "en"
          ? "Analyze this attached file and give a concise brief."
          : "Is attached file ko analyze karke short brief do.");

    const userMsg: ChatMessage = {
      id: `${Date.now()}-u`,
      role: "user",
      text: prompt || attachment?.name || "File",
      imageDataUrl: isPrivateGuest ? attachment?.previewUrl || null : null,
      attachmentName: isPrivateGuest ? attachment?.name || null : null,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInput("");

    if (!privateChat && prompt && isPersonalQuery(prompt)) {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-scope`,
          role: "assistant",
          text:
            lang === "en"
              ? "CEC only answers questions about this website (HRMS, Resume Tracker, slides, and navigation)."
              : "CEC sirf is website (HRMS, Resume Tracker, slides aur navigation) ke baare mein jawab deta hai.",
        },
      ]);
      return;
    }

    setLoading(true);

    const payload = {
      mode: "chat" as const,
      prompt: !privateChat
        ? `Answer strictly about CEC website, tools, slides, or navigation. Never discuss personal topics. Query: ${prompt}`
        : attachment
          ? `${analysisPrompt} (File: ${attachment.name})`
          : analysisPrompt,
      lang,
      privateChat,
      trackQuota: isPrivateGuest,
      scope: isPrivateGuest ? "private_guest" : "website_only",
      fileName: isPrivateGuest ? attachment?.name : undefined,
      fileMime: isPrivateGuest ? attachment?.mime : undefined,
      fileBase64: isPrivateGuest ? attachment?.base64 : undefined,
    };
    setAttachment(null);

    try {
      const res = await fetch("/api/cec-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        error?: string;
        text?: string;
        imageDataUrl?: string | null;
        wordsRemaining?: number;
        photosRemaining?: number;
      };

      if (isPrivateGuest) {
        if (typeof data.wordsRemaining === "number") setWordsRemaining(data.wordsRemaining);
        if (typeof data.photosRemaining === "number") setPhotosRemaining(data.photosRemaining);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-a`,
          role: "assistant",
          text: data.error || data.text || "No response.",
          imageDataUrl: isPrivateGuest ? data.imageDataUrl || null : null,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-err`,
          role: "assistant",
          text: lang === "en" ? "Network error while contacting CEC." : "CEC se connect karte waqt error aaya.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const isLight = theme === "light";

  return (
    <div className="fixed bottom-5 right-5 z-50" data-cec-ai="home-hero">
      {open && (
        <div
          className={`mb-3 w-80 sm:w-96 rounded-2xl border shadow-2xl overflow-hidden ${
            isLight
              ? "border-[#C59B27]/45 bg-[#FAF8F3] text-[#171613]"
              : "border-[#C59B27]/40 bg-[#141412] text-[#F5F2EB]"
          }`}
        >
          {/* Top bar: CEC + Private Chat toggle + Theme + Language + Close */}
          <div
            className={`flex items-center justify-between px-3.5 py-2.5 border-b ${
              isLight ? "border-black/10 bg-[#F2EDE2]" : "border-white/10 bg-[#1B1A16]"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="text-sm font-semibold tracking-wide text-[#C59B27]">CEC</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setPrivateChat((p) => {
                    const next = !p;
                    if (!next) setTier("guest");
                    return next;
                  });
                }}
                aria-label="Toggle private chat"
                aria-pressed={privateChat}
                title="Private Chat"
                className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                  privateChat
                    ? "border-[#C59B27] bg-[#C59B27]/20 text-[#C59B27]"
                    : isLight
                      ? "border-black/15 bg-white text-[#171613]"
                      : "border-white/15 bg-white/5 text-[#F5F2EB]"
                }`}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
                aria-label="Toggle theme"
                className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                  isLight ? "border-black/15 bg-white text-[#171613]" : "border-white/15 bg-white/5 text-[#F5F2EB]"
                }`}
              >
                {isLight ? (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={() => setLang((l) => (l === "en" ? "hinglish" : "en"))}
                aria-label="Toggle language"
                data-lang={lang}
                className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                  lang === "hinglish"
                    ? "border-[#C59B27] bg-[#C59B27]/20 text-[#C59B27]"
                    : isLight
                      ? "border-black/15 bg-white text-[#171613]"
                      : "border-white/15 bg-white/5 text-[#F5F2EB]"
                }`}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 8l6 6" />
                  <path d="M4 14l6-6 2-3" />
                  <path d="M2 5h12" />
                  <path d="M7 2h1" />
                  <path d="M22 22l-5-10-5 10" />
                  <path d="M14 18h6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleCloseChat}
                aria-label="Close"
                className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                  isLight ? "text-black/70 hover:bg-black/10" : "text-white/75 hover:bg-white/10"
                }`}
              >
                ✕
              </button>
            </div>
          </div>

          {/* Private Chat options: Free Guest + Pro (no website cards inside Private Chat) */}
          {privateChat && (
            <div
              className={`flex items-center justify-between gap-2 px-3 py-2 border-b text-[11px] ${
                isLight ? "border-black/10 bg-[#F7F3E8]" : "border-white/10 bg-[#171613]"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTier("guest")}
                  className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                    tier === "guest"
                      ? "bg-[#C59B27] text-[#121210]"
                      : isLight
                        ? "bg-white text-black/70 border border-black/10"
                        : "bg-white/5 text-white/70 border border-white/10"
                  }`}
                >
                  Free Guest
                </button>
                <button
                  type="button"
                  onClick={() => setTier("pro")}
                  className={`flex items-center gap-1 rounded-lg border px-2.5 py-1 font-semibold transition ${
                    tier === "pro"
                      ? "border-[#C59B27] bg-[#C59B27]/20 text-[#C59B27]"
                      : "border-amber-500/40 bg-amber-500/15 text-amber-300"
                  }`}
                >
                  <span aria-hidden="true">🔒</span>
                  <span>Pro</span>
                </button>
              </div>

              {tier === "guest" ? (
                <span className="opacity-80">
                  {wordsRemaining}w • {photosRemaining} photos
                </span>
              ) : (
                <span className="text-amber-300/90">
                  {lang === "en" ? "Purchase disabled" : "Purchase band"}
                </span>
              )}
            </div>
          )}

          {/* Main website screen only: 4 website cards */}
          {!privateChat && (
            <div className="p-2.5 grid grid-cols-2 gap-1.5 border-b border-white/10">
              {WEBSITE_CARDS.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => runRequest(lang === "en" ? card.promptEn : card.promptHi)}
                  className={`text-left rounded-xl border px-2.5 py-1.5 text-[11px] font-medium transition ${
                    isLight ? "border-black/10 bg-white hover:border-[#C59B27]" : "border-white/10 bg-white/5 hover:border-[#C59B27]/60"
                  }`}
                >
                  {lang === "en" ? card.titleEn : card.titleHi}
                </button>
              ))}
            </div>
          )}

          {/* Private Chat -> Pro: 3 Pro packs with features & disabled purchase */}
          {isProView ? (
            <div className="max-h-80 overflow-y-auto px-3 py-3 space-y-2.5 text-xs">
              <p className="text-[11px] opacity-80">
                {lang === "en"
                  ? "Select a Pro pack (purchase is currently disabled for all users)."
                  : "Pro packs ke features dekhein (purchase abhi sabhi ke liye disabled hai)."}
              </p>
              {PRO_PACKS.map((pack) => {
                const features = lang === "en" ? pack.featuresEn : pack.featuresHi;
                return (
                  <div
                    key={pack.id}
                    className={`rounded-xl border p-3 space-y-2 ${
                      isLight ? "border-black/15 bg-white" : "border-[#C59B27]/30 bg-white/5"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#C59B27]">{pack.name}</span>
                      <span className="text-[11px] font-semibold">{pack.price}</span>
                    </div>
                    <ul className="space-y-1 text-[11px] opacity-85 list-disc pl-4">
                      {features.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="w-full rounded-lg border border-white/15 bg-white/10 py-1.5 text-[11px] font-semibold opacity-55 cursor-not-allowed"
                    >
                      {lang === "en" ? "Purchase Disabled" : "Purchase Disabled"}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Messages (auto-scrolls on send, reply, image, and open) */
            <div className="max-h-72 overflow-y-auto px-3 py-2.5 space-y-2 text-xs scroll-smooth">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-xl px-3 py-2 leading-relaxed space-y-1.5 ${
                    m.role === "user"
                      ? "ml-8 bg-[#C59B27] text-[#121210] font-medium"
                      : isLight
                        ? "mr-6 bg-black/5 border border-black/10"
                        : "mr-6 bg-white/8 border border-white/10"
                  }`}
                >
                  {isPrivateGuest && m.attachmentName && (
                    <p className="text-[10px] opacity-75">📎 {m.attachmentName}</p>
                  )}
                  {isPrivateGuest && m.imageDataUrl && (
                    <img
                      src={m.imageDataUrl}
                      alt="Uploaded preview"
                      onLoad={() =>
                        messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
                      }
                      className="rounded-lg max-h-40 w-full object-cover"
                    />
                  )}
                  <p className="whitespace-pre-line">{m.text}</p>
                </div>
              ))}
              {loading && <p className="text-[11px] opacity-70">...</p>}
              <div ref={messagesEndRef} />
            </div>
          )}

          {/* Selected attachment preview (Private Chat Free Guest only) */}
          {isPrivateGuest && attachment && (
            <div className="px-3 py-1.5 flex items-center justify-between text-[11px] border-t border-white/10 bg-white/5">
              <span className="truncate">📎 {attachment.name}</span>
              <button type="button" onClick={() => setAttachment(null)} className="ml-2 opacity-75 hover:opacity-100">
                ✕
              </button>
            </div>
          )}

          {/* Input + Attach File (side by side with Send inside Private Chat Free Guest) */}
          {!isProView && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runRequest();
              }}
              className={`flex items-center gap-1.5 p-2.5 border-t ${
                isLight ? "border-black/10 bg-[#F2EDE2]" : "border-white/10 bg-[#11110F]"
              }`}
            >
              {isPrivateGuest && (
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,.pdf,.txt,.csv,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
              )}
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  isPrivateGuest
                    ? lang === "en"
                      ? "Ask or upload image for brief..."
                      : "Poochho ya image upload karke brief lo..."
                    : lang === "en"
                      ? "Ask about the website..."
                      : "Website ke baare mein poochho..."
                }
                className={`flex-1 rounded-xl border px-3 py-2 text-xs focus:outline-none focus:border-[#C59B27] ${
                  isLight ? "border-black/15 bg-white text-[#171613]" : "border-white/15 bg-white/5 text-white"
                }`}
              />
              {isPrivateGuest && (
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Attach image or file"
                  title="Attach image or file for analysis"
                  className="rounded-xl border border-white/15 bg-white/5 px-2.5 py-2 text-xs disabled:opacity-45"
                >
                  📎
                </button>
              )}
              <button
                type="submit"
                aria-label="Send"
                disabled={loading}
                className="rounded-xl bg-[#C59B27] px-3 py-2 text-xs font-semibold text-[#121210] disabled:opacity-50"
              >
                ➤
              </button>
            </form>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="ml-auto flex items-center gap-2 rounded-full border border-[#C59B27]/50 bg-[#161512] px-4 py-2.5 text-sm font-semibold text-[#F2D379] shadow-xl hover:bg-[#22201A]"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span>CEC</span>
      </button>
    </div>
  );
}