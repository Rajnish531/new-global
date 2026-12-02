"use client";

import { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Paperclip,
  X,
} from "lucide-react";
import { site } from "@/data/site";
import {
  BUDGET_OPTIONS,
  CONTACT_METHOD_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/lib/enquiry-schema";

type Status = "idle" | "submitting" | "success" | "error";

const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;
const ALLOWED_ATTACHMENTS = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "text/csv",
  "application/zip",
];

export function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");
  const [reference, setReference] = useState<string>("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>("");

  const startedAt = useRef<number>(Date.now());
  const formRef = useRef<HTMLFormElement>(null);

  const whatsappHref = useMemo(
    () =>
      `https://wa.me/${site.whatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
        `Hello ${site.name}, I would like to discuss a project.`,
      )}`,
    [],
  );

  const field =
    "w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-[14px] text-white placeholder:text-white/30 outline-none transition-colors focus:border-brand-cyan/60 focus:bg-white/[0.06]";

  const errorText = (key: string) =>
    errors[key] ? (
      <p id={`enq-${key}-error`} className="mt-1.5 text-[12px] text-brand-magenta">
        {errors[key]}
      </p>
    ) : null;

  const handleFile = (selected: File | null) => {
    setFileError("");
    if (!selected) {
      setFile(null);
      return;
    }
    if (selected.size > MAX_ATTACHMENT_BYTES) {
      setFileError("That file is larger than 5 MB. Please send a smaller version.");
      setFile(null);
      return;
    }
    if (!ALLOWED_ATTACHMENTS.includes(selected.type)) {
      setFileError(
        "Please attach a PDF, document, image, CSV or ZIP file.",
      );
      setFile(null);
      return;
    }
    setFile(selected);
  };

  const readFileAsBase64 = (target: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result ?? "");
        resolve(result.split(",")[1] ?? "");
      };
      reader.onerror = () => reject(new Error("Could not read the file."));
      reader.readAsDataURL(target);
    });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    setErrors({});

    const form = new FormData(event.currentTarget);
    const payload: Record<string, unknown> = {
      fullName: String(form.get("fullName") ?? ""),
      email: String(form.get("email") ?? ""),
      company: String(form.get("company") ?? ""),
      country: String(form.get("country") ?? ""),
      phone: String(form.get("phone") ?? ""),
      service: String(form.get("service") ?? ""),
      budget: String(form.get("budget") ?? ""),
      timeline: String(form.get("timeline") ?? ""),
      description: String(form.get("description") ?? ""),
      preferredContact: String(form.get("preferredContact") ?? "Email"),
      website: String(form.get("website") ?? ""),
      startedAt: startedAt.current,
    };

    try {
      if (file) {
        const base64 = await readFileAsBase64(file);
        payload.attachment = {
          fileName: file.name,
          contentType: file.type || "application/octet-stream",
          sizeBytes: file.size,
          data: base64,
        };
      }

      const response = await fetch("/api/enquiries", {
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
            "We could not send that just now. Please try again, or email info@globalinfosofts.com.",
        );
        return;
      }

      setStatus("success");
      setReference(result.reference ?? "");
      setMessage(
        result.message ??
          "Thank you — your enquiry has been saved. We reply within one business day.",
      );
      formRef.current?.reset();
      setFile(null);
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
        className="rounded-[22px] border border-white/10 bg-white/[0.03] p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-lime/12 text-brand-lime">
          <CheckCircle2 className="h-5 w-5" />
        </span>
        <h3 className="mt-5 font-display text-[21px] font-bold text-white">
          Your enquiry is with us
        </h3>
        <p className="mt-3 text-[14px] leading-relaxed text-white/60">
          {message}
        </p>
        {reference ? (
          <p className="mt-4 inline-flex rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[12.5px] text-white/70">
            Reference <span className="ml-1.5 font-semibold text-white">{reference}</span>
          </p>
        ) : null}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/18 px-6 py-3 text-[14px] font-semibold text-white/85 transition-colors hover:border-white/45 hover:bg-white/[0.06]"
          >
            <MessageCircle className="h-4 w-4" />
            Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setMessage("");
            }}
            className="inline-flex items-center justify-center rounded-full px-6 py-3 text-[14px] font-semibold text-white/60 transition-colors hover:text-white"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[22px] border border-white/10 bg-white/[0.03] p-6 sm:p-8"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-cyan">
        Project enquiry
      </p>
      <h3 className="mt-3 font-display text-[20px] font-bold text-white sm:text-[22px]">
        Tell us what you are planning
      </h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-white/50">
        A few details are enough for us to reply with an honest view on scope,
        timeline and budget.
      </p>

      {status === "error" ? (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-brand-magenta/35 bg-brand-magenta/10 px-4 py-3 text-[13px] leading-relaxed text-white/85"
        >
          {message}
        </div>
      ) : null}

      {/* Honeypot — hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="enq-website">Website</label>
        <input id="enq-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={`mt-7 grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor="enq-name" className="mb-2 block text-[12px] font-medium text-white/60">
            Full name
          </label>
          <input
            id="enq-name"
            name="fullName"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "enq-fullName-error" : undefined}
            className={field}
          />
          {errorText("fullName")}
        </div>

        <div>
          <label htmlFor="enq-email" className="mb-2 block text-[12px] font-medium text-white/60">
            Business email
          </label>
          <input
            id="enq-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enq-email-error" : undefined}
            className={field}
          />
          {errorText("email")}
        </div>

        <div>
          <label htmlFor="enq-company" className="mb-2 block text-[12px] font-medium text-white/60">
            Company name
          </label>
          <input
            id="enq-company"
            name="company"
            autoComplete="organization"
            className={field}
          />
        </div>

        <div>
          <label htmlFor="enq-country" className="mb-2 block text-[12px] font-medium text-white/60">
            Country
          </label>
          <input
            id="enq-country"
            name="country"
            autoComplete="country-name"
            className={field}
          />
        </div>

        <div>
          <label htmlFor="enq-phone" className="mb-2 block text-[12px] font-medium text-white/60">
            Phone or WhatsApp <span className="text-white/35">(optional)</span>
          </label>
          <input
            id="enq-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "enq-phone-error" : undefined}
            className={field}
          />
          {errorText("phone")}
        </div>

        <div>
          <label htmlFor="enq-service" className="mb-2 block text-[12px] font-medium text-white/60">
            Service required
          </label>
          <select
            id="enq-service"
            name="service"
            required
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "enq-service-error" : undefined}
            className={`${field} appearance-none`}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-navy text-white">
                {option}
              </option>
            ))}
          </select>
          {errorText("service")}
        </div>

        <div>
          <label htmlFor="enq-budget" className="mb-2 block text-[12px] font-medium text-white/60">
            Budget range
          </label>
          <select
            id="enq-budget"
            name="budget"
            className={`${field} appearance-none`}
          >
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-navy text-white">
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enq-timeline" className="mb-2 block text-[12px] font-medium text-white/60">
            When do you need this?
          </label>
          <select
            id="enq-timeline"
            name="timeline"
            className={`${field} appearance-none`}
          >
            {TIMELINE_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-navy text-white">
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className={compact ? "" : "sm:col-span-2"}>
          <label htmlFor="enq-message" className="mb-2 block text-[12px] font-medium text-white/60">
            Project description
          </label>
          <textarea
            id="enq-message"
            name="description"
            rows={compact ? 4 : 5}
            required
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? "enq-description-error" : undefined}
            placeholder="What are you trying to achieve, what happens today that does not work, and by when do you need it live?"
            className={`${field} resize-none`}
          />
          {errorText("description")}
        </div>

        <div className={compact ? "" : "sm:col-span-2"}>
          <span className="mb-2 block text-[12px] font-medium text-white/60">
            How should we reply?
          </span>
          <div className="flex flex-wrap gap-2">
            {CONTACT_METHOD_OPTIONS.map((option) => (
              <label
                key={option}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2.5 text-[13px] text-white/75 transition-colors hover:border-white/30 has-[:checked]:border-brand-cyan/60 has-[:checked]:bg-brand-cyan/10 has-[:checked]:text-white"
              >
                <input
                  type="radio"
                  name="preferredContact"
                  value={option}
                  defaultChecked={option === "Email"}
                  className="h-3.5 w-3.5 accent-brand-cyan"
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        <div className={compact ? "" : "sm:col-span-2"}>
          <label htmlFor="enq-file" className="mb-2 block text-[12px] font-medium text-white/60">
            Attach a brief <span className="text-white/35">(optional, up to 5 MB)</span>
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="enq-file"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/18 px-5 py-2.5 text-[13px] font-semibold text-white/80 transition-colors hover:border-white/45 hover:bg-white/[0.06]"
            >
              <Paperclip className="h-3.5 w-3.5" />
              Choose a file
            </label>
            <input
              id="enq-file"
              type="file"
              className="sr-only"
              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp,.txt,.csv,.zip"
              onChange={(event) => handleFile(event.target.files?.[0] ?? null)}
            />
            {file ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-[12.5px] text-white/70">
                {file.name}
                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  onClick={() => handleFile(null)}
                  className="text-white/50 transition-colors hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ) : null}
          </div>
          {fileError ? (
            <p className="mt-2 text-[12px] text-brand-magenta">{fileError}</p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan px-7 py-4 text-[15px] font-semibold text-white shadow-[0_16px_40px_-18px_rgba(8,124,235,1)] transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending your enquiry…
          </>
        ) : (
          <>
            Send project enquiry
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </>
        )}
      </button>

      <p className="mt-4 text-[11.5px] leading-relaxed text-white/35">
        Your enquiry is written to our project database so it cannot be lost,
        and emailed to our Jamshedpur team when our mail service is reachable.
        Either way we read every enquiry and reply within one business day.
        Prefer to talk now?{" "}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-cyan underline underline-offset-4 hover:text-white"
        >
          Message us on WhatsApp
        </a>
        .
      </p>
    </form>
  );
}
