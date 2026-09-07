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
  UserPlus,
  RefreshCw,
} from "lucide-react";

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

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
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
              <span className="text-emerald-400">Copiat!</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              <span>Copiază cod</span>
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
  const pathname = usePathname();

  const EXAM_ROUTES = [
    "/pregatire/simulare/clasa-4",
    "/pregatire/simulare",
    "/radio/examen",
    "/maintenance-login",
  ];

  const isExamPage = EXAM_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [userAvatarUrl, setUserAvatarUrl] = useState<string | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Stări pentru Drag & Drop & Snapping
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const buttonPosStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const hasDraggedRef = useRef(false);

  // Referințe
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

 // Setare poziție inițială - Garantat colțul din dreapta-jos la prima accesare
useEffect(() => {
  if (typeof window !== "undefined") {
    const updateInitialPosition = () => {
      // Dimensiuni reale sau fallback exact dacă DOM-ul nu e gata
      const btnWidth = buttonRef.current?.offsetWidth || 120;
      const btnHeight = buttonRef.current?.offsetHeight || 44;
      
      const paddingX = 20; // Spațiu elegant din dreapta
      const paddingBottom = 32; // Spațiu elegant de jos

      const initialX = window.innerWidth - btnWidth - paddingX;
      const initialY = window.innerHeight - btnHeight - paddingBottom;

      setPosition({ x: initialX, y: initialY });
    };

    // Rulăm imediat
    updateInitialPosition();

    // Rulăm și după un scurt cadru de randare pentru a sincroniza dimensiunile exacte ale fontului/padding-ului
    const rafId = requestAnimationFrame(updateInitialPosition);
    return () => cancelAnimationFrame(rafId);
  }
}, []);

  // Blochează scroll-ul paginii din spate pe mobil
  useEffect(() => {
    if (isOpen && typeof window !== "undefined") {
      document.body.style.overflow = "hidden";
    } else if (typeof window !== "undefined") {
      document.body.style.overflow = "";
    }
    return () => {
      if (typeof window !== "undefined") document.body.style.overflow = "";
    };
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
        setThinkingStepIndex((prev) => (prev + 1) % THINKING_STEPS.length);
      }, 2500);
    } else {
      setThinkingStepIndex(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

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

  // Logică Dragging & Snapping cu margini de siguranță
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    hasDraggedRef.current = false;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    buttonPosStartRef.current = position || { x: 0, y: 0 };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = e.clientY - dragStartRef.current.y;

    if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
      hasDraggedRef.current = true;
    }

    let newX = buttonPosStartRef.current.x + deltaX;
    let newY = buttonPosStartRef.current.y + deltaY;

    const paddingX = 16;
    const paddingTop = 16;
    const paddingBottom = 24;
    const btnWidth = buttonRef.current?.offsetWidth || 130;
    const btnHeight = buttonRef.current?.offsetHeight || 44;

    newX = Math.max(paddingX, Math.min(window.innerWidth - btnWidth - paddingX, newX));
    newY = Math.max(paddingTop, Math.min(window.innerHeight - btnHeight - paddingBottom, newY));

    setPosition({ x: newX, y: newY });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);

    if (position) {
      const paddingX = 20;
      const paddingTop = 20;
      const paddingBottom = 32;

      const btnWidth = buttonRef.current?.offsetWidth || 130;
      const btnHeight = buttonRef.current?.offsetHeight || 44;

      const snapLeft = position.x < window.innerWidth / 2;
      const snapTop = position.y < window.innerHeight / 2;

      const targetX = snapLeft
        ? paddingX
        : window.innerWidth - btnWidth - paddingX;
      const targetY = snapTop
        ? paddingTop
        : window.innerHeight - btnHeight - paddingBottom;

      setPosition({ x: targetX, y: targetY });
    }

    if (!hasDraggedRef.current) {
      setIsOpen(true);
    }
  };

  const currentThinking = THINKING_STEPS[thinkingStepIndex];

  return (
    <div className="font-sans">
      {/* CHAT MODAL / WINDOW */}
      {isOpen && (
        <div className="fixed inset-0 z-[99999] flex flex-col bg-white sm:bg-white/80 sm:backdrop-blur-xl sm:border sm:border-slate-200/80 sm:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.15)] sm:rounded-3xl sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[600px] sm:w-[420px] transition-all duration-300 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 py-3 text-slate-800 backdrop-blur-md shrink-0 relative z-10">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 border border-slate-800 shadow-sm overflow-hidden shrink-0 p-1">
                <Image
                  src="/vercel.svg"
                  alt="RezAI Icon"
                  width={18}
                  height={18}
                  className="object-contain w-full h-full invert"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs font-bold tracking-wide flex items-center">
                    <span className="text-slate-900">Rez</span>
                    <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent ml-0.5">
                      AI
                    </span>
                  </h3>
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse" />
                </div>
                <p className="text-[10px] text-slate-500 font-medium">
                  Hardware & Electronics Assistant
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 transition border border-slate-200 shadow-2xs active:scale-95"
              aria-label="Închide"
            >
              <X size={16} />
            </button>
          </div>

          {/* Autentificare & Stări */}
          {isCheckingAuth ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-2 text-slate-500 text-xs relative z-10 bg-white">
              <RefreshCw className="h-4 w-4 animate-spin text-amber-500" />
              <span className="font-medium">Se verifică contul...</span>
            </div>
          ) : !user ? (
            <div className="flex-1 p-6 flex flex-col items-center justify-center text-center relative z-10 bg-white">
              <div className="w-11 h-11 rounded-2xl bg-slate-950 text-amber-400 flex items-center justify-center mb-3 shadow-md border border-slate-800">
                <Lock size={20} />
              </div>

              <h4 className="text-sm font-bold text-slate-900 mb-1">
                Autentificare Necesară
              </h4>

              <p className="text-[11px] text-slate-600 leading-relaxed mb-6 max-w-[240px]">
                Conectează-te pe Reznex pentru a accesa asistentul hardware.
              </p>

              <div className="w-full space-y-2.5 max-w-[220px]">
                <a
                  href="/login"
                  className="w-full py-2.5 px-4 bg-slate-950 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-2 shadow-sm active:scale-95 border border-slate-800"
                >
                  <LogIn size={14} className="text-amber-400" />
                  Intră în cont
                </a>

                <a
                  href="/register"
                  className="w-full py-2.5 px-4 bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 rounded-xl font-semibold text-xs transition flex items-center justify-center gap-2 active:scale-95"
                >
                  <UserPlus size={14} />
                  Creează cont
                </a>
              </div>
            </div>
          ) : (
            <>
              {/* Istoric Mesaje */}
              <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3.5 text-xs overscroll-contain relative z-10 bg-slate-50/50 w-full max-w-full">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex gap-2 w-full max-w-full ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950 border border-slate-800 shadow-2xs overflow-hidden mt-0.5 p-1">
                        <Image
                          src="/vercel.svg"
                          alt="RezAI Bot"
                          width={18}
                          height={18}
                          className="object-contain w-full h-full invert"
                        />
                      </div>
                    )}

                    <div
                      className={`group relative max-w-[88%] sm:max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed transition-all min-w-0 break-words ${
                        msg.role === "user"
                          ? "bg-slate-950 text-white rounded-br-xs shadow-sm border border-slate-800"
                          : "bg-white text-slate-800 rounded-bl-xs border border-slate-200/80 shadow-xs"
                      }`}
                    >
                      {msg.role === "assistant" ? (
                        <div className="prose prose-xs max-w-none text-[12px] leading-relaxed text-slate-800 space-y-2 break-words overflow-hidden">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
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
                          title="Copiază răspunsul"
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
                        src="/vercel.svg"
                        alt="RezAI Bot"
                        width={18}
                        height={18}
                        className="object-contain w-full h-full invert"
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
              <div className="border-t border-slate-200/80 bg-white p-3 shrink-0 relative z-10">
                <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 px-3 py-1.5 focus-within:border-slate-400 focus-within:bg-white focus-within:shadow-xs transition-all">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Trimite un mesaj lui RezAI..."
                    rows={1}
                    className="max-h-32 flex-1 resize-none bg-transparent py-1 text-sm sm:text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none font-normal leading-relaxed overflow-y-auto"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white hover:bg-slate-800 disabled:opacity-30 transition font-bold active:scale-95 shadow-xs mb-0.5 border border-slate-800"
                  >
                    <Send size={13} className="text-amber-400" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* FLOATING BUTTON (DRAGGABLE & SNAPPING CORNER) */}
      {!isOpen && position && (
        <div
          ref={buttonRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          style={{
            transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
            transition: isDragging
              ? "none"
              : "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
          className="fixed top-0 left-0 z-[99999] touch-none select-none cursor-grab active:cursor-grabbing"
        >
          <div className="group relative flex items-center gap-2.5 rounded-full bg-slate-950 px-4 py-2.5 text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] border border-slate-800/80 backdrop-blur-md transition-transform hover:scale-105 active:scale-95">
            {/* Ambient Glow */}
            <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-amber-500/20 to-amber-300/10 opacity-75 blur-xs group-hover:opacity-100 transition" />

            <div className="relative flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 border border-slate-700/80 overflow-hidden shrink-0 p-0.5">
              <Image
                src="/vercel.svg"
                alt="RezAI Icon"
                width={16}
                height={16}
                className="object-contain w-full h-full invert"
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
        </div>
      )}
    </div>
  );
}