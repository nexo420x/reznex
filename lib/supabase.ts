import { createBrowserClient } from "@supabase/ssr";

export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  {
    auth: {
      flowType: "pkce",
      persistSession: true, // Forțăm browserul să persiste sesiunea local
      detectSessionInUrl: true, // Ajută clientul să prindă detalii din URL dacă e cazul
    },
  }
);