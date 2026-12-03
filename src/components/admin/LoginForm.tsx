"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, KeyRound, Loader2, Mail, ShieldCheck } from "lucide-react";

type Mode = "signin" | "setup" | "reset";

type ApiResult = {
  ok?: boolean;
  message?: string;
  requiresTwoFactor?: boolean;
  email?: string;
};

export function LoginForm({
  mode: initialMode,
  next,
}: {
  mode: Mode;
  next?: string;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const [mode, setMode] = useState<Mode>(initialMode);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [requiresTwoFactor, setRequiresTwoFactor] = useState(false);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (params.get("setup") === "1") setMode("setup");
    if (params.get("reset") === "1") setMode("reset");
  }, [params]);

  async function post(url: string, body: unknown): Promise<ApiResult> {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const result = (await response.json().catch(() => null)) as ApiResult | null;
    if (!response.ok || !result?.ok) {
      throw new Error(result?.message ?? "Something went wrong. Please try again.");
    }
    return result;
  }

  async function handleSignIn(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");

    try {
      const result = await post("/api/admin/session", { email, password, code });
      if (result.requiresTwoFactor) {
        setRequiresTwoFactor(true);
        setNotice("Enter the 6-digit code from your authenticator app.");
        return;
      }
      router.replace(next ?? "/admin");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We could not sign you in.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSetup(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");

    try {
      await post("/api/admin/setup", {
        name,
        email,
        password,
        confirmPassword,
      });
      setNotice(
        "Your administrator account is ready. Sign in with it below.",
      );
      setMode("signin");
      setPassword("");
      setConfirmPassword("");
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "We could not create the account.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleReset(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");

    try {
      await post("/api/admin/password/forgot", { email });
      setNotice(
        "If that address belongs to an administrator, a reset link is on its way. The link expires in one hour.",
      );
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "We could not start the password reset.",
      );
    } finally {
      setBusy(false);
    }
  }

  const titles: Record<Mode, string> = {
    signin: "Sign in to the dashboard",
    setup: "Create the first administrator",
    reset: "Reset your password",
  };

  const blurbs: Record<Mode, string> = {
    signin:
      "Use the administrator account you set up for this site. If you have two-factor authentication enabled, you will be asked for a code next.",
    setup:
      "This runs once, to create the account that manages the site. There is no default password — you choose it here.",
    reset:
      "Enter your administrator email address and we will send you a link to choose a new password.",
  };

  return (
    <div className="rounded-[22px] border border-white/12 bg-white/[0.04] p-7 backdrop-blur-xl sm:p-8">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue to-brand-cyan text-white">
        {mode === "setup" ? (
          <ShieldCheck className="h-5 w-5" />
        ) : mode === "reset" ? (
          <KeyRound className="h-5 w-5" />
        ) : (
          <Mail className="h-5 w-5" />
        )}
      </div>

      <h1 className="mt-6 font-display text-[24px] font-extrabold text-white">
        {titles[mode]}
      </h1>
      <p className="mt-3 text-[13.5px] leading-relaxed text-white/55">
        {blurbs[mode]}
      </p>

      {error ? (
        <p
          role="alert"
          className="mt-5 rounded-xl border border-brand-magenta/35 bg-brand-magenta/10 px-4 py-3 text-[13px] text-white/85"
        >
          {error}
        </p>
      ) : null}

      {notice ? (
        <p
          role="status"
          className="mt-5 rounded-xl border border-brand-cyan/30 bg-brand-cyan/10 px-4 py-3 text-[13px] text-white/85"
        >
          {notice}
        </p>
      ) : null}

      {mode === "signin" ? (
        <form onSubmit={handleSignIn} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-[12px] font-semibold text-white/70"
            >
              Email address
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 h-12 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 text-[15px] text-white outline-none transition-colors placeholder:text-white/30 focus:border-brand-cyan/60"
              placeholder="you@yourcompany.com"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[12px] font-semibold text-white/70"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 h-12 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 text-[15px] text-white outline-none transition-colors placeholder:text-white/30 focus:border-brand-cyan/60"
            />
          </div>

          {requiresTwoFactor ? (
            <div>
              <label
                htmlFor="admin-code"
                className="block text-[12px] font-semibold text-white/70"
              >
                Verification code
              </label>
              <input
                id="admin-code"
                inputMode="numeric"
                autoComplete="one-time-code"
                required
                value={code}
                onChange={(event) => setCode(event.target.value)}
                className="mt-2 h-12 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 text-[15px] tracking-[0.3em] text-white outline-none transition-colors focus:border-brand-cyan/60"
                placeholder="123456"
              />
            </div>
          ) : null}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-blue to-brand-cyan text-[14px] font-semibold text-white transition-opacity hover:opacity-95 disabled:opacity-70"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {busy ? "Signing in…" : "Sign in"}
          </button>

          <div className="flex items-center justify-between gap-3 pt-1 text-[12.5px]">
            <button
              type="button"
              onClick={() => {
                setMode("reset");
                setError("");
                setNotice("");
              }}
              className="font-semibold text-brand-cyan hover:underline"
            >
              Forgotten your password?
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("setup");
                setError("");
                setNotice("");
              }}
              className="font-semibold text-white/50 hover:text-white"
            >
              First time here?
            </button>
          </div>
        </form>
      ) : null}

      {mode === "setup" ? (
        <form onSubmit={handleSetup} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="setup-name"
              className="block text-[12px] font-semibold text-white/70"
            >
              Your name
            </label>
            <input
              id="setup-name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 h-12 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 text-[15px] text-white outline-none transition-colors focus:border-brand-cyan/60"
            />
          </div>

          <div>
            <label
              htmlFor="setup-email"
              className="block text-[12px] font-semibold text-white/70"
            >
              Email address
            </label>
            <input
              id="setup-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 h-12 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 text-[15px] text-white outline-none transition-colors focus:border-brand-cyan/60"
            />
          </div>

          <div>
            <label
              htmlFor="setup-password"
              className="block text-[12px] font-semibold text-white/70"
            >
              Password
            </label>
            <input
              id="setup-password"
              type="password"
              autoComplete="new-password"
              required
              minLength={12}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 h-12 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 text-[15px] text-white outline-none transition-colors focus:border-brand-cyan/60"
            />
            <p className="mt-2 text-[11.5px] leading-relaxed text-white/40">
              At least 12 characters, with an upper case letter, a lower case
              letter, a number and a symbol.
            </p>
          </div>

          <div>
            <label
              htmlFor="setup-confirm"
              className="block text-[12px] font-semibold text-white/70"
            >
              Confirm the password
            </label>
            <input
              id="setup-confirm"
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="mt-2 h-12 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 text-[15px] text-white outline-none transition-colors focus:border-brand-cyan/60"
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-blue to-brand-cyan text-[14px] font-semibold text-white transition-opacity hover:opacity-95 disabled:opacity-70"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {busy ? "Creating…" : "Create the administrator account"}
          </button>

          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setError("");
            }}
            className="w-full text-[12.5px] font-semibold text-white/50 hover:text-white"
          >
            I already have an account
          </button>
        </form>
      ) : null}

      {mode === "reset" ? (
        <form onSubmit={handleReset} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="reset-email"
              className="block text-[12px] font-semibold text-white/70"
            >
              Email address
            </label>
            <input
              id="reset-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 h-12 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 text-[15px] text-white outline-none transition-colors focus:border-brand-cyan/60"
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-blue to-brand-cyan text-[14px] font-semibold text-white transition-opacity hover:opacity-95 disabled:opacity-70"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {busy ? "Sending…" : "Send the reset link"}
            {!busy ? <ArrowRight className="h-4 w-4" /> : null}
          </button>

          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setError("");
              setNotice("");
            }}
            className="w-full text-[12.5px] font-semibold text-white/50 hover:text-white"
          >
            Back to sign in
          </button>
        </form>
      ) : null}

      <p className="mt-7 border-t border-white/10 pt-5 text-[11.5px] leading-relaxed text-white/35">
        This area is for staff only. Every sign-in attempt, failed or
        successful, is recorded with the date, time and device.
      </p>

      <p className="mt-4 text-[11.5px] text-white/35">
        <Link href="/" className="font-semibold text-white/50 hover:text-white">
          Return to the website
        </Link>
      </p>
    </div>
  );
}
