import NextAuth, { DefaultSession, NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { SupabaseAdapter } from "@auth/supabase-adapter";
import { createClient } from "@supabase/supabase-js";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      username?: string;
    } & DefaultSession["user"];
  }
}

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function generateUniqueUsername(email: string, name?: string | null): Promise<string> {
  let baseUsername = (name || email.split("@")[0])
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "")
    .slice(0, 15);

  if (!baseUsername) baseUsername = "user";

  let username = baseUsername;
  let isUnique = false;
  let counter = 0;

  while (!isUnique) {
    const { data } = await supabaseAdmin
      .from("profiles")
      .select("username")
      .eq("username", username)
      .maybeSingle();

    if (!data) {
      isUnique = true;
    } else {
      counter++;
      username = `${baseUsername}${counter}`;
    }
  }

  return username;
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  adapter: SupabaseAdapter({
    url: process.env.NEXT_PUBLIC_SUPABASE_URL!,
    secret: process.env.SUPABASE_SERVICE_ROLE_KEY!,
  }),
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;

      try {
        // Verificăm dacă utilizatorul are deja profil creat în tabela 'profiles'
        const { data: existingProfile } = await supabaseAdmin
          .from("profiles")
          .select("id")
          .eq("id", user.id)
          .maybeSingle();

        // Dacă e cont nou, generăm username unic și salvăm profilul direct la signIn
        if (!existingProfile) {
          const uniqueUsername = await generateUniqueUsername(user.email, user.name);

          await supabaseAdmin.from("profiles").upsert({
            id: user.id,
            email: user.email,
            username: uniqueUsername,
            full_name: user.name || "",
            avatar_url: user.image || "",
            updated_at: new Date().toISOString(),
          });
        }
      } catch (error) {
        console.error("Eroare la crearea profilului:", error);
      }

      return true;
    },
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;

        // Preluăm username-ul din BD pentru a-l avea în obiectul session
        const { data: profile } = await supabaseAdmin
          .from("profiles")
          .select("username")
          .eq("id", user.id)
          .maybeSingle();

        if (profile?.username) {
          session.user.username = profile.username;
        }
      }
      return session;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };