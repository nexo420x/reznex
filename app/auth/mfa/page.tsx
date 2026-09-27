'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useLocale } from '@/context/LocaleContext';

export default function AdminMfaPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;
  const [factorId, setFactorId] = useState('');
  const [qr, setQr] = useState('');
  const [code, setCode] = useState('');
  const [status, setStatus] = useState(() => tr('Se verifică sesiunea…', 'Checking your session…'));
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let alive = true;
    void (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { window.location.replace('/login'); return; }
      const { data, error } = await supabase.auth.mfa.listFactors();
      if (!alive) return;
      if (error) { setStatus(tr('Factorii de autentificare nu sunt disponibili.', 'Authentication factors are unavailable.')); return; }
      const factor = data.totp.find(item => item.status === 'verified');
      if (factor) { setFactorId(factor.id); setStatus(tr('Introdu codul din aplicația de autentificare.', 'Enter the code from your authenticator app.')); }
      else setStatus(tr('Activează autentificarea în doi pași pentru accesul administrativ.', 'Set up two-factor authentication to access the admin area.'));
    })();
    return () => { alive = false; };
  }, [locale]);
  async function enroll() {
    setBusy(true);
    try {
      const { data, error } = await supabase.auth.mfa.enroll({ factorType: 'totp', friendlyName: `Reznex ${new Date().toISOString()}` });
      if (error) throw error;
      setFactorId(data.id); setQr(data.totp.qr_code);
      setStatus(tr('Scanează codul cu aplicația de autentificare și introdu codul de șase cifre.', 'Scan the QR code with your authenticator app, then enter the six-digit code.'));
    } catch { setStatus(tr('Activarea nu a reușit. Reîncearcă sau gestionează factorii din cont.', 'Setup failed. Try again or manage your authentication factors in your account.')); }
    finally { setBusy(false); }
  }
  async function verify(event: React.FormEvent) {
    event.preventDefault(); setBusy(true);
    try {
      const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId, code });
      if (error) throw error;
      window.location.replace('/admin');
    } catch { setStatus(tr('Cod invalid sau expirat. Încearcă din nou.', 'That code is invalid or has expired. Try again.')); setBusy(false); }
  }
  return <main className="mx-auto max-w-md p-8 pt-24"><h1 className="text-2xl font-bold">{tr('Autentificare în doi pași', 'Two-factor authentication')}</h1><p role="status" className="my-5">{status}</p>{qr && <img src={qr} alt={tr('Cod pentru configurarea autentificatorului', 'Authenticator setup QR code')} width={240} height={240}/>}<form onSubmit={verify} className="space-y-4">{factorId ? <><label className="block">{tr('Cod de autentificare', 'Authentication code')}<input className="block border rounded p-3" value={code} onChange={event => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" required/></label><button className="rounded bg-black text-white p-3" disabled={busy || code.length !== 6}>{tr('Verifică și continuă', 'Verify and continue')}</button></> : <button className="rounded bg-black text-white p-3" type="button" disabled={busy} onClick={enroll}>{tr('Activează autentificatorul', 'Set up authenticator')}</button>}</form></main>;
}
