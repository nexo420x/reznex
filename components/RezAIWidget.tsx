"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ThinkingOrb } from "thinking-orbs";
import { supabase } from "@/lib/supabase";
import {
  X,
  Send,
  User,
  Copy,
  Check,
  Code2,
  Lock,
  LogIn,
  RefreshCw,
} from "lucide-react";
import { triggerHaptic } from "@/lib/audio-haptics";
import { useTranslations } from "@/context/LocaleContext";
import AuthActionLink from "@/components/AuthActionLink";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const THINKING_STEPS: Array<{
  state: "working" | "searching" | "solving" | "weaving" | "shaping";
  text: string;
}> = [
  { state: "working", text: "RezAI procesează întrebarea..." },
  { state: "searching", text: "Caută în documentație..." },
  { state: "solving", text: "Analizează circuitele și codul..." },
  { state: "weaving", text: "Formulează răspunsul..." },
];

const DEFAULT_INITIAL_MESSAGE: Message = {
  role: "assistant",
  content:
    "Salut! Eu sunt **RezAI**, asistentul tău pentru electronică și cod hardware pe Reznex. Cu ce te pot ajuta azi?",
};

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);
  const t = useTranslations();

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    triggerHaptic("click");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 block w-full max-w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-md">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-3.5 py-1.5 text-[11px] text-slate-300">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-400 min-w-0">
          <Code2 size={13} className="shrink-0" />
          <span className="uppercase tracking-wider font-semibold truncate">
            {language || "code"}
          </span>
        </div>
        <button
          onClick={handleCopyCode}
          className="flex shrink-0 items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[10px] font-medium text-slate-200 hover:bg-slate-700 transition active:scale-95"
        >
          {copied ? (
            <>
              <Check size={12} className="text-emerald-400" />
              <span className="text-emerald-400">{t("rezai.copy", "Copiat!")}</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              <span>{t("rezai.copyCode", "Copiază cod")}</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5 font-mono text-[11px] leading-relaxed text-slate-100 max-w-full">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function RezAIWidget() {
  const t = useTranslations();
  const thinkingSteps = [
    { state: "working" as const, text: t("rezai.thinking.processing", "RezAI procesează întrebarea...") },
    { state: "searching" as const, text: t("rezai.thinking.searching", "Caută în documentație...") },
    { state: "solving" as const, text: t("rezai.thinking.solving", "Analizează circuitele și codul...") },
    { state: "weaving" as const, text: t("rezai.thinking.formulating", "Formulează răspunsul...") },
  ];
  const pathname = usePathname();

  const EXAM_ROUTES = [
    "/login",
    "/register",
    "/pregatire/simulare/clasa-4",
    "/pregatire/simulare",
    "/radio/examen",
    "/maintenance-login",
  ];

  const isExamPage = EXAM_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => { const open = () => setIsOpen(true); window.addEventListener("reznex:open-ai", open); return () => window.removeEventListener("reznex:open-ai", open); }, []);
  const [user, setUser] = useState<any>(null);
  const [userAvatarUrl, setUserAvatarUrl] = useState<string | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isImageViewerOpen, setIsImageViewerOpen] = useState(false);
  useEffect(() => {
    if (!user || pathname === "/login" || pathname === "/register") return;
    try {
      if (sessionStorage.getItem("reznex:resume-rezai") === "1") {
        sessionStorage.removeItem("reznex:resume-rezai");
        // Resume the browser-stored action after auth hydration.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsOpen(true);
      }
    } catch { /* Resume is optional when storage is unavailable. */ }
  }, [user, pathname]);

  useEffect(() => {
    const handleImageViewerChange = (event: Event) => {
      setIsImageViewerOpen(
        (event as CustomEvent<{ open?: boolean }>).detail?.open === true
      );
    };

    window.addEventListener("reznex:image-viewer", handleImageViewerChange);
    return () => window.removeEventListener("reznex:image-viewer", handleImageViewerChange);
  }, []);

  // Referințe
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Blochează scroll-ul paginii din spate pe mobil la deschiderea chatului
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const panel = document.querySelector<HTMLElement>("[data-rezai-panel]");
    if (!panel) return;

    const isolateWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (!(event.target instanceof Element)) return;

      const scrollArea = event.target.closest<HTMLElement>("[data-rezai-scroll]");
      if (!scrollArea || !panel.contains(scrollArea)) return;

      const multiplier = event.deltaMode === WheelEvent.DOM_DELTA_LINE
        ? 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? scrollArea.clientHeight
          : 1;
      const deltaX = event.deltaX * multiplier;
      const deltaY = event.deltaY * multiplier;
      const horizontalArea = event.target.closest<HTMLElement>(".overflow-x-auto");

      if ((event.shiftKey || Math.abs(deltaX) > Math.abs(deltaY)) && horizontalArea) {
        horizontalArea.scrollLeft += deltaX || deltaY;
        return;
      }

      scrollArea.scrollTop += deltaY;
    };

    panel.addEventListener("wheel", isolateWheel, { passive: false });
    return () => panel.removeEventListener("wheel", isolateWheel);
  }, [isOpen]);

  // Supabase Auth logic
  useEffect(() => {
    async function getUserAndProfile() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      const currentUser = session?.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("avatar_url")
          .eq("id", currentUser.id)
          .single();

        if (
          profile?.avatar_url &&
          profile.avatar_url.trim() !== "" &&
          profile.avatar_url.toUpperCase() !== "EMPTY"
        ) {
          setUserAvatarUrl(profile.avatar_url);
        } else {
          setUserAvatarUrl(null);
        }
      } else {
        setUserAvatarUrl(null);
      }
      setIsCheckingAuth(false);
    }

    getUserAndProfile();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        const currentUser = session?.user ?? null;
        setUser(currentUser);

        if (currentUser) {
          const { data: profile } = await supabase
            .from("profiles")
            .select("avatar_url")
            .eq("id", currentUser.id)
            .single();

          if (
            profile?.avatar_url &&
            profile.avatar_url.trim() !== "" &&
            profile.avatar_url.toUpperCase() !== "EMPTY"
          ) {
            setUserAvatarUrl(profile.avatar_url);
          } else {
            setUserAvatarUrl(null);
          }
        } else {
          setUserAvatarUrl(null);
        }
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  // Istoric chat
  const [messages, setMessages] = useState<Message[]>(() => {
    if (typeof window !== "undefined") {
      const savedMessages = sessionStorage.getItem("rezai_chat_history");
      if (savedMessages) {
        try {
          const parsed = JSON.parse(savedMessages);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        } catch (e) {
          console.error("Eroare la parsarea chat-ului din sessionStorage:", e);
        }
      }
    }
    return [DEFAULT_INITIAL_MESSAGE];
  });

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [thinkingStepIndex, setThinkingStepIndex] = useState(0);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      setThinkingStepIndex(0);
      interval = setInterval(() => {
        setThinkingStepIndex((prev) => (prev + 1) % thinkingSteps.length);
      }, 2500);
    } else {
      setThinkingStepIndex(0);
    }
    return () => clearInterval(interval);
  }, [isLoading, thinkingSteps.length]);

  useEffect(() => {
    if (typeof window !== "undefined" && messages.length > 0) {
      sessionStorage.setItem("rezai_chat_history", JSON.stringify(messages));
    }
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isLoading, isOpen, thinkingStepIndex]);

  // Redimensionare automată textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        120
      )}px`;
    }
  }, [input]);

  if (isExamPage) return null;

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    triggerHaptic("send");

    const userMsg = input.trim();
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content: userMsg },
    ];

    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const apiMessages = updatedMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = await res.json();

      if (res.ok && data.reply) {
        setMessages([
          ...updatedMessages,
          { role: "assistant", content: data.reply },
        ]);
      } else {
        setMessages([
          ...updatedMessages,
          {
            role: "assistant",
            content:
              data.error || "Eroare de conexiune. Te rog să încerci din nou.",
          },
        ]);
      }
    } catch (error) {
      console.error("Eroare RezAI Widget:", error);
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: "Nu m-am putut conecta la server.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const currentThinking = thinkingSteps[thinkingStepIndex];

  if (isImageViewerOpen) return null;

  return (
    <div className="font-sans">
      {/* CHAT MODAL / WINDOW */}
      {isOpen && (
        <div data-rezai-panel className="rezai-panel fixed inset-0 z-[99999] flex flex-col overflow-hidden bg-[#fbfaf8] text-slate-900 shadow-2xl">
          {/* Header */}
          <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-black/[0.06] bg-white px-5 py-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50 to-white p-1.5 shadow-sm">
                <Image
                  src="/logo-circle.png"
                  alt="RezAI Icon"
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="flex items-center text-[15px] font-black tracking-tight">
                    <span className="text-slate-950">Rez</span>
                    <span className="ml-0.5 bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                      AI
                    </span>
                  </h3>
                  <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-800">
                    {t("rezai.badge", "Asistent AI")}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[11px] font-medium text-slate-500">
                  {t("rezai.assistant", "Hardware & Electronics Assistant")}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:bg-slate-50 hover:text-slate-950 active:scale-95"
              aria-label={t("rezai.close", "Închide")}
            >
              <X size={16} />
            </button>
          </div>

          {/* Autentificare & Stări */}
          {isCheckingAuth ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-2 text-slate-500 text-xs relative z-10 bg-white">
              <RefreshCw className="h-4 w-4 animate-spin text-amber-500" />
              <span className="font-medium">{t("rezai.checkingAccount", "Se verifică contul...")}</span>
            </div>
          ) : !user ? (
            <div className="flex-1 p-6 flex flex-col items-center justify-center text-center relative z-10 bg-white">
              <div className="w-11 h-11 rounded-2xl bg-slate-950 text-amber-400 flex items-center justify-center mb-3 shadow-md border border-slate-800">
                <Lock size={20} />
              </div>

              <h4 className="text-sm font-bold text-slate-900 mb-1">
                {t("rezai.authRequired", "Autentificare Necesară")}
              </h4>

              <p className="text-[11px] text-slate-600 leading-relaxed mb-6 max-w-[240px]">
                {t("rezai.authDescription", "Conectează-te pe Reznex pentru a accesa asistentul hardware.")}
              </p>

              <div className="w-full max-w-xs space-y-3 pt-2">
   <AuthActionLink intent="rezai" onContinue={() => { try { sessionStorage.setItem("reznex:resume-rezai", "1"); } catch {} }} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#c8f044] px-4 py-3 text-xs font-black text-zinc-950 transition hover:bg-[#b5db30]">
     <LogIn size={14}/>{t("rezai.freeContinue", "Intră gratuit și continuă cu RezAI")}
   </AuthActionLink>
   <p className="text-[11px] font-semibold text-zinc-500">{t("rezai.freeNoCard", "Cont gratuit. Fără card.")}</p>
 </div>
            </div>
          ) : (
            <>
              {/* Istoric Mesaje */}
              <div data-rezai-scroll className="relative z-10 flex w-full min-h-0 max-w-full flex-1 flex-col gap-4 overflow-y-auto overscroll-contain bg-[#f7f6f3] p-4 text-xs sm:gap-5 sm:p-5">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex w-full max-w-full shrink-0 items-end gap-2.5 sm:gap-3 ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950 border border-slate-800 shadow-2xs overflow-hidden mt-0.5 p-1">
                        <Image
                          src="/logo-circle.png"
                          alt="RezAI Bot"
                          width={18}
                          height={18}
                          className="object-contain w-full h-full"
                        />
                      </div>
                    )}

                    <div
                      className={`group relative max-w-[88%] sm:max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed transition-all min-w-0 break-words ${
                        msg.role === "user"
                        ? "rounded-2xl rounded-br-md border border-slate-900 bg-slate-950 text-white shadow-[0_5px_16px_rgba(15,23,42,0.12)]"
                          : "rounded-2xl rounded-bl-md border border-black/[0.06] bg-white text-slate-800 shadow-[0_4px_16px_rgba(15,23,42,0.04)]"
                      }`}
                    >
                      {msg.role === "assistant" ? (
                        <div className="prose prose-xs max-w-none space-y-2 break-words overflow-hidden text-[13px] leading-[1.7] text-slate-800 [overflow-wrap:anywhere] sm:text-[13.5px]">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                              h1: ({ node, ...props }) => (
                                <h1 className="mb-2 mt-1 text-base font-black leading-snug text-slate-950" {...props} />
                              ),
                              h2: ({ node, ...props }) => (
                                <h2 className="mb-2 mt-4 border-b border-slate-100 pb-2 text-sm font-extrabold leading-snug text-slate-950 first:mt-0" {...props} />
                              ),
                              h3: ({ node, ...props }) => (
                                <h3 className="mb-1.5 mt-3 text-[13px] font-extrabold leading-snug text-slate-900 first:mt-0" {...props} />
                              ),
                              blockquote: ({ node, ...props }) => (
                                <blockquote className="my-2 border-l-2 border-amber-400 pl-3 text-slate-600" {...props} />
                              ),
                              hr: () => <hr className="my-3 border-slate-100" />,
                              table: ({ node, ...props }) => (
                                <div className="my-2 w-full max-w-full overflow-x-auto rounded-lg border border-slate-200 bg-slate-50">
                                  <table
                                    className="w-full border-collapse text-left text-[11px]"
                                    {...props}
                                  />
                                </div>
                              ),
                              thead: ({ node, ...props }) => (
                                <thead
                                  className="bg-slate-100 text-slate-900 border-b border-slate-200 font-semibold"
                                  {...props}
                                />
                              ),
                              th: ({ node, ...props }) => (
                                <th
                                  className="px-2.5 py-1.5 font-bold"
                                  {...props}
                                />
                              ),
                              td: ({ node, ...props }) => (
                                <td
                                  className="px-2.5 py-1.5 border-t border-slate-200/60 text-slate-700"
                                  {...props}
                                />
                              ),
                              a: ({ node, href, children, ...props }) => (
                                <a
                                  href={href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-amber-600 hover:text-amber-700 underline font-semibold transition-colors break-all inline-block"
                                  {...props}
                                >
                                  {children}
                                </a>
                              ),
                              strong: ({ node, ...props }) => (
                                <span
                                  className="font-bold text-slate-900"
                                  {...props}
                                />
                              ),
                              p: ({ node, ...props }) => (
                                <div
                                  className="my-1 text-[12px] leading-relaxed break-words"
                                  {...props}
                                />
                              ),
                              ul: ({ node, ...props }) => (
                                <ul
                                  className="my-1 pl-4 list-disc space-y-1"
                                  {...props}
                                />
                              ),
                              ol: ({ node, ...props }) => (
                                <ol
                                  className="my-1 pl-4 list-decimal space-y-1"
                                  {...props}
                                />
                              ),
                              li: ({ node, ...props }) => (
                                <li className="my-0.5 text-[12px]" {...props} />
                              ),
                              code({
                                node,
                                inline,
                                className,
                                children,
                                ...props
                              }: any) {
                                const match = /language-(\w+)/.exec(
                                  className || ""
                                );
                                const codeString = String(children).replace(
                                  /\n$/,
                                  ""
                                );

                                if (!inline) {
                                  return (
                                    <CodeBlock
                                      language={match ? match[1] : ""}
                                      code={codeString}
                                    />
                                  );
                                }

                                return (
                                  <code
                                    className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-[11px] text-slate-800 border border-slate-200 break-words"
                                    {...props}
                                  >
                                    {children}
                                  </code>
                                );
                              },
                            }}
                          >
                            {msg.content}
                          </ReactMarkdown>
                        </div>
                      ) : (
                        <p className="whitespace-pre-wrap text-[12px] font-normal break-words">
                          {msg.content}
                        </p>
                      )}

                      {msg.role === "assistant" && (
                        <button
                          onClick={() => copyToClipboard(msg.content, index)}
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all p-1 text-slate-400 hover:text-slate-700 rounded bg-slate-50 border border-slate-200"
                          title={t("rezai.copyResponse", "Copiază răspunsul")}
                        >
                          {copiedIndex === index ? (
                            <Check size={12} className="text-emerald-600" />
                          ) : (
                            <Copy size={12} />
                          )}
                        </button>
                      )}
                    </div>

                    {msg.role === "user" && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 border border-slate-300 text-slate-700 overflow-hidden mt-0.5">
                        {userAvatarUrl ? (
                          <img
                            src={userAvatarUrl}
                            alt="User Avatar"
                            className="object-cover w-full h-full"
                          />
                        ) : (
                          <User size={13} />
                        )}
                      </div>
                    )}
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-center gap-2.5 text-slate-500 text-[11px] pt-0.5">
                    {/* Icon Avatar */}
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950 border border-slate-800 p-1 shadow-2xs">
                      <Image
                        src="/logo-circle.png"
                        alt="RezAI Bot"
                        width={18}
                        height={18}
                        className="object-contain w-full h-full"
                      />
                    </div>

                    {/* Indicator status dynamic */}
                    <div className="flex items-center gap-2.5 bg-white text-slate-700 px-3.5 py-1.5 rounded-2xl border border-slate-200/80 shadow-xs backdrop-blur-md transition-all duration-300">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden">
                        <ThinkingOrb
                          key={currentThinking.state}
                          state={currentThinking.state}
                        />
                      </div>

                      <span className="font-medium text-slate-600 text-[11px] whitespace-nowrap">
                        {currentThinking.text}
                      </span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Form Input Auto-Expandable */}
                <div className="relative z-10 shrink-0 border-t border-black/[0.06] bg-white px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-3 sm:px-5 sm:pb-5">
                <div className="flex items-end gap-2 rounded-[20px] border border-slate-200 bg-[#f8f8f6] p-2 pl-4 shadow-inner transition-all focus-within:border-amber-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-amber-100/70">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={t("rezai.sendPlaceholder", "Trimite un mesaj lui RezAI...")}
                    rows={1}
                    className="max-h-36 min-h-10 flex-1 resize-none bg-transparent py-2 text-sm font-normal leading-relaxed text-slate-800 outline-none placeholder:text-slate-400"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className="mb-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 shadow-[0_5px_14px_rgba(245,158,11,0.28)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-35 active:scale-95"
                  >
                    <Send size={15} className="text-slate-950" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* FLOATING BUTTON (FIXED NATURAL IN DREAPTA JOS) */}
      {!isOpen && pathname !== "/atelier" && (
        <button
          onClick={() => setIsOpen(true)}
          data-rezai-launcher className="fixed bottom-6 right-5 z-[99999] cursor-pointer select-none"
        >
          <div className="group relative flex items-center gap-2.5 rounded-full bg-slate-950 px-4 py-2.5 text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] border border-slate-800/80 backdrop-blur-md transition-transform hover:scale-105 active:scale-95">
            {/* Ambient Glow */}
            <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-amber-500/20 to-amber-300/10 opacity-75 blur-xs group-hover:opacity-100 transition" />

            <div className="relative flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 border border-slate-700/80 overflow-hidden shrink-0 p-0.5">
              <Image
                src="/logo-circle.png"
                alt="RezAI Icon"
                width={16}
                height={16}
                className="object-contain w-full h-full"
              />
            </div>

            <div className="relative flex items-center text-xs font-bold tracking-wide">
              <span className="text-slate-100">Rez</span>
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent ml-0.5 font-extrabold drop-shadow-[0_0_8px_rgba(245,158,11,0.3)]">
                AI
              </span>
            </div>

            <span className="relative h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b] animate-pulse" />
          </div>
        </button>
      )}
    </div>
  );
}
