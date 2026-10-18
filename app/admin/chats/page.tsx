// app/admin/chats/page.tsx
import { supabaseAdmin } from "@/lib/supabase-admin";
import { decryptText as decryptMessage, decryptTitle } from '@/lib/chat-crypto';
import { verifyAdminServer } from '@/lib/admin-auth';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import Link from "next/link";
import ExportChatButtons from "@/components/admin/ExportChatButtons";
import {
  MessageSquare,
  Bot,
  User,
  ShieldCheck,
  ArrowLeft,
  Calendar,
  Lock,
  Terminal,
  ShieldAlert,
} from "lucide-react";

export const dynamic = "force-dynamic";

interface ChatMessage {
  id: string;
  chat_id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

interface ChatSession {
  id: string;
  title: string;
  created_at: string;
  user_id: string | null;
  username?: string;
  email?: string;
}

/* ---------------- FUNCȚIE DECRIPTARE (AES-256-GCM) ---------------- */
function decryptText(value: string, en: boolean) {
  try { return decryptMessage(value); } catch { return en ? '[Message unavailable: key migration required]' : '[Mesaj indisponibil: necesită migrarea cheii]'; }
}

export default async function AdminChatsPage({
  searchParams,
}: {
  searchParams: Promise<{ chat_id?: string }>;
}) {
  const authorization = await verifyAdminServer();
  if (!authorization.isAdmin) redirect(authorization.error === 'MFA_REQUIRED' ? '/auth/mfa' : '/login');
  const en = (await cookies()).get('NEXT_LOCALE')?.value === 'en';
  const { error: auditError } = await supabaseAdmin.from('audit_logs').insert({ user_id: authorization.user.id, actor_name: 'Verified server event', action: 'admin_chat_access', description: 'Administrator opened the chat viewer; at most 200 messages per conversation.' });
  if (auditError) throw new Error('Security audit unavailable');
  const params = await searchParams;
  const selectedChatId = params?.chat_id || null;

  // 1. Extragere directă a chat-urilor
  const { data: rawChats, error: chatsError } = await supabaseAdmin
    .from("chats")
    .select("id, title, created_at, user_id")
    .order("created_at", { ascending: false })
    .limit(40);

  if (chatsError) {
    console.error("Eroare la preluarea chat-urilor:", chatsError);
  }

  // 2. Extragerea profilurilor
  const chats: ChatSession[] = [];
  if (rawChats && rawChats.length > 0) {
    const userIds = rawChats
      .map((c) => c.user_id)
      .filter((id): id is string => Boolean(id));

    let profilesMap: Record<string, { username?: string; email?: string }> = {};

    if (userIds.length > 0) {
      const { data: profiles } = await supabaseAdmin
        .from("profiles")
        .select("id, username, email")
        .in("id", userIds);

      if (profiles) {
        profilesMap = profiles.reduce((acc, p) => {
          acc[p.id] = { username: p.username, email: p.email };
          return acc;
        }, {} as Record<string, { username?: string; email?: string }>);
      }
    }

    rawChats.forEach((c) => {
      chats.push({
        ...c,
        title: decryptTitle(c.title),
        username: c.user_id ? profilesMap[c.user_id]?.username : "Anonim",
        email: c.user_id ? profilesMap[c.user_id]?.email : undefined,
      });
    });
  }

  const activeChatId = selectedChatId || (chats.length > 0 ? chats[0].id : null);

  // 3. Preluarea mesajelor pentru chat-ul selectat
  let messages: ChatMessage[] = [];
  if (activeChatId) {
    const { data: rawMessages, error: msgError } = await supabaseAdmin
      .from("messages")
      .select("id, chat_id, role, content, created_at")
      .eq("chat_id", activeChatId)
      .order("created_at", { ascending: true }).limit(200);

    if (msgError) {
      console.error("Eroare la preluarea mesajelor:", msgError);
    } else {
      messages = (rawMessages as ChatMessage[]) || [];
    }
  }

  // 4. Extragere + Decriptare toate mesajele pentru exporturile de securitate
  let allDecryptedMessages: ChatMessage[] = [];
  const { data: allRawMessages } = await supabaseAdmin
    .from("messages")
    .select("id, chat_id, role, content, created_at").eq("chat_id", activeChatId || "00000000-0000-0000-0000-000000000000").limit(200);

  if (allRawMessages) {
    allDecryptedMessages = allRawMessages.map((m) => ({
      ...m,
      content: decryptText(m.content, en),
    }));
  }

  const activeChat = chats.find((c) => c.id === activeChatId);

  return (
    <div className="space-y-6 md:space-y-8 bg-slate-50 dark:bg-[#18181b]/50 dark:bg-[#09090b] p-4 sm:p-6 md:p-8 rounded-3xl min-h-screen text-slate-900 dark:text-white dark:text-zinc-100">
      
      {/* HEADER LIGHT CU ACCENTE LIME */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm">

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-slate-100 dark:bg-white/[0.06] p-3 text-slate-700 dark:text-zinc-300 hover:bg-slate-200 hover:text-slate-900 dark:text-white transition-all shadow-xs dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              <ArrowLeft size={18} />
            </Link>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/[0.08] bg-slate-100 dark:bg-white/[0.06] dark:bg-white/[0.06] px-3 py-1 text-[10px] font-bold tracking-wide text-slate-600 dark:text-zinc-400">
                <Lock size={12} className="text-[#806400] dark:text-amber-300" />
                <span>{en ? 'Live decryption (AES-256)' : 'Decriptare live (AES-256)'}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                {en ? 'Monitoring ' : 'Monitorizare '}<span className="text-[#806400] dark:text-amber-300">RezAI Logs</span>
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* COMPONENTĂ CLIENT PENTRU EXPORTURI PDF/EXCEL */}
            <ExportChatButtons
              chats={chats}
              allMessagesDecrypted={allDecryptedMessages}
            />

            <div className="flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/[0.08] bg-slate-100 dark:bg-white/[0.06] dark:bg-white/[0.06] px-3.5 py-2.5 text-xs font-semibold tracking-wide text-slate-700 dark:text-zinc-300">
              <Bot size={15} className="text-[#806400] dark:text-amber-300" />
              <span>{chats.length} {en ? 'sessions' : 'sesiuni'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* CASERTA CLASSIFIED SECURITY NOTICE */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#facc15]/10 p-2 text-[#facc15] border border-[#facc15]/20">
            <ShieldAlert size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-semibold tracking-wide text-[#facc15]">
                SECURITY LEVEL: HIGH-ENCRYPTION AUDIT
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#facc15] motion-reduce:animate-none" />
            </div>
            <p className="text-xs font-medium text-slate-300">
              {en ? <>Data is encrypted at rest using <strong>AES-256-GCM</strong>. Messages are decrypted in memory only for your administrator session.</> : <>Stocarea folosește cifrare <strong>AES-256-GCM</strong> pe disc. Mesajele sunt decriptate în memorie exclusiv pentru sesiunea ta de administrator.</>}
            </p>
          </div>
        </div>
        <div className="text-right text-[10px] font-mono text-slate-400 shrink-0">
          NODE: REZNEX-ENGINEERING-CORE
        </div>
      </div>

      {/* CONTENT: LISTĂ SESIUNI + MESAJ CHAT */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        
        {/* LISTĂ SESIUNI (LEFT SIDEBAR) */}
        <div className="lg:col-span-4 overflow-hidden rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm flex flex-col max-h-[750px]">
          <div className="border-b border-slate-100 dark:border-white/[0.06] dark:border-white/[0.06] p-5 bg-slate-50 dark:bg-[#18181b]/50">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <MessageSquare size={16} className="text-[#806400] dark:text-amber-300" />
              <span>{en ? 'Recent conversations' : 'Conversații recente'}</span>
            </h2>
            <p className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-zinc-400">
              {en ? 'Select a session from the list' : 'Selectează o sesiune din listă'}
            </p>
          </div>

          <div className="overflow-y-auto divide-y divide-slate-100 dark:divide-white/[0.06] p-2 space-y-1">
            {chats.length === 0 ? (
              <div className="p-8 text-center text-xs font-bold text-slate-400">
                {en ? 'No conversations were found in the `chats` table.' : 'Nu s-a găsit nicio conversație în tabela `chats`.'}
              </div>
            ) : (
              chats.map((chat) => {
                const isActive = chat.id === activeChatId;

                return (
                  <Link
                    key={chat.id}
                    href={`/admin/chats?chat_id=${chat.id}`}
                    className={`group block rounded-2xl p-3.5 transition-all text-left ${
                      isActive
                        ? "bg-slate-900 text-white shadow-md"
                        : "hover:bg-slate-100 dark:hover:bg-white/[0.06] dark:bg-white/[0.06] dark:bg-white/[0.06] text-slate-800 dark:text-zinc-100"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={`text-xs font-semibold line-clamp-1 ${
                          isActive ? "text-white" : "text-slate-900 dark:text-white"
                        }`}
                      >
                        {chat.title || (en ? 'New conversation' : 'Conversație nouă')}
                      </p>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#facc15] shrink-0 motion-reduce:animate-none mt-1" />
                      )}
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[10px] font-bold">
                      <span
                        className={`flex items-center gap-1 ${
                          isActive ? "text-[#facc15]" : "text-slate-500 dark:text-zinc-400"
                        }`}
                      >
                        <User size={11} />
                        <span className="truncate max-w-[120px]">
                          {chat.username || "Anonim"}
                        </span>
                      </span>

                      <span className="text-slate-400 flex items-center gap-1">
                        <Calendar size={11} />
                        {new Date(chat.created_at).toLocaleDateString(en ? 'en-GB' : 'ro-RO', {
                          day: "2-digit",
                          month: "short",
                        })}
                      </span>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </div>

        {/* FEED MESAJE (RIGHT CONTENT) */}
        <div className="lg:col-span-8 overflow-hidden rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm flex flex-col min-h-[550px] max-h-[750px]">
          {activeChat ? (
            <>
              {/* HEADER CHAT ACTIV */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/[0.06] dark:border-white/[0.06] p-5 bg-slate-50 dark:bg-[#18181b]/50">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                      {activeChat.title}
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#facc15] px-2.5 py-0.5 text-[10px] font-semibold text-black">
                      <ShieldCheck size={11} />
                      {en ? 'Decrypted' : 'Decriptat'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-zinc-400">
                    {en ? 'User:' : 'Utilizator:'}{" "}
                    <strong className="text-slate-800 dark:text-zinc-100">
                      {activeChat.username || (en ? 'Anonymous' : 'Anonim')}
                    </strong>{" "}
                    {activeChat.email && <span>({activeChat.email})</span>}
                  </p>
                </div>

                <div className="text-right text-[11px] font-bold text-slate-400 font-mono">
                  ID: {activeChat.id.substring(0, 8)}...
                </div>
              </div>

              {/* MESAJE */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50 dark:bg-[#18181b]/30">
                {messages.length === 0 ? (
                  <div className="p-12 text-center text-xs font-bold text-slate-400">
                    {en ? 'This conversation has no messages saved in the `messages` table.' : 'Această conversație nu are mesaje salvate în tabela `messages`.'}
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isUser = msg.role === "user";
                    const decryptedContent = decryptText(msg.content, en);

                    return (
                      <div
                        key={msg.id}
                        className={`flex gap-3 max-w-[85%] ${
                          isUser ? "ml-auto flex-row-reverse" : "mr-auto"
                        }`}
                      >
                        <div
                          className={`h-8 w-8 rounded-2xl flex items-center justify-center shrink-0 text-xs font-bold shadow-xs ${
                            isUser
                              ? "bg-slate-900 text-white"
                              : "bg-[#facc15] text-black border border-[#e5c65d]"
                          }`}
                        >
                          {isUser ? <User size={15} /> : <Bot size={15} />}
                        </div>

                        <div className="space-y-1">
                          <div
                            className={`rounded-2xl p-4 text-xs font-medium leading-relaxed shadow-xs ${
                              isUser
                                ? "bg-slate-900 text-white rounded-tr-none"
                                : "bg-white text-slate-800 dark:text-zinc-100 border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-tl-none dark:bg-zinc-900 "
                            }`}
                          >
                            <div className="font-bold text-[10px] tracking-wide mb-1 opacity-60">
                              {isUser ? (en ? 'User' : 'Utilizator') : 'RezAI Assistant'}
                            </div>
                            <p className="whitespace-pre-wrap font-sans text-xs">
                              {decryptedContent}
                            </p>
                          </div>

                          <div
                            className={`text-[9px] font-bold text-slate-400 px-1 ${
                              isUser ? "text-right" : "text-left"
                            }`}
                          >
                            {new Date(msg.created_at).toLocaleTimeString(en ? 'en-GB' : 'ro-RO', {
                              hour: "2-digit",
                              minute: "2-digit",
                              second: "2-digit",
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-slate-400 space-y-3">
              <div className="rounded-2xl p-4 bg-slate-100 dark:bg-white/[0.06] text-slate-500 dark:text-zinc-400">
                <Terminal size={32} />
              </div>
              <p className="text-xs font-bold">
                {en ? 'Select a conversation on the left to view it.' : 'Selectează o conversație din stânga pentru a o afișa.'}
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
