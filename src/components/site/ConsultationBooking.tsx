"use client";

import { useMemo, useRef, useState } from "react";
import { CalendarCheck, CheckCircle2, Loader2 } from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/enquiry-schema";

type Status = "idle" | "submitting" | "success" | "error";

const TIME_SLOTS = [
  "09:30 – 10:30 IST",
  "11:00 – 12:00 IST",
  "14:00 – 15:00 IST",
  "16:00 – 17:00 IST",
  "18:00 – 18:30 IST",
];

function nextBusinessDays(count: number) {
  const days: { value: string; label: string; weekday: string }[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    const weekday = cursor.getDay();
    if (weekday !== 0) {
      days.push({
        value: cursor.toISOString().slice(0, 10),
        label: cursor.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
        }),
        weekday: cursor.toLocaleDateString("en-GB", { weekday: "short" }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function ConsultationBooking() {
  const days = useMemo(() => nextBusinessDays(8), []);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const startedAt = useRef<number>(Date.now());

  const field =
    "w-full rounded-xl border border-brand-line bg-white px-4 py-3 text-[14px] text-ink outline-none transition-colors placeholder:text-brand-slate/50 focus:border-brand-blue/60";

  const errorText = (key: string) =>
    errors[key] ? (
      <p className="mt-1.5 text-[12px] text-brand-magenta">{errors[key]}</p>
    ) : null;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    setErrors({});

    const form = new FormData(event.currentTarget);
    const payload = {
      fullName: String(form.get("fullName") ?? ""),
      email: String(form.get("email") ?? ""),
      company: String(form.get("company") ?? ""),
      country: String(form.get("country") ?? ""),
      service: String(form.get("service") ?? ""),
      preferredDate: String(form.get("preferredDate") ?? ""),
      preferredTime: String(form.get("preferredTime") ?? ""),
      timezone: String(form.get("timezone") ?? "UTC"),
      notes: String(form.get("notes") ?? ""),
      website: String(form.get("website") ?? ""),
      startedAt: startedAt.current,
    };

    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        errors?: Record<string, string>;
        reference?: string;
      } | null;

      if (!response.ok || !result?.ok) {
        setStatus("error");
        setErrors(result?.errors ?? {});
        setMessage(
          result?.message ??
            "We could not save that request. Please try again or email info@globalinfosofts.com.",
        );
        return;
      }

      setStatus("success");
      setReference(result.reference ?? "");
      setMessage(
        result.message ??
          "Your consultation request is saved. We will confirm the time by email within one business day.",
      );
      startedAt.current = Date.now();
    } catch {
      setStatus("error");
      setMessage(
        "We could not reach the server. Check your connection and try again, or email info@globalinfosofts.com.",
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-brand-line bg-brand-cloud p-6 sm:p-7"
      >
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-lime/15 text-brand-teal">
          <CheckCircle2 className="h-5 w-5" />
        </span>
        <h3 className="mt-5 font-display text-[20px] font-bold text-ink">
          Request received
        </h3>
        <p className="mt-3 text-[14px] leading-relaxed text-brand-slate">
          {message}
        </p>
        {reference ? (
          <p className="mt-4 inline-flex rounded-lg border border-brand-line bg-white px-3 py-2 text-[12.5px] text-brand-slate">
            Reference{" "}
            <span className="ml-1.5 font-semibold text-ink">{reference}</span>
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setMessage("");
          }}
          className="mt-6 text-[13.5px] font-semibold text-brand-blue underline underline-offset-4 hover:text-brand-cyan"
        >
          Request another slot
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-brand-line bg-brand-cloud p-6 sm:p-7"
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
        <CalendarCheck className="h-5 w-5" />
      </span>
      <h3 className="mt-4 font-display text-[19px] font-bold text-ink">
        Book a free 30-minute consultation
      </h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-brand-slate">
        Pick a slot that suits your working day. We confirm by email and use the
        call to understand the problem properly — not to pitch.
      </p>

      {status === "error" ? (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-brand-magenta/30 bg-brand-magenta/5 px-4 py-3 text-[13px] leading-relaxed text-brand-slate"
        >
          {message}
        </div>
      ) : null}

      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="booking-website">Website</label>
        <input id="booking-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="book-name" className="mb-2 block text-[12px] font-medium text-brand-slate">
            Full name
          </label>
          <input
            id="book-name"
            name="fullName"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "book-name-error" : undefined}
            className={field}
          />
          {errorText("fullName")}
        </div>
        <div>
          <label htmlFor="book-email" className="mb-2 block text-[12px] font-medium text-brand-slate">
            Business email
          </label>
          <input
            id="book-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "book-email-error" : undefined}
            className={field}
          />
          {errorText("email")}
        </div>
        <div>
          <label htmlFor="book-company" className="mb-2 block text-[12px] font-medium text-brand-slate">
            Company <span className="text-brand-slate/60">(optional)</span>
          </label>
          <input
            id="book-company"
            name="company"
            autoComplete="organization"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="book-country" className="mb-2 block text-[12px] font-medium text-brand-slate">
            Country
          </label>
          <input
            id="book-country"
            name="country"
            autoComplete="country-name"
            className={field}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="book-service" className="mb-2 block text-[12px] font-medium text-brand-slate">
            What would you like to discuss?
          </label>
          <select
            id="book-service"
            name="service"
            required
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "book-service-error" : undefined}
            className={`${field} appearance-none`}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errorText("service")}
        </div>
        <div className="sm:col-span-2">
          <span className="mb-2 block text-[12px] font-medium text-brand-slate">
            Preferred date
          </span>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {days.map((day) => (
              <label
                key={day.value}
                className="cursor-pointer rounded-xl border border-brand-line bg-white px-3 py-2.5 text-center transition-colors hover:border-brand-blue/40 has-[:checked]:border-brand-blue has-[:checked]:bg-brand-blue has-[:checked]:text-white"
              >
                <input
                  type="radio"
                  name="preferredDate"
                  value={day.value}
                  required
                  className="sr-only"
                />
                <span className="block text-[11px] uppercase tracking-[0.12em] opacity-70">
                  {day.weekday}
                </span>
                <span className="mt-0.5 block text-[14px] font-semibold">{day.label}</span>
              </label>
            ))}
          </div>
          {errorText("preferredDate")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="book-time" className="mb-2 block text-[12px] font-medium text-brand-slate">
            Preferred time
          </label>
          <select
            id="book-time"
            name="preferredTime"
            required
            aria-invalid={Boolean(errors.preferredTime)}
            aria-describedby={errors.preferredTime ? "book-time-error" : undefined}
            className={`${field} appearance-none`}
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errorText("preferredTime")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="book-notes" className="mb-2 block text-[12px] font-medium text-brand-slate">
            Anything we should know first? <span className="text-brand-slate/60">(optional)</span>
          </label>
          <textarea
            id="book-notes"
            name="notes"
            rows={3}
            placeholder="A sentence or two about the project helps us come prepared."
            className={`${field} resize-none`}
          />
        </div>
        <input type="hidden" name="timezone" value="IST (Asia/Kolkata)" />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_14px_38px_-16px_rgba(8,124,235,0.95)] transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Requesting slot…
          </>
        ) : (
          "Request this slot"
        )}
      </button>
      <p className="mt-4 text-[11.5px] leading-relaxed text-brand-slate/70">
        No payment, no obligation. If the slot does not work we will offer
        alternatives.
      </p>
    </form>
  );
}
