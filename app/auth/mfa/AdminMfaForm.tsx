'use client';
import { useEffect, useState } from 'react';
import { ArrowRight, ShieldCheck, LockKeyhole, LoaderCircle } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import styles from './mfa.module.css';
import { supabase } from '@/lib/supabase';
import { useLocale, useTranslations } from '@/context/LocaleContext';

export default function AdminMfaForm({ userId }: { userId: string }) {
  const { locale } = useLocale();
  const t = useTranslations();
  const [factorId, setFactorId] = useState('');
  const [qr, setQr] = useState('');
  const [code, setCode] = useState('');
  const [status, setStatus] = useState(() => t('admin.mfa.message1', 'Se verifică sesiunea…'));
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    let alive = true;
    void (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || user.id !== userId) { window.location.reload(); return; }
      const { data, error } = await supabase.auth.mfa.listFactors();
      if (!alive) return;
      if (error) { setStatus(t('admin.mfa.message2', 'Factorii de autentificare nu sunt disponibili.')); return; }
      setReady(true);
      const factor = data.totp.find(item => item.status === 'verified');
      if (factor) { setFactorId(factor.id); setStatus(t('admin.mfa.message3', 'Introdu codul din aplicația de autentificare.')); }
      else setStatus(t('admin.mfa.message4', 'Activează autentificarea în doi pași pentru accesul administrativ.'));
    })();
    return () => { alive = false; };
  }, [locale, userId]);
  async function assertSameUser() {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user || user.id !== userId) {
      window.location.reload();
      throw new Error('SESSION_CHANGED');
    }
  }
  async function enroll() {
    setBusy(true);
    try {
      await assertSameUser();
      const { data, error } = await supabase.auth.mfa.enroll({ factorType: 'totp', friendlyName: `Reznex ${new Date().toISOString()}` });
      if (error) throw error;
      setFactorId(data.id); setQr(data.totp.qr_code);
      setStatus(t('admin.mfa.message5', 'Scanează codul cu aplicația de autentificare și introdu codul de șase cifre.'));
    } catch { setStatus(t('admin.mfa.message6', 'Activarea nu a reușit. Reîncearcă sau gestionează factorii din cont.')); }
    finally { setBusy(false); }
  }
  async function verify(event: React.FormEvent) {
    event.preventDefault(); setBusy(true);
    try {
      await assertSameUser();
      const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId, code });
      if (error) throw error;
      window.location.replace('/admin');
    } catch { setStatus(t('admin.mfa.message7', 'Cod invalid sau expirat. Încearcă din nou.')); setBusy(false); }
  }
  const transition = reduceMotion ? { duration: 0.15 } : { type: 'spring' as const, bounce: 0, duration: 0.4 };
  return (
    <main className={styles.page}>
      <div aria-hidden="true" className={styles.halo} />
      <div className={styles.shell}>
        <AnimatePresence mode="wait" initial={false}>
            <motion.section key="form" aria-labelledby="mfa-title" initial={false} exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }} transition={transition}>
              <p className={styles.eyebrow}>{t('admin.mfa.access', 'Acces administrativ')}</p>
              <div className={styles.card}>
                <div className={styles.icon}><ShieldCheck aria-hidden="true" size={28} strokeWidth={1.4} /></div>
                <h1 id="mfa-title" className={styles.title}>{t('admin.mfa.title', 'Confirmă identitatea')}</h1>
                <p className={styles.subtitle}>{t('admin.mfa.subtitle', 'Un pas în plus pentru protecția panoului tău de administrare.')}</p>
                <p id="mfa-status" role="status" aria-live="polite" className={styles.status}>{status}</p>
                {qr && <div className={styles.qr}><img src={qr} alt={t('admin.mfa.qr', 'Cod pentru configurarea autentificatorului')} width={240} height={240} /></div>}
                <form onSubmit={verify}>
                  {factorId ? <>
                    <label htmlFor="mfa-code" className={styles.label}>{t('admin.mfa.code', 'Cod de autentificare')}</label>
                    <div className={styles.code}>
                      <input id="mfa-code" aria-describedby="mfa-status mfa-hint" className={styles.input} value={code} onChange={event => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required disabled={busy} />
                      <div aria-hidden="true" className={styles.digits}>
                        {Array.from({ length: 6 }, (_, index) => <div key={index} className={styles.digit + (code[index] ? ' ' + styles.filled : '')}>{code[index] || '·'}</div>)}
                      </div>
                    </div>
                    <p id="mfa-hint" className={styles.hint}>{t('admin.mfa.hint', 'Introdu cele 6 cifre din aplicația de autentificare.')}</p>
                    <button className={styles.button} disabled={busy || code.length !== 6}>
                      {busy && <LoaderCircle aria-hidden="true" size={17} className="animate-spin motion-reduce:animate-none" />}
                      {busy ? t('admin.mfa.verifying', 'Se verifică…') : t('admin.mfa.continue', 'Verifică și continuă')}
                      {!busy && <ArrowRight aria-hidden="true" size={16} />}
                    </button>
                  </> : <button className={styles.button} type="button" disabled={busy || !ready} onClick={enroll}>
                    {busy && <LoaderCircle aria-hidden="true" size={17} className="animate-spin motion-reduce:animate-none" />}
                    {t('admin.mfa.setup', 'Activează autentificatorul')}
                  </button>}
                </form>
                <p className={styles.protection}><LockKeyhole aria-hidden="true" size={12} />{t('admin.mfa.protected', 'Autentificare în doi pași')}</p>
              </div>
            </motion.section>
        </AnimatePresence>
        <p className={styles.brand}>REZNEX ENGINEERING NETWORK</p>
      </div>
    </main>
  );
}
