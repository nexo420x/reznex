'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Code2, PenLine, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from '@/context/LocaleContext';
import type { RezaiMode } from '@/lib/rezai-prompts';

export function AIAssistantInterface({ name, mode, onModeChange }: {
  name: string; mode: RezaiMode; onModeChange: (mode: RezaiMode) => void;
}) {
  const t = useTranslations();
  const reduced = useReducedMotion();
  const options = [
    { id: 'learn' as const, icon: BookOpen, title: t('rezai.mode.learn', 'Explică'), hint: t('rezai.mode.learnHint', 'Înțelege, pas cu pas.') },
    { id: 'code' as const, icon: Code2, title: t('rezai.mode.code', 'Cod'), hint: t('rezai.mode.codeHint', 'De la idee la implementare.') },
    { id: 'write' as const, icon: PenLine, title: t('rezai.mode.write', 'Redactează'), hint: t('rezai.mode.writeHint', 'Pune ideile în cuvinte.') },
  ];
  return <motion.div initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={reduced ? { duration: .15 } : { type: 'spring', bounce: 0, duration: .4 }} className="rezai-welcome mx-auto flex w-full max-w-3xl flex-col items-center px-1 py-3 text-center">
    <motion.div initial={{ scale: reduced ? 1 : .9 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0, duration: .4 }} className="rezai-welcome-logo mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200/70 dark:border-white/10 bg-white dark:bg-zinc-800 p-2 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.2)]">
      <Image src="/logo-circle.png" alt="Reznex" width={56} height={56} className="h-full w-full object-contain" />
    </motion.div>
    <p className="rezai-welcome-brand mb-2 text-[8px] font-medium uppercase tracking-[.2em] text-zinc-500 dark:text-zinc-400">REZAI · REZNEX ENGINEERING NETWORK</p>
    <h2 className="text-[clamp(1.5rem,4vw,2rem)] font-semibold leading-[1.08] tracking-[-.045em] text-zinc-950 dark:text-white">{t('rezai.greeting', 'Salut')}{name ? `, ${name}` : ''}.</h2>
    <p className="rezai-welcome-intro mb-4 mt-2 max-w-sm text-[13px] leading-5 text-zinc-500 dark:text-zinc-400">{t('rezai.intro', 'Ce construim astăzi? Spune-mi ideea ta sau alege un punct de plecare.')}</p>
    <div className="grid w-full grid-cols-3 gap-2">
      {options.map(({ id, icon: Icon, title, hint }) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => onModeChange(mode === id ? 'chat' : id)} className={`flex min-w-0 flex-col items-center gap-2 rounded-xl border px-1 py-3 text-center transition-[transform,background-color] active:scale-[.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ${mode === id ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950' : 'border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 text-zinc-900 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-white/10'}`}>
        <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
        <span><span className="block text-[11px] font-medium">{title}</span><span className={`sr-only ${mode === id ? 'text-zinc-300' : 'text-zinc-500 dark:text-zinc-400 '}`}>{hint}</span></span>
      </button>)}
    </div>
    {mode !== 'chat' && <p role="status" className="rezai-template-hint mt-3 text-[11px] leading-4 text-zinc-600 dark:text-zinc-400">{t('rezai.templateHint', 'Șablonul este pregătit. Scrie doar ce vrei să obții; instrucțiunile sunt adăugate la trimitere.')}</p>}
  </motion.div>;
}

export function RezaiModePicker({ mode, onChange, disabled }: { mode: RezaiMode; onChange: (mode: RezaiMode) => void; disabled: boolean }) {
  const t = useTranslations();
  return <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400"><MessageCircle size={14} aria-hidden="true" /><span className="sr-only">{t('rezai.mode.label', 'Tipul cererii')}</span><select value={mode} disabled={disabled} onChange={event => onChange(event.target.value as RezaiMode)} className="rounded-lg bg-transparent py-2 pr-2 text-xs text-zinc-800 dark:text-zinc-200 focus-visible:outline-2 focus-visible:outline-zinc-900">
    <option value="chat">{t('rezai.mode.chat', 'Conversație')}</option><option value="code">{t('rezai.mode.code', 'Cod')}</option><option value="learn">{t('rezai.mode.learn', 'Explică')}</option><option value="write">{t('rezai.mode.write', 'Redactează')}</option>
  </select></label>;
}
