"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CalendarCheck, CheckCircle2, Loader2, RefreshCw } from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/enquiry-schema";

type Status = "idle" | "submitting" | "success" | "error";

type Slot = {
  start: string;
  end: string;
  date: string;
  time: string;
  istLabel: string;
};

type Day = {
  date: string;
  weekday: string;
  label: string;
  slots: Slot[];
};

type Availability = {
  timezone: string;
  timezoneLabel: string;
  durationMinutes: number;
  days: Day[];
};

/** Renders a UTC instant in the visitor's own timezone. */
function formatLocal(iso: string, timeZone?: string) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone,
    }).format(new Date(iso));
  } catch {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  }
}

function detectTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || undefined;
  } catch {
    return undefined;
  }
}

export function ConsultationBooking() {
  const [availability, setAvailability] = useState<Availability | null>(null);
  const [loadState, setLoadState] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [loadError, setLoadError] = useState("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const startedAt = useRef<number>(Date.now());
  const visitorTz = useRef<string | undefined>(undefined);

  const loadAvailability = useCallback(async () => {
    setLoadState("loading");
    setLoadError("");
    try {
      const response = await fetch("/api/consultations/availability", {
        cache: "no-store",
      });
      const result = (await response.json().catch(() => null)) as
        | (Availability & { ok?: boolean; message?: string })
        | null;

      if (!response.ok || !result?.ok) {
        setLoadState("error");
        setLoadError(
          result?.message ??
            "We could not load the calendar just now. Please email info@globalinfosofts.com and we will arrange a time with you.",
        );
        return;
      }

      const days = (result.days ?? []).filter((day) => day.slots.length > 0);
      setAvailability({ ...result, days });
      setLoadState("ready");
      setSelectedDate((current) => {
        if (current && days.some((day) => day.date === current)) return current;
        return days[0]?.date ?? "";
      });
      setSelectedTime((current) => {
        if (!current) return "";
        const owner = days.find((candidate) =>
          candidate.slots.some((slot) => slot.time === current),
        );
        return owner ? current : "";
      });
    } catch {
      setLoadState("error");
      setLoadError(
        "We could not reach the server. Check your connection and try again, or email info@globalinfosofts.com.",
      );
    }
  }, []);

  useEffect(() => {
    visitorTz.current = detectTimeZone();
    void loadAvailability();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const day =
    availability?.days.find((candidate) => candidate.date === selectedDate) ??
    availability?.days[0];

  const selectedSlot = day?.slots.find((slot) => slot.time === selectedTime);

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
      preferredDate: selectedDate,
      preferredTime: selectedTime,
      timezone: visitorTz.current ?? "IST (UTC+5:30)",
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
        if (response.status === 409) {
          void loadAvailability();
        }
        return;
      }

      setStatus("success");
      setReference(result.reference ?? "");
      setMessage(
        result.message ??
          "Your consultation request is saved. We will confirm the time by email within one business day.",
      );
      startedAt.current = Date.now();
      void loadAvailability();
    } catch {
      setStatus("error");
      setMessage(
        "We could not reach the server. Check your connection and try again, or email info@globalinfosofts.com.",
      );
    }
  };

  const field =
    "w-full rounded-xl border border-brand-line bg-white px-4 py-3 text-[14px] text-ink outline-none transition-colors placeholder:text-brand-slate/50 focus:border-brand-blue/60";

  const errorText = (key: string) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1.5 text-[12px] text-brand-magenta">
        {errors[key]}
      </p>
    ) : null;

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
        {selectedSlot ? (
          <p className="mt-3 rounded-lg border border-brand-line bg-white px-3 py-2 text-[13px] text-brand-slate">
            Slot requested:{" "}
            <span className="font-semibold text-ink">{selectedSlot.istLabel}</span>{" "}
            on{" "}
            <span className="font-semibold text-ink">
              {new Intl.DateTimeFormat("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "UTC",
              }).format(new Date(`${selectedSlot.date}T00:00:00Z`))}
            </span>
            . This is not confirmed until we reply with a confirmation.
          </p>
        ) : null}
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
            void loadAvailability();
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
        Pick a slot that suits your working day. All times are shown in Indian
        Standard Time (IST, UTC+5:30) with your local time underneath. We
        confirm by email and use the call to understand the problem properly —
        not to pitch.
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
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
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
            aria-describedby={errors.email ? "email-error" : undefined}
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
            aria-describedby={errors.service ? "service-error" : undefined}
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
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="text-[12px] font-medium text-brand-slate">
              Preferred date
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-blue/70">
              Times in IST
            </span>
          </div>

          {loadState === "loading" ? (
            <div className="flex items-center gap-2 rounded-xl border border-brand-line bg-white px-4 py-6 text-[13px] text-brand-slate">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading available slots…
            </div>
          ) : null}

          {loadState === "error" ? (
            <div
              role="alert"
              className="rounded-xl border border-brand-magenta/30 bg-brand-magenta/5 px-4 py-4 text-[13px] leading-relaxed text-brand-slate"
            >
              <p>{loadError}</p>
              <button
                type="button"
                onClick={() => void loadAvailability()}
                className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-blue underline underline-offset-4"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Try again
              </button>
            </div>
          ) : null}

          {loadState === "ready" && availability?.days.length ? (
            <>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {availability.days.slice(0, 8).map((candidate) => (
                  <label
                    key={candidate.date}
                    className="cursor-pointer rounded-xl border border-brand-line bg-white px-3 py-2.5 text-center transition-colors hover:border-brand-blue/40 has-[:checked]:border-brand-blue has-[:checked]:bg-brand-blue has-[:checked]:text-white"
                  >
                    <input
                      type="radio"
                      name="preferredDate"
                      value={candidate.date}
                      checked={selectedDate === candidate.date}
                      onChange={() => {
                        setSelectedDate(candidate.date);
                        setSelectedTime("");
                      }}
                      required
                      className="sr-only"
                    />
                    <span className="block text-[11px] uppercase tracking-[0.12em] opacity-70">
                      {candidate.weekday}
                    </span>
                    <span className="mt-0.5 block text-[14px] font-semibold">
                      {candidate.label}
                    </span>
                    <span className="mt-0.5 block text-[10.5px] opacity-70">
                      {candidate.slots.length} free
                    </span>
                  </label>
                ))}
              </div>
              {errorText("preferredDate")}
            </>
          ) : null}

          {loadState === "ready" && !availability?.days.length ? (
            <p className="rounded-xl border border-brand-line bg-white px-4 py-4 text-[13px] leading-relaxed text-brand-slate">
              There are no open consultation slots in the next three weeks.
              Please email info@globalinfosofts.com and we will find a time that
              works for you.
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="book-time" className="mb-2 block text-[12px] font-medium text-brand-slate">
            Preferred time
          </label>
          {loadState === "ready" && day?.slots.length ? (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {day.slots.map((slot) => (
                <label
                  key={slot.start}
                  className="cursor-pointer rounded-xl border border-brand-line bg-white px-3 py-2.5 text-center transition-colors hover:border-brand-blue/40 has-[:checked]:border-brand-blue has-[:checked]:bg-brand-blue has-[:checked]:text-white"
                >
                  <input
                    type="radio"
                    name="preferredTime"
                    value={slot.time}
                    checked={selectedTime === slot.time}
                    onChange={() => setSelectedTime(slot.time)}
                    required
                    className="sr-only"
                  />
                  <span className="block text-[13px] font-semibold">
                    {slot.time} IST
                  </span>
                  <span className="mt-0.5 block text-[11px] opacity-70">
                    {formatLocal(slot.start, visitorTz.current)} your time
                  </span>
                </label>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-brand-line bg-white px-4 py-4 text-[13px] text-brand-slate">
              {loadState === "loading"
                ? "Loading times…"
                : "Choose a date to see the available times."}
            </div>
          )}
          {errorText("preferredTime")}
          <p className="mt-2 text-[11.5px] leading-relaxed text-brand-slate/70">
            Slots are 30 minutes long and shown in IST (UTC+5:30). If you are in
            another country, your local time is shown under each slot. A slot is
            only yours once we reply with a confirmation.
          </p>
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
      </div>

      <button
        type="submit"
        disabled={status === "submitting" || !selectedTime || loadState !== "ready"}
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
        No payment, no obligation. Requesting a slot does not confirm it — we
        reply with a confirmation, and if the time does not work we offer
        alternatives.
      </p>
    </form>
  );
}
