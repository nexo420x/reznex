'use client';

import { useEffect } from 'react';
import { createClient } from '@/lib/supabase'; // Clientul tău de browser

function getDeviceId() {
  const key = 'reznex_auth_device_id';
  let id = localStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(key, id);
  }
  return id;
}

async function reportAuthEmail(event: 'signed_in' | 'password_changed') {
  try {
    const response = await fetch('/api/auth/security-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event,
        deviceId: getDeviceId(),
        locale: document.documentElement.lang === 'en' ? 'en' : 'ro',
      }),
    });
    if (!response.ok) console.error('Eroare la trimiterea notificării de securitate:', response.status);
  } catch {
    console.error('Eroare de rețea la trimiterea notificării de securitate.');
  }
}

export default function AuthAuditListener() {
  const supabase = createClient();

  useEffect(() => {
    // Ascultăm global toate schimbările stării de autentificare din Supabase
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      const triggerLog = async (action: string, description: string) => {
        try {
          await fetch('/api/audit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action, description }),
          });
        } catch (err) {
          console.error('Eroare la trimiterea logului de auth:', err);
        }
      };

      const userEmail = session?.user?.email || 'Utilizator anonim';

      switch (event) {
        case 'SIGNED_IN':
          if (session?.user?.id) {
            const signInKey = `last_auth_notice:${session.user.id}`;
            const signInMarker = session.user.last_sign_in_at || String(session.expires_at || '');
            if (signInMarker && sessionStorage.getItem(signInKey) !== signInMarker) {
              sessionStorage.setItem(signInKey, signInMarker);
              await triggerLog('auth_login', `Utilizatorul ${userEmail} s-a logat cu succes pe platformă.`);
              await reportAuthEmail('signed_in');
            }
          }
          break;

        case 'SIGNED_OUT':
          await triggerLog('auth_logout', 'Un utilizator s-a deconectat de pe cont.');
          break;

        case 'USER_UPDATED':
          // Acest eveniment se declanșează de obicei când userul își schimbă parola de cont sau email-ul
          await triggerLog('auth_password_reset', `Utilizatorul ${userEmail} și-a actualizat datele de cont (parola/email-ul).`);
          break;

        default:
          break;
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase]);

  return null; // Componenta rulează doar logica în fundal, nu randează nimic vizual
}