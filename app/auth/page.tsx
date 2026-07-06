"use client";

import { useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const supabase = getSupabaseBrowserClient();

  async function submit(mode: "login" | "signup") {
    setMessage("");
    if (!supabase) {
      setMessage("Add Supabase environment variables to enable authentication.");
      return;
    }

    const result =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    setMessage(result.error ? result.error.message : mode === "login" ? "Logged in." : "Check your email to confirm sign up.");
  }

  return (
    <div className="mx-auto max-w-md rounded-lg border border-line bg-white p-6">
      <h1 className="text-2xl font-bold text-ink">Access Relay</h1>
      <div className="mt-6 grid gap-4">
        <label>
          Email
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </label>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => submit("login")} className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white">
            Log in
          </button>
          <button
            onClick={() => submit("signup")}
            className="rounded-md border border-line px-4 py-2 text-sm font-semibold text-ink"
          >
            Sign up
          </button>
        </div>
        {message ? <p className="text-sm text-muted">{message}</p> : null}
      </div>
    </div>
  );
}
