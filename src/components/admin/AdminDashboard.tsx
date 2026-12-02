"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, LogOut, RefreshCw } from "lucide-react";

type Enquiry = {
  id: number;
  fullName: string;
  email: string;
  company: string | null;
  country: string | null;
  phone: string | null;
  service: string;
  budget: string | null;
  timeline: string | null;
  description: string;
  preferredContact: string | null;
  status: string;
  emailDelivered: boolean;
  emailError: string | null;
  createdAt: string;
};

type Consultation = {
  id: number;
  fullName: string;
  email: string;
  company: string | null;
  country: string | null;
  service: string;
  preferredDate: string;
  preferredTime: string;
  timezone: string;
  notes: string | null;
  status: string;
  emailDelivered: boolean;
  emailError: string | null;
  createdAt: string;
};

const ENQUIRY_STATUSES = ["new", "in_review", "quoted", "won", "closed"];
const CONSULTATION_STATUSES = ["requested", "confirmed", "completed", "declined"];

function formatDate(value: string) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export function AdminDashboard() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<"enquiries" | "consultations">("enquiries");
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const response = await fetch(
        `/api/admin/enquiries?type=${tab}`,
        { cache: "no-store" },
      );

      if (response.status === 401) {
        setAuthed(false);
        return;
      }

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        rows?: unknown[];
      } | null;

      if (!response.ok || !result?.ok) {
        setLoadError(result?.message ?? "We could not load the records.");
        return;
      }

      if (tab === "enquiries") {
        setEnquiries((result.rows ?? []) as Enquiry[]);
      } else {
        setConsultations((result.rows ?? []) as Consultation[]);
      }
    } catch {
      setLoadError("We could not reach the server.");
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    if (authed === false) return;
    void load();
  }, [authed, load]);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoggingIn(true);
    setLoginError("");

    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !result?.ok) {
        setLoginError(result?.message ?? "That password is not correct.");
        return;
      }

      setPassword("");
      setAuthed(true);
    } catch {
      setLoginError("We could not reach the server.");
    } finally {
      setLoggingIn(false);
    }
  };

  const updateStatus = async (
    type: "enquiries" | "consultations",
    id: number,
    status: string,
  ) => {
    try {
      const response = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id, status }),
      });
      if (!response.ok) return;
      await load();
    } catch {
      setLoadError("We could not update that record.");
    }
  };

  const signOut = async () => {
    await fetch("/api/admin/session", { method: "DELETE" }).catch(() => null);
    setAuthed(false);
    setEnquiries([]);
    setConsultations([]);
  };

  if (authed === false) {
    return (
      <form
        onSubmit={handleLogin}
        className="mx-auto max-w-sm rounded-2xl border border-brand-line bg-brand-cloud p-7"
      >
        <h1 className="font-display text-[20px] font-bold text-ink">
          Admin sign in
        </h1>
        <p className="mt-2 text-[13px] leading-relaxed text-brand-slate">
          Enter the dashboard password to review stored enquiries and
          consultation requests.
        </p>

        {loginError ? (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-brand-magenta/30 bg-brand-magenta/5 px-3 py-2 text-[12.5px] text-brand-slate"
          >
            {loginError}
          </p>
        ) : null}

        <label
          htmlFor="admin-password"
          className="mt-5 block text-[12px] font-medium text-brand-slate"
        >
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 w-full rounded-xl border border-brand-line bg-white px-4 py-3 text-[14px] text-ink outline-none focus:border-brand-blue/60"
        />

        <button
          type="submit"
          disabled={loggingIn}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-[14px] font-semibold text-white disabled:opacity-70"
        >
          {loggingIn ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Sign in
        </button>
      </form>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {(["enquiries", "consultations"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-full px-4 py-2 text-[13px] font-semibold capitalize transition-colors ${
                tab === key
                  ? "bg-brand-blue text-white"
                  : "border border-brand-line bg-white text-brand-slate hover:border-brand-blue/40"
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void load()}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-line bg-white px-4 py-2 text-[13px] font-semibold text-brand-slate hover:border-brand-blue/40"
          >
            {loading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <RefreshCw className="h-3.5 w-3.5" />
            )}
            Refresh
          </button>
          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-line bg-white px-4 py-2 text-[13px] font-semibold text-brand-slate hover:border-brand-blue/40"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </button>
        </div>
      </div>

      {loadError ? (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-brand-magenta/30 bg-brand-magenta/5 px-4 py-3 text-[13px] text-brand-slate"
        >
          {loadError}
        </p>
      ) : null}

      {loading && !enquiries.length && !consultations.length ? (
        <p className="mt-8 flex items-center gap-2 text-[13.5px] text-brand-slate">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading records…
        </p>
      ) : null}

      {tab === "enquiries" ? (
        <div className="mt-6 space-y-4">
          {enquiries.length === 0 && !loading ? (
            <p className="rounded-xl border border-brand-line bg-brand-cloud px-5 py-6 text-[13.5px] text-brand-slate">
              No enquiries have been stored yet. Submissions from the contact
              form appear here immediately.
            </p>
          ) : null}

          {enquiries.map((enquiry) => (
            <article
              key={enquiry.id}
              className="rounded-2xl border border-brand-line bg-white p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-[16px] font-bold text-ink">
                    {enquiry.fullName}
                    {enquiry.company ? (
                      <span className="font-sans text-[13px] font-normal text-brand-slate">
                        {" "}
                        · {enquiry.company}
                      </span>
                    ) : null}
                  </h2>
                  <p className="mt-1 text-[12.5px] text-brand-slate">
                    <a
                      href={`mailto:${enquiry.email}`}
                      className="underline underline-offset-4"
                    >
                      {enquiry.email}
                    </a>
                    {enquiry.phone ? ` · ${enquiry.phone}` : ""}
                    {enquiry.country ? ` · ${enquiry.country}` : ""}
                    {` · ${formatDate(enquiry.createdAt)}`}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      enquiry.emailDelivered
                        ? "bg-brand-teal/10 text-brand-teal"
                        : "bg-brand-magenta/10 text-brand-magenta"
                    }`}
                  >
                    {enquiry.emailDelivered
                      ? "Email sent"
                      : "Stored, email not sent"}
                  </span>
                  <select
                    value={enquiry.status}
                    onChange={(event) =>
                      void updateStatus(
                        "enquiries",
                        enquiry.id,
                        event.target.value,
                      )
                    }
                    className="rounded-lg border border-brand-line bg-white px-2.5 py-1.5 text-[12.5px] text-ink"
                    aria-label={`Status for enquiry ${enquiry.id}`}
                  >
                    {ENQUIRY_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status.replace("_", " ")}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <dl className="mt-4 grid gap-x-6 gap-y-2 text-[13px] sm:grid-cols-3">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-brand-slate/70">
                    Service
                  </dt>
                  <dd className="text-ink">{enquiry.service}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-brand-slate/70">
                    Budget
                  </dt>
                  <dd className="text-ink">{enquiry.budget || "Not given"}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-brand-slate/70">
                    Timeline
                  </dt>
                  <dd className="text-ink">{enquiry.timeline || "Not given"}</dd>
                </div>
              </dl>

              <p className="mt-4 whitespace-pre-wrap border-t border-brand-line pt-4 text-[13.5px] leading-relaxed text-brand-slate">
                {enquiry.description}
              </p>

              {enquiry.emailError ? (
                <p className="mt-3 text-[12px] text-brand-magenta">
                  Email delivery error: {enquiry.emailError}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {consultations.length === 0 && !loading ? (
            <p className="rounded-xl border border-brand-line bg-brand-cloud px-5 py-6 text-[13.5px] text-brand-slate">
              No consultation requests yet. Requests made through the booking
              form appear here with their requested slot.
            </p>
          ) : null}

          {consultations.map((consultation) => (
            <article
              key={consultation.id}
              className="rounded-2xl border border-brand-line bg-white p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-[16px] font-bold text-ink">
                    {consultation.fullName}
                    {consultation.company ? (
                      <span className="font-sans text-[13px] font-normal text-brand-slate">
                        {" "}
                        · {consultation.company}
                      </span>
                    ) : null}
                  </h2>
                  <p className="mt-1 text-[12.5px] text-brand-slate">
                    <a
                      href={`mailto:${consultation.email}`}
                      className="underline underline-offset-4"
                    >
                      {consultation.email}
                    </a>
                    {consultation.country ? ` · ${consultation.country}` : ""}
                    {` · ${formatDate(consultation.createdAt)}`}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      consultation.emailDelivered
                        ? "bg-brand-teal/10 text-brand-teal"
                        : "bg-brand-magenta/10 text-brand-magenta"
                    }`}
                  >
                    {consultation.emailDelivered
                      ? "Email sent"
                      : "Stored, email not sent"}
                  </span>
                  <select
                    value={consultation.status}
                    onChange={(event) =>
                      void updateStatus(
                        "consultations",
                        consultation.id,
                        event.target.value,
                      )
                    }
                    className="rounded-lg border border-brand-line bg-white px-2.5 py-1.5 text-[12.5px] text-ink"
                    aria-label={`Status for consultation ${consultation.id}`}
                  >
                    {CONSULTATION_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <dl className="mt-4 grid gap-x-6 gap-y-2 text-[13px] sm:grid-cols-3">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-brand-slate/70">
                    Service
                  </dt>
                  <dd className="text-ink">{consultation.service}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-brand-slate/70">
                    Requested slot
                  </dt>
                  <dd className="text-ink">
                    {consultation.preferredDate} · {consultation.preferredTime}{" "}
                    IST
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-brand-slate/70">
                    Visitor timezone
                  </dt>
                  <dd className="text-ink">{consultation.timezone}</dd>
                </div>
              </dl>

              {consultation.notes ? (
                <p className="mt-4 whitespace-pre-wrap border-t border-brand-line pt-4 text-[13.5px] leading-relaxed text-brand-slate">
                  {consultation.notes}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
