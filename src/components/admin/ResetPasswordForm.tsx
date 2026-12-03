"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { KeyRound, Loader2 } from "lucide-react";

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      const response = await fetch("/api/admin/password/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password, confirmPassword }),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !result?.ok) {
        setError(result?.message ?? "We could not change the password.");
        return;
      }

      setDone(true);
      setTimeout(() => router.replace("/admin/login"), 2500);
    } catch {
      setError("We could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-[22px] border border-white/12 bg-white/[0.04] p-7 backdrop-blur-xl sm:p-8">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue to-brand-cyan text-white">
        <KeyRound className="h-5 w-5" />
      </div>

      <h1 className="mt-6 font-display text-[24px] font-extrabold text-white">
        Choose a new password
      </h1>
      <p className="mt-3 text-[13.5px] leading-relaxed text-white/55">
        {token
          ? "Pick a password you have not used before. You will be signed out of other devices when it is changed."
          : "This page needs the link from your reset email. Request a new link from the sign-in page if you do not have one."}
      </p>

      {error ? (
        <p
          role="alert"
          className="mt-5 rounded-xl border border-brand-magenta/35 bg-brand-magenta/10 px-4 py-3 text-[13px] text-white/85"
        >
          {error}
        </p>
      ) : null}

      {done ? (
        <p
          role="status"
          className="mt-5 rounded-xl border border-brand-cyan/30 bg-brand-cyan/10 px-4 py-3 text-[13px] text-white/85"
        >
          Your password has been changed. Taking you to the sign-in page…
        </p>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="new-password"
            className="block text-[12px] font-semibold text-white/70"
          >
            New password
          </label>
          <input
            id="new-password"
            type="password"
            autoComplete="new-password"
            required
            minLength={12}
            disabled={!token || done}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 text-[15px] text-white outline-none transition-colors focus:border-brand-cyan/60 disabled:opacity-60"
          />
          <p className="mt-2 text-[11.5px] leading-relaxed text-white/40">
            At least 12 characters, with an upper case letter, a lower case
            letter, a number and a symbol.
          </p>
        </div>

        <div>
          <label
            htmlFor="confirm-password"
            className="block text-[12px] font-semibold text-white/70"
          >
            Confirm the new password
          </label>
          <input
            id="confirm-password"
            type="password"
            autoComplete="new-password"
            required
            disabled={!token || done}
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 text-[15px] text-white outline-none transition-colors focus:border-brand-cyan/60 disabled:opacity-60"
          />
        </div>

        <button
          type="submit"
          disabled={busy || !token || done}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-blue to-brand-cyan text-[14px] font-semibold text-white transition-opacity hover:opacity-95 disabled:opacity-60"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {busy ? "Saving…" : "Change my password"}
        </button>
      </form>
    </div>
  );
}
