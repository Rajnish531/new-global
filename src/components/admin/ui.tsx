import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Small building blocks shared by every dashboard screen, so the layout,
 * spacing and wording stay consistent.
 */

export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <h1 className="font-display text-[26px] font-extrabold leading-tight text-ink sm:text-[30px]">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-brand-slate">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
      ) : null}
    </div>
  );
}

export function AdminCard({
  children,
  className,
  title,
  description,
  actions,
}: {
  children: ReactNode;
  className?: string;
  title?: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-brand-line bg-white",
        className,
      )}
    >
      {title || actions ? (
        <div className="flex flex-col gap-3 border-b border-brand-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            {title ? (
              <h2 className="font-display text-[15.5px] font-bold text-ink">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-1 text-[12.5px] leading-relaxed text-brand-slate">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? (
            <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
          ) : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

/** The "there is nothing here yet" state. Always names the next step. */
export function AdminEmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="px-6 py-12 text-center">
      <p className="font-display text-[15.5px] font-bold text-ink">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-brand-slate">
        {description}
      </p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}

/** An error state that says what to do next. */
export function AdminErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-brand-magenta/30 bg-brand-magenta/[0.04] px-5 py-4"
    >
      <p className="text-[13.5px] leading-relaxed text-ink">{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 rounded-full border border-brand-line bg-white px-4 py-1.5 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
        >
          Try again
        </button>
      ) : null}
    </div>
  );
}

/** The tones a status pill can use. */
export type StatusTone =
  | "neutral"
  | "positive"
  | "warning"
  | "danger"
  | "info";

/** A small, consistent status pill. The label always carries the meaning. */
export function StatusPill({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: StatusTone;
}) {
  const tones: Record<string, string> = {
    neutral: "bg-brand-cloud text-brand-slate",
    positive: "bg-brand-teal/10 text-brand-teal",
    warning: "bg-amber-100 text-amber-800",
    danger: "bg-brand-magenta/10 text-brand-magenta",
    info: "bg-brand-blue/10 text-brand-blue",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold",
        tones[tone],
      )}
    >
      {label}
    </span>
  );
}

export function AdminField({
  label,
  hint,
  htmlFor,
  children,
  className,
}: {
  label: string;
  hint?: string;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label
        htmlFor={htmlFor}
        className="block text-[12.5px] font-semibold text-ink"
      >
        {label}
      </label>
      {children}
      {hint ? (
        <p className="text-[11.5px] leading-relaxed text-brand-slate">{hint}</p>
      ) : null}
    </div>
  );
}

export const inputClass =
  "h-11 w-full rounded-xl border border-brand-line bg-white px-3.5 text-[14px] text-ink outline-none transition-colors placeholder:text-brand-slate/50 focus:border-brand-blue/60 focus:ring-2 focus:ring-brand-blue/15 disabled:opacity-60";

export const textareaClass =
  "w-full rounded-xl border border-brand-line bg-white px-3.5 py-3 text-[14px] leading-relaxed text-ink outline-none transition-colors placeholder:text-brand-slate/50 focus:border-brand-blue/60 focus:ring-2 focus:ring-brand-blue/15 disabled:opacity-60";
