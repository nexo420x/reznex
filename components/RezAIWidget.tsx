"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation"; // Import adăugat pentru verificare rută
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import { supabase } from "@/lib/supabase";
import {
  X,
  Send,
  User,
  RefreshCw,
  Copy,
  Check,
  Code2,
  Lock,
  LogIn,
  UserPlus,
} from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_INITIAL_MESSAGE: Message = {
  role: "assistant",
  content:
    "Salut! Eu sunt **RezAI**, asistentul tău pentru electronică și cod hardware pe Reznex. Cu ce te pot ajuta azi?",
};

// Componentă pentru blocurile de cod pe temă luminoasă
function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-slate-300/80 bg-slate-950 shadow-md">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3.5 py-1.5 text-[11px] text-slate-300">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-400">
          <Code2 size={13} />
          <span className="uppercase tracking-wider font-semibold">
            {language || "code"}
          </span>
        </div>
        <button
          onClick={handleCopyCode}
          className="flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[10px] font-medium text-slate-200 hover:bg-slate-700 transition-colors"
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
      <pre className="overflow-x-auto p-3.5 font-mono text-[11px] leading-relaxed text-slate-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function RezAIWidget() {
  const pathname = usePathname();

  // Lista de rute unde widget-ul este complet blocat
  const EXAM_ROUTES = [
    "/pregatire/simulare/clasa-4",
    "/pregatire/simulare",
    "/radio/examen",
    // Adaugă aici și alte variante de rute pentru examen dacă le redenumești
  ];

  // Verificăm dacă ne aflăm pe o pagină de examen
  const isExamPage = EXAM_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  // Dacă suntem pe pagina de examen, widget-ul nu se afișează deloc
  if (isExamPage) {
    return null;
  }

  const [isOpen, setIsOpen] = useState(false);

  // --- SUPABASE AUTH & PROFILE CHECK ---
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
        // Preluăm avatar_url direct din tabelul `profiles`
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

  // 1. Inițializare mesaje din sessionStorage pentru a păstra chat-ul activ la navigare
  const [messages, setMessages] = useState<Message[]>(() => {
    if (typeof window !== "undefined") {
      const savedMessages = sessionStorage.getItem("rezai_chat_history");
      if (savedMessages) {
        try {
          const parsed = JSON.parse(savedMessages);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        } catch (e) {
          console.error("Eroare la parsarea chat-ului din sessionStorage:", e);
        }
      }
    }
    return [DEFAULT_INITIAL_MESSAGE];
  });

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 2. Salvare automată a istoricului în sessionStorage la fiecare mesaj nou
  useEffect(() => {
    if (typeof window !== "undefined" && messages.length > 0) {
      sessionStorage.setItem("rezai_chat_history", JSON.stringify(messages));
    }
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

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

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-[9999] flex flex-col items-end font-sans">
      {/* --- POP-UP FERESTRĂ CHAT --- */}
      {isOpen && (
        <div className="fixed inset-0 h-[100dvh] w-full z-[10000] flex flex-col sm:static sm:h-[560px] sm:w-[430px] sm:rounded-3xl border border-white/80 bg-white/95 sm:bg-white/80 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-300 overflow-hidden">
          {/* Header Alb Satinat / Liquid Glass */}
          <div className="flex items-center justify-between border-b border-slate-200/70 bg-gradient-to-r from-white/90 via-slate-50/80 to-white/90 px-4 py-3 text-slate-900 sm:rounded-t-3xl backdrop-blur-md shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white border border-slate-300 shadow-sm overflow-hidden shrink-0">
                <Image
                  src="/vercel.svg"
                  alt="RezAI Icon"
                  width={32}
                  height={32}
                  className="object-cover w-full h-full scale-110"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs font-black tracking-wide text-slate-900">
                    RezAI
                  </h3>
                  <span className="flex h-2 w-2 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_#06b6d4]" />
                </div>
                <p className="text-[10px] text-slate-500 font-medium">
                  Reznex Core Intelligence
                </p>
              </div>
            </div>

            {/* Buton Închidere Widget */}
            <button
              onClick={() => setIsOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-200/60 hover:text-slate-900 transition-all active:scale-95"
              aria-label="Închide"
            >
              <X size={18} />
            </button>
          </div>

          {/* VERIFICARE AUTENTIFICARE USER */}
          {isCheckingAuth ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-2 text-slate-500 text-xs">
              <RefreshCw className="h-4 w-4 animate-spin text-cyan-600" />
              <span>Se verifică contul Reznex...</span>
            </div>
          ) : !user ? (
            /* 🔒 CARD DE BLOCARE - UTILIZATOR NEAUTENTIFICAT */
            <div className="flex-1 p-6 flex flex-col items-center justify-center text-center bg-white/60 backdrop-blur-md">
              <div className="w-12 h-12 rounded-2xl bg-slate-950 flex items-center justify-center mb-3 text-cyan-400 shadow-md shadow-slate-950/20">
                <Lock size={22} />
              </div>

              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 border border-cyan-500/20 text-[10px] font-bold tracking-wider uppercase mb-2">
                Acces Restricționat
              </span>

              <h4 className="text-sm font-black text-slate-900 mb-1.5">
                Exclusiv pentru Membri Reznex
              </h4>

              <p className="text-[11px] text-slate-600 leading-relaxed mb-6 max-w-[280px]">
                RezAI este asistentul tău dedicat. Autentifică-te pe platformă pentru a preveni abuzurile și a primi suport hardware avansat.
              </p>

              <div className="w-full space-y-2 max-w-[260px]">
                <a
                  href="/login"
                  className="w-full py-2.5 px-4 bg-slate-950 hover:bg-slate-800 text-white rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 shadow-sm active:scale-95"
                >
                  <LogIn size={14} />
                  Intră în cont
                </a>

                <a
                  href="/register"
                  className="w-full py-2.5 px-4 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 shadow-xs active:scale-95"
                >
                  <UserPlus size={14} />
                  Creează cont
                </a>
              </div>
            </div>
          ) : (
            /* 🟢 CHAT-UL NORMAL */
            <>
              {/* Zona de Mesaje */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs overscroll-contain">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex gap-2.5 ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white border border-slate-300 shadow-sm overflow-hidden mt-0.5">
                        <Image
                          src="/vercel.svg"
                          alt="RezAI Bot"
                          width={28}
                          height={28}
                          className="object-cover w-full h-full scale-110"
                        />
                      </div>
                    )}

                    <div
                      className={`group relative max-w-[88%] sm:max-w-[85%] rounded-2xl px-4 py-3 leading-relaxed shadow-sm ${
                        msg.role === "user"
                          ? "bg-slate-950 text-white rounded-br-none shadow-md"
                          : "bg-slate-100/90 text-slate-800 rounded-bl-none border border-slate-200/80 backdrop-blur-xs"
                      }`}
                    >
                      {msg.role === "assistant" ? (
                        <div className="prose prose-xs max-w-none text-[12px] leading-relaxed text-slate-800 space-y-2">
                          <ReactMarkdown
                            components={{
                              a: ({ node, href, children, ...props }) => (
                                <a
                                  href={href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:text-blue-800 underline font-semibold transition-colors"
                                  {...props}
                                >
                                  {children}
                                </a>
                              ),
                              strong: ({ node, ...props }) => (
                                <span
                                  className="font-bold text-slate-950"
                                  {...props}
                                />
                              ),
                              p: ({ node, ...props }) => (
                                <div
                                  className="my-1 text-[12px] leading-relaxed"
                                  {...props}
                                />
                              ),
                              ul: ({ node, ...props }) => (
                                <ul
                                  className="my-1.5 pl-4 list-disc space-y-1"
                                  {...props}
                                />
                              ),
                              ol: ({ node, ...props }) => (
                                <ol
                                  className="my-1.5 pl-4 list-decimal space-y-1"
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
                                    className="bg-slate-200/90 px-1.5 py-0.5 rounded font-mono text-[11px] text-slate-900 border border-slate-300/80 break-words"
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
                        <p className="whitespace-pre-wrap text-[12px] font-medium">
                          {msg.content}
                        </p>
                      )}

                      {msg.role === "assistant" && (
                        <button
                          onClick={() => copyToClipboard(msg.content, index)}
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 text-slate-400 hover:text-slate-700 rounded bg-white shadow-xs border border-slate-200"
                          title="Copiază tot răspunsul"
                        >
                          {copiedIndex === index ? (
                            <Check size={12} className="text-emerald-600" />
                          ) : (
                            <Copy size={12} />
                          )}
                        </button>
                      )}
                    </div>

                    {/* AVATAR UTILIZATOR (POZĂ DIN PROFILES SAU ICONIȚĂ) */}
                    {msg.role === "user" && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white border border-slate-300 text-slate-700 shadow-sm overflow-hidden mt-0.5">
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
                  <div className="flex items-center gap-2.5 text-slate-400 text-[11px] pt-1 pl-1">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white border border-slate-300 overflow-hidden">
                      <Image
                        src="/vercel.svg"
                        alt="RezAI Bot"
                        width={28}
                        height={28}
                        className="object-cover w-full h-full scale-110 animate-pulse"
                      />
                    </div>
                    <div className="flex items-center gap-2 bg-slate-100 px-3.5 py-2 rounded-2xl border border-slate-200">
                      <RefreshCw className="h-3.5 w-3.5 animate-spin text-cyan-600" />
                      <span className="font-semibold text-slate-600 text-[11px]">
                        RezAI scrie...
                      </span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Formular Trimitere */}
              <div className="border-t border-slate-200/70 bg-white/70 p-3 backdrop-blur-md sm:rounded-b-3xl shrink-0">
                <div className="flex items-end gap-2 rounded-2xl border border-slate-300/80 bg-white p-2 focus-within:border-slate-500 focus-within:shadow-sm transition-all">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Întreabă despre schematice, senzori, cod Arduino..."
                    rows={1}
                    className="max-h-24 flex-1 resize-none bg-transparent px-2 py-1 text-base sm:text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white hover:bg-slate-800 disabled:opacity-40 transition-all shadow-sm active:scale-95"
                  >
                    <Send size={13} />
                  </button>
                </div>
                <div className="mt-1.5 text-center">
                  <span className="text-[9px] text-slate-400 font-medium">
                    Reznex Intelligence Core • RezAI Hardware Mentor
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* --- BUTON POP-UP FLOTANT --- */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-3 rounded-full border border-white/90 bg-white/75 px-4 py-2.5 text-slate-900 shadow-[0_12px_35px_rgba(0,0,0,0.1),0_4px_12px_rgba(0,0,0,0.05),inset_0_1px_2px_rgba(255,255,255,1)] backdrop-blur-xl transition-all duration-300 hover:bg-white hover:scale-105 hover:shadow-[0_15px_40px_rgba(0,0,0,0.15)] active:scale-95"
          aria-label="Deschide RezAI"
        >
          <div className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white border border-slate-300 overflow-hidden shrink-0 shadow-sm">
            <Image
              src="/vercel.svg"
              alt="RezAI Icon"
              width={24}
              height={24}
              className="object-cover w-full h-full scale-110"
            />
          </div>
          <span className="text-xs font-black tracking-wide text-slate-900">
            RezAI
          </span>
          <span className="flex h-2.5 w-2.5 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_#06b6d4]" />
        </button>
      )}
    </div>
  );
}