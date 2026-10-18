"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";
import { supabase } from "@/lib/supabase";
import { authHref } from "@/lib/auth-navigation";

export default function FollowMaker({ makerId }: { makerId: string }) {
  const { user } = useAuth();
  const { locale } = useLocale();
  const en = locale === "en";
  const [following, setFollowing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let alive = true;
    if (user) void supabase.from("maker_follows").select("maker_id").eq("follower_id", user.id).eq("maker_id", makerId).maybeSingle().then(({ data }) => { if (alive) setFollowing(!!data); });
    return () => { alive = false; };
  }, [user, makerId]);

  if (user?.id === makerId) return null;
  return <div className="my-3"><button disabled={busy} className="rounded-xl bg-[#ffb800] px-4 py-3 text-xs font-black text-zinc-950 disabled:opacity-50" onClick={async () => {
    if (!user) { location.assign(authHref(location.pathname)); return; }
    setBusy(true);
    const { error } = following
      ? await supabase.from("maker_follows").delete().eq("follower_id", user.id).eq("maker_id", makerId)
      : await supabase.from("maker_follows").insert({ follower_id: user.id, maker_id: makerId });
    if (error) setMessage(en ? "Following makers isn’t available right now. Please try again later." : "Urmărirea makerilor nu este disponibilă momentan. Reîncearcă mai târziu.");
    else {
      setFollowing(!following);
      setMessage(following
        ? en ? "You’re no longer following this maker." : "Nu mai urmărești acest maker."
        : en ? "You’re following this maker! Updates will appear in Workshop → Profile." : "Îl urmărești! Noutățile apar în Atelier → Profil.");
    }
    setBusy(false);
  }}>{busy ? en ? "Saving…" : "Se salvează…" : following ? en ? "Following · Unfollow" : "Urmărești · Renunță" : en ? "+ Follow maker" : "+ Urmărește makerul"}</button><p role="status" className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{message}</p></div>;
}
