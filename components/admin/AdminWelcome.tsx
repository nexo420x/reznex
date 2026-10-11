'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AdminPortrait from './AdminPortrait';
import { useTranslations } from '@/context/LocaleContext';
import styles from '@/app/auth/mfa/mfa.module.css';

// Mounted only inside the server-authorized admin layout. No persistent dismissal:
// leaving the admin area or reloading it starts a fresh welcome.
export default function AdminWelcome({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();
  const t = useTranslations();

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return children;

  const transition = reduceMotion
    ? { duration: 0.15 }
    : { type: 'spring' as const, bounce: 0, duration: 0.4 };

  return (
    <div className={styles.page} style={{ minHeight: '100svh' }}>
      <div aria-hidden="true" className={styles.halo} />
      <div className={styles.shell}>
        <motion.section role="status" aria-live="polite" className={styles.welcome}
          initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }} transition={transition}>
          <motion.div className={styles.icon + ' ' + styles.welcomeIcon}
            initial={{ scale: reduceMotion ? 1 : 0.9 }} animate={{ scale: 1 }} transition={transition}>
            <AdminPortrait size={80} />
          </motion.div>
          <p className={styles.eyebrow}>{t('admin.mfa.verified', 'Identitate confirmată')}</p>
          <h1 className={styles.title + ' ' + styles.welcomeTitle}>{t('admin.mfa.welcome', 'Bun venit, Petru.')}</h1>
          <p className={styles.subtitle}>{t('admin.mfa.welcomeHint', 'Totul este pregătit. Intrăm în panoul tău.')}</p>
          <button type="button" onClick={() => setVisible(false)} className={styles.continue}>
            {t('admin.mfa.open', 'Deschide panoul')}<ArrowRight aria-hidden="true" size={15} />
          </button>
        </motion.section>
        <p className={styles.brand}>REZNEX ENGINEERING NETWORK</p>
      </div>
    </div>
  );
}
