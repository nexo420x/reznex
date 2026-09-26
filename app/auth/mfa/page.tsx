'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminMfaPage() {
  const [factorId, setFactorId] = useState('');
  const [qr, setQr] = useState('');
  const [code, setCode] = useState('');
  const [status, setStatus] = useState('Se verifică sesiunea…');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let alive = true;
    void (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { window.location.replace('/login'); return; }
      const { data, error } = await supabase.auth.mfa.listFactors();
      if (!alive) return;
      if (error) { setStatus('Factorii de autentificare nu sunt disponibili.'); return; }
      const factor = data.totp.find(item => item.status === 'verified');
      if (factor) { setFactorId(factor.id); setStatus('Introdu codul din aplicația de autentificare.'); }
      else setStatus('Activează autentificarea în doi pași pentru accesul administrativ.');
    })();
    return () => { alive = false; };
  }, []);
  async function enroll() {
    setBusy(true);
    try {
      const { data, error } = await supabase.auth.mfa.enroll({ factorType: 'totp', friendlyName: `Reznex ${new Date().toISOString()}` });
      if (error) throw error;
      setFactorId(data.id); setQr(data.totp.qr_code);
      setStatus('Scanează codul cu aplicația de autentificare și introdu codul de șase cifre.');
    } catch { setStatus('Activarea nu a reușit. Reîncearcă sau gestionează factorii din cont.'); }
    finally { setBusy(false); }
  }
  async function verify(event: React.FormEvent) {
    event.preventDefault(); setBusy(true);
    try {
      const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId, code });
      if (error) throw error;
      window.location.replace('/admin');
    } catch { setStatus('Cod invalid sau expirat. Încearcă din nou.'); setBusy(false); }
  }
  return <main className="mx-auto max-w-md p-8 pt-24"><h1 className="text-2xl font-bold">Autentificare în doi pași</h1><p role="status" className="my-5">{status}</p>{qr && <img src={qr} alt="Cod pentru configurarea autentificatorului" width={240} height={240}/>}<form onSubmit={verify} className="space-y-4">{factorId ? <><label className="block">Cod de autentificare<input className="block border rounded p-3" value={code} onChange={event => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" required/></label><button className="rounded bg-black text-white p-3" disabled={busy || code.length !== 6}>Verifică și continuă</button></> : <button className="rounded bg-black text-white p-3" type="button" disabled={busy} onClick={enroll}>Activează autentificatorul</button>}</form></main>;
}
