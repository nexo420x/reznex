'use client';

import { useEffect } from 'react';
import { createClient } from '@/lib/supabase'; // Clientul tău de browser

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
          // Verificăm în localStorage sau într-un state dacă am logat deja această sesiune 
          // ca să nu trimitem log dublu la fiecare refresh de pagină
          const lastLoggedSession = sessionStorage.getItem('last_logged_in_user');
          if (lastLoggedSession !== session?.user?.id) {
            await triggerLog('auth_login', `Utilizatorul ${userEmail} s-a logat cu succes pe platformă.`);
            if (session?.user?.id) {
              sessionStorage.setItem('last_logged_in_user', session.user.id);
            }
          }
          break;

        case 'SIGNED_OUT':
          await triggerLog('auth_logout', 'Un utilizator s-a deconectat de pe cont.');
          sessionStorage.removeItem('last_logged_in_user');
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