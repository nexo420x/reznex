import NextAuth, { DefaultSession, NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { createClient } from "@supabase/supabase-js";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      username?: string;
    } & DefaultSession["user"];
  }
}

// Client Supabase cu drepturi de Admin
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
  // Fara SupabaseAdapter -> folosim JWT pur, sincronizat direct cu tabela ta 'profiles'
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;

      try {
        // Verificăm dacă userul există deja în tabela 'profiles' după email
        const { data: existingProfile } = await supabaseAdmin
          .from("profiles")
          .select("id")
          .eq("email", user.email)
          .maybeSingle();

        // Dacă e prima autentificare, îi creăm profilul cu un ID generat unic
        if (!existingProfile) {
          const uniqueUsername = await generateUniqueUsername(user.email, user.name);

          const { error } = await supabaseAdmin.from("profiles").insert({
            email: user.email,
            username: uniqueUsername,
            avatar_url: user.image || "",
            updated_at: new Date().toISOString(),
          });

          if (error) {
            console.error("Eroare la inserare în profiles:", error);
            return false;
          }
        }
      } catch (error) {
        console.error("Eroare în signIn callback:", error);
        return false;
      }

      return true;
    },
    async jwt({ token, user }) {
      // Preluăm profilul din Supabase folosind email-ul
      if (token.email) {
        const { data: profile } = await supabaseAdmin
          .from("profiles")
          .select("id, username")
          .eq("email", token.email)
          .maybeSingle();

        if (profile) {
          token.id = profile.id;
          token.username = profile.username;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.username = token.username as string;
      }
      return session;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };