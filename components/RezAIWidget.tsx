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
          className="flex shrink-0 items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[10px] font-medium text-slate-200 hover:bg-slate-700 transition"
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

  if (isExamPage) return null;

  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [userAvatarUrl, setUserAvatarUrl] = useState<string | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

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

  const messagesEndRef = useRef<HTMLDivElement>(null);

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

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput("");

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
          content: "❌ Nu m-am putut conecta la server.",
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

  const currentThinking = THINKING_STEPS[thinkingStepIndex];

  return (
    <div className="font-sans">
      {isOpen && (
        <div className="fixed inset-0 w-screen h-[100dvh] max-w-full z-[10000] flex flex-col bg-white sm:bg-white/70 backdrop-blur-xl sm:border sm:border-white/80 sm:shadow-[0_20px_50px_rgba(0,0,0,0.1)] sm:rounded-3xl sm:fixed sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[580px] sm:w-[400px] transition-all duration-300 overflow-hidden">
          
          <div className="flex items-center justify-between border-b border-slate-200/60 bg-white/80 px-4 py-3 text-slate-800 backdrop-blur-md shrink-0 relative z-10">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-slate-200/80 shadow-2xs overflow-hidden shrink-0 p-1">
                <Image
                  src="/vercel.svg"
                  alt="RezAI Icon"
                  width={20}
                  height={20}
                  className="object-contain w-full h-full"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs font-bold text-slate-900 tracking-wide">
                    RezAI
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
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 transition border border-slate-200/80 shadow-2xs active:scale-95"
              aria-label="Închide"
            >
              <X size={16} />
            </button>
          </div>

          {isCheckingAuth ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-2 text-slate-500 text-xs relative z-10">
              <RefreshCw className="h-4 w-4 animate-spin text-cyan-600" />
              <span className="font-medium">Se verifică contul...</span>
            </div>
          ) : !user ? (
            <div className="flex-1 p-6 flex flex-col items-center justify-center text-center relative z-10">
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center mb-3 text-slate-700 shadow-sm">
                <Lock size={18} />
              </div>

              <h4 className="text-sm font-bold text-slate-900 mb-1">
                Autentificare Necesară
              </h4>

              <p className="text-[11px] text-slate-600 leading-relaxed mb-5 max-w-[240px]">
                Conectează-te pe Reznex pentru a accesa asistentul hardware.
              </p>

              <div className="w-full space-y-2 max-w-[220px]">
                <a
                  href="/login"
                  className="w-full py-2 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-2 shadow-sm active:scale-95"
                >
                  <LogIn size={14} />
                  Intră în cont
                </a>

                <a
                  href="/register"
                  className="w-full py-2 px-4 bg-white/80 hover:bg-white text-slate-800 border border-slate-200/80 rounded-xl font-medium text-xs transition flex items-center justify-center gap-2 shadow-2xs active:scale-95"
                >
                  <UserPlus size={14} />
                  Creează cont
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3.5 text-xs overscroll-contain relative z-10 bg-slate-50/40 w-full max-w-full">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex gap-2 w-full max-w-full ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white border border-slate-200/80 shadow-2xs overflow-hidden mt-0.5 p-1">
                        <Image
                          src="/vercel.svg"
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
                          ? "bg-slate-900 text-white rounded-br-xs shadow-sm"
                          : "bg-white text-slate-800 rounded-bl-xs border border-slate-200/60 shadow-xs"
                      }`}
                    >
                      {msg.role === "assistant" ? (
                        <div className="prose prose-xs max-w-none text-[12px] leading-relaxed text-slate-800 space-y-2 break-words overflow-hidden">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                              table: ({ node, ...props }) => (
                                <div className="my-2 w-full max-w-full overflow-x-auto rounded-lg border border-slate-200 bg-slate-50/50">
                                  <table
                                    className="w-full border-collapse text-left text-[11px]"
                                    {...props}
                                  />
                                </div>
                              ),
                              thead: ({ node, ...props }) => (
                                <thead
                                  className="bg-slate-100/80 text-slate-900 border-b border-slate-200 font-semibold"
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
                                  className="text-blue-600 hover:text-blue-800 underline font-semibold transition-colors break-all inline-block"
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
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white border border-slate-200/80 shadow-2xs overflow-hidden p-1">
                      <Image
                        src="/vercel.svg"
                        alt="RezAI Bot"
                        width={18}
                        height={18}
                        className="object-contain w-full h-full"
                      />
                    </div>
                    
                    <div className="flex items-center gap-2.5 bg-white text-slate-700 px-3.5 py-1.5 rounded-2xl border border-slate-200/80 shadow-xs backdrop-blur-md transition-all duration-300">
                      <div className="flex items-center justify-center">
                        <ThinkingOrb
                          key={currentThinking.state}
                          state={currentThinking.state}
                          size={20}
                        />
                      </div>
                      <span className="font-medium text-slate-600 text-[11px] animate-fade-in">
                        {currentThinking.text}
                      </span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="border-t border-slate-200/80 bg-white p-3 shrink-0 relative z-10">
                <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50/50 px-3 py-1.5 focus-within:border-slate-400 focus-within:bg-white focus-within:shadow-xs transition-all">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Trimite un mesaj lui RezAI..."
                    rows={1}
                    className="max-h-24 flex-1 resize-none bg-transparent py-1 text-base sm:text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none font-normal"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-30 transition font-bold active:scale-95 shadow-xs"
                  >
                    <Send size={12} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-[9999] flex items-center gap-2.5 rounded-full border border-white/80 bg-white/80 px-4 py-2.5 text-slate-800 shadow-lg backdrop-blur-md transition-all hover:bg-white hover:scale-105 active:scale-95"
          aria-label="Deschide RezAI"
        >
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 border border-slate-200 overflow-hidden shrink-0 p-0.5">
            <Image
              src="/vercel.svg"
              alt="RezAI Icon"
              width={16}
              height={16}
              className="object-contain w-full h-full"
            />
          </div>
          <span className="text-xs font-semibold text-slate-800">
            RezAI
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse" />
        </button>
      )}
    </div>
  );
}