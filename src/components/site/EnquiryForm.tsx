"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight, Loader2 } from "lucide-react";
import { site } from "@/data/site";

const budgets = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Not sure yet",
];

const scopes = [
  "Website",
  "Custom Software",
  "ERP",
  "CRM",
  "Cloud / Infrastructure",
  "Support & Maintenance",
];

export function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [scope, setScope] = useState(scopes[0]);
  const [budget, setBudget] = useState(budgets[2]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please add your name, email and a short description.");
      return;
    }
    setBusy(true);
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || "—"}`,
      `Scope: ${scope}`,
      `Budget: ${budget}`,
      "",
      message,
    ].join("\n");
    const href = `mailto:${site.salesEmail}?subject=${encodeURIComponent(
      `Project enquiry — ${scope} — ${company || name}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setTimeout(() => {
      setBusy(false);
      toast.success("Your email client is opening with the project details.");
    }, 600);
  };

  const field =
    "w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-[14px] text-white placeholder:text-white/30 outline-none transition-colors focus:border-brand-cyan/60 focus:bg-white/[0.06]";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[22px] border border-white/10 bg-white/[0.03] p-6 sm:p-8"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-cyan">
        Project enquiry
      </p>
      <h3 className="mt-3 font-display text-[20px] font-bold text-white sm:text-[22px]">
        Tell us what you are planning
      </h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-white/50">
        Share a few details and we will respond with an honest view on scope,
        timeline and budget.
      </p>

      <div className={`mt-7 grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label
            htmlFor="enq-name"
            className="mb-2 block text-[12px] font-medium text-white/60"
          >
            Full name
          </label>
          <input
            id="enq-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Whitfield"
            className={field}
          />
        </div>
        <div>
          <label
            htmlFor="enq-email"
            className="mb-2 block text-[12px] font-medium text-white/60"
          >
            Work email
          </label>
          <input
            id="enq-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jane@company.com"
            className={field}
          />
        </div>
        <div>
          <label
            htmlFor="enq-company"
            className="mb-2 block text-[12px] font-medium text-white/60"
          >
            Company
          </label>
          <input
            id="enq-company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
            className={field}
          />
        </div>
        <div>
          <label
            htmlFor="enq-scope"
            className="mb-2 block text-[12px] font-medium text-white/60"
          >
            Primary scope
          </label>
          <select
            id="enq-scope"
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            className={`${field} appearance-none`}
          >
            {scopes.map((s) => (
              <option key={s} value={s} className="bg-navy text-white">
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className={compact ? "" : "sm:col-span-2"}>
          <label
            htmlFor="enq-budget"
            className="mb-2 block text-[12px] font-medium text-white/60"
          >
            Indicative budget
          </label>
          <select
            id="enq-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={`${field} appearance-none`}
          >
            {budgets.map((b) => (
              <option key={b} value={b} className="bg-navy text-white">
                {b}
              </option>
            ))}
          </select>
        </div>
        <div className={compact ? "" : "sm:col-span-2"}>
          <label
            htmlFor="enq-message"
            className="mb-2 block text-[12px] font-medium text-white/60"
          >
            Project detail
          </label>
          <textarea
            id="enq-message"
            rows={compact ? 4 : 5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="What are you trying to achieve, and by when?"
            className={`${field} resize-none`}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={busy}
        className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan px-7 py-4 text-[15px] font-semibold text-white shadow-[0_16px_40px_-18px_rgba(8,124,235,1)] transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70 sm:w-auto"
      >
        {busy ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>
            Send project enquiry
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </>
        )}
      </button>
      <p className="mt-4 text-[11.5px] leading-relaxed text-white/35">
        This form prepares your enquiry in your email client so it reaches our
        team directly. We reply within one business day.
      </p>
    </form>
  );
}
