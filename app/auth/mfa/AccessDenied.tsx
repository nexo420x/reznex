'use client';

import Link from 'next/link';
import { ArrowRight, ShieldX } from 'lucide-react';
import { useTranslations } from '@/context/LocaleContext';
import styles from './mfa.module.css';

export default function AccessDenied() {
  const t = useTranslations();
  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <p className={styles.eyebrow}>{t('admin.mfa.access', 'Acces administrativ')}</p>
        <section className={styles.card} aria-labelledby="access-denied-title">
          <div className={styles.icon}><ShieldX aria-hidden="true" size={28} strokeWidth={1.4} /></div>
          <h1 id="access-denied-title" className={styles.title}>{t('admin.mfa.deniedTitle', 'Acces neautorizat!')}</h1>
          <p className={styles.subtitle}>{t('admin.mfa.deniedBody', 'Această zonă este rezervată administratorului autorizat. Contul tău nu are permisiunea de a continua.')}</p>
          <Link href="/" className={styles.button} style={{ marginTop: '2rem' }}>
            {t('admin.mfa.backToSite', 'Înapoi la site')}<ArrowRight aria-hidden="true" size={16} />
          </Link>
        </section>
        <p className={styles.brand}>REZNEX ENGINEERING NETWORK</p>
      </div>
    </main>
  );
}
