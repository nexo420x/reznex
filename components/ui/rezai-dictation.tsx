'use client';

import { useEffect, useRef, useState } from 'react';
import { Mic, Square } from 'lucide-react';
import { useLocale, useTranslations } from '@/context/LocaleContext';

export interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
type SpeechWindow = Window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };

export function RezaiDictation({ value, onChange, disabled, onListeningChange }: { value: string; onChange: (value: string) => void; disabled: boolean; onListeningChange: (active: boolean) => void }) {
  const { locale } = useLocale();
  const t = useTranslations();
  const [supported, setSupported] = useState(false);
  const [active, setActive] = useState(false);
  const [language, setLanguage] = useState(locale === 'en' ? 'en-US' : 'ro-RO');
  const [error, setError] = useState('');
  const recognition = useRef<Recognition | null>(null);

  useEffect(() => {
    const w = window as SpeechWindow;
    setSupported(window.isSecureContext && !!(w.SpeechRecognition || w.webkitSpeechRecognition));
    return () => {
      const current = recognition.current;
      if (current) { current.onresult = null; current.onerror = null; current.onend = null; current.abort(); }
      onListeningChange(false);
    };
  }, []);

  function toggle() {
    if (recognition.current) { recognition.current.stop(); return; }
    const w = window as SpeechWindow;
    const Constructor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Constructor || disabled) return;
    const current = new Constructor();
    recognition.current = current;
    current.lang = language;
    current.continuous = false;
    current.interimResults = false;
    const original = value.trimEnd();
    setError('');
    setActive(true);
    onListeningChange(true);
    current.onresult = event => {
      const text = Array.from(event.results).filter(result => result.isFinal).map(result => result[0].transcript).join(' ').trim();
      if (text) onChange(`${original}${original ? ' ' : ''}${text}`.slice(0, 7000));
    };
    current.onerror = event => {
      if (event.error === 'aborted') return;
      const key = ['not-allowed', 'service-not-allowed'].includes(event.error) ? 'permission' : event.error === 'language-not-supported' ? 'language' : event.error === 'no-speech' ? 'silent' : 'failed';
      setError(key);
    };
    current.onend = () => { recognition.current = null; setActive(false); onListeningChange(false); };
    try { current.start(); } catch { recognition.current = null; setActive(false); onListeningChange(false); setError('failed'); }
  }

  if (!supported) return <span className="text-[11px] text-zinc-500 dark:text-zinc-400">{t('rezai.voice.unavailable', 'Dictarea nu este disponibilă în acest browser.')}</span>;
  const errors: Record<string, string> = {
    permission: t('rezai.voice.permission', 'Permite accesul la microfon în setările browserului.'),
    language: t('rezai.voice.languageError', 'Browserul nu acceptă această limbă. Alege alta sau scrie mesajul.'),
    silent: t('rezai.voice.silent', 'Nu am detectat vorbire. Încearcă din nou.'),
    failed: t('rezai.voice.failed', 'Dictarea nu a reușit. Verifică microfonul și conexiunea sau scrie mesajul.'),
  };
  return <div className="flex flex-wrap items-center gap-2 text-xs">
    <select aria-label={t('rezai.voice.language', 'Limba dictării')} value={language} onChange={event => setLanguage(event.target.value)} disabled={active || disabled} className="max-w-32 rounded-lg border border-zinc-200 bg-white p-2 text-zinc-700 focus-visible:outline-2 focus-visible:outline-zinc-900 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200">
      {['ro-RO|Română', 'en-US|English', 'de-DE|Deutsch', 'fr-FR|Français', 'es-ES|Español', 'it-IT|Italiano', 'pt-PT|Português', 'uk-UA|Українська', 'ar-SA|العربية', 'zh-CN|中文', 'ja-JP|日本語'].map(item => { const [code, label] = item.split('|'); return <option key={code} value={code}>{label}</option>; })}
    </select>
    <button type="button" onClick={toggle} disabled={disabled} aria-pressed={active} aria-label={active ? t('rezai.voice.stop', 'Oprește dictarea') : t('rezai.voice.start', 'Dictează mesajul')} className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-900 transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:opacity-40 dark:bg-zinc-800 dark:text-zinc-100">
      {active ? <Square size={16} fill="currentColor" /> : <Mic size={18} />}
    </button>
    <span role="status" className={error ? 'w-full text-red-700 dark:text-red-300 ' : 'text-zinc-600 dark:text-zinc-400 '}>{error ? errors[error] : active ? t('rezai.voice.listening', 'Ascult…') : ''}</span>
    <p className="w-full text-[10px] leading-4 text-zinc-500 dark:text-zinc-400">{t('rezai.voice.notice', 'Dictare prin browser. Audio poate fi procesat de furnizorul browserului. Verifică textul înainte de trimitere.')}</p>
  </div>;
}
