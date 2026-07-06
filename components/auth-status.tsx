"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export function AuthStatus() {
  const [email, setEmail] = useState<string | null>(null);
  const supabase = getSupabaseBrowserClient();

  useEffect(() => {
    if (!supabase) {
      return;
    }

    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user.email ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  async function signOut() {
    await supabase?.auth.signOut();
    setEmail(null);
  }

  if (!supabase) {
    return (
      <Link href="/auth" className="rounded-md border border-line px-3 py-2 text-sm font-semibold text-ink">
        Configure auth
      </Link>
    );
  }

  if (!email) {
    return (
      <Link href="/auth" className="rounded-md bg-ink px-3 py-2 text-sm font-semibold text-white">
        Log in
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="max-w-[180px] truncate text-muted">{email}</span>
      <button
        onClick={signOut}
        className="rounded-md border border-line bg-white px-3 py-2 font-semibold text-ink hover:bg-surface"
      >
        Log out
      </button>
    </div>
  );
}
