'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from '@/context/LocaleContext';
import AdminPortrait from './AdminPortrait';

export default function AdminDeparture({ children }: { children: React.ReactNode }) {
  const [destination, setDestination] = useState<string | null>(null);
  const leaving = useRef(false);
  const router = useRouter();
  const reduced = useReducedMotion();
  const t = useTranslations();

  function finish(href: string) {
    const url = new URL(href, window.location.origin);
    if (url.origin === window.location.origin) router.push(url.pathname + url.search + url.hash);
    else window.location.assign(url.href);
  }

  useEffect(() => {
    if (!destination) return;
    const timer = window.setTimeout(() => finish(destination), reduced ? 200 : 1000);
    return () => window.clearTimeout(timer);
    // Router identity and motion preference are stable for this transition.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [destination, reduced]);

  return <div onClickCapture={event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = (event.target as HTMLElement).closest('a[href]') as HTMLAnchorElement | null;
    if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
    const url = new URL(anchor.href);
    if (!['http:', 'https:'].includes(url.protocol) || (url.origin === window.location.origin && (url.pathname === '/admin' || url.pathname.startsWith('/admin/')))) return;
    event.preventDefault();
    if (leaving.current) return;
    leaving.current = true;
    setDestination(url.href);
  }}>
    <div inert={destination !== null}>{children}</div>
    {destination && <div className="admin-farewell" role="dialog" aria-modal="true" aria-labelledby="admin-farewell-title">
      <motion.div initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={reduced ? { duration: .12 } : { type: 'spring', bounce: 0, duration: .35 }} className="text-center">
        <div className="mb-7 flex justify-center"><AdminPortrait size={88} /></div>
        <p className="admin-kicker">REZNEX ENGINEERING NETWORK</p>
        <h1 id="admin-farewell-title" className="mt-4 text-[clamp(2rem,6vw,3.5rem)] font-semibold tracking-[-.045em] text-zinc-950 dark:text-zinc-100">{t('admin.design.bye', 'Pe curând, Petru.')}</h1>
        <p role="status" className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">{t('admin.design.byeHint', 'Ne întoarcem pe site.')}</p>
        <button autoFocus type="button" onClick={() => finish(destination)} className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm text-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:text-zinc-200">{t('admin.design.continueSite', 'Continuă spre site')}<ArrowRight size={15} aria-hidden="true" /></button>
      </motion.div>
    </div>}
  </div>;
}
