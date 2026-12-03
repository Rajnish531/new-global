"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, Mail, Search } from "lucide-react";
import {
  AdminCard,
  AdminEmptyState,
  AdminErrorState,
  AdminPageHeader,
  StatusPill,
  inputClass,
  textareaClass,
} from "@/components/admin/ui";
import { adminFetch, formatDateTime } from "@/components/admin/api";
import { LEAD_STATUSES, LEAD_STATUS_LABELS } from "@/lib/admin/lead-status";

type Lead = {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  company: string | null;
  country: string | null;
  service: string;
  budget: string | null;
  timeline: string | null;
  description: string;
  preferredContact: string | null;
  status: string;
  assignedTo: number | null;
  followUpAt: string | null;
  emailDelivered: boolean;
  createdAt: string;
};

type Note = {
  id: number;
  note: string;
  createdByEmail: string | null;
  createdAt: string;
};

export function LeadsScreen() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [noteDraft, setNoteDraft] = useState("");
  const [replyDraft, setReplyDraft] = useState({ subject: "", message: "" });
  const [busy, setBusy] = useState(false);
  const [replyError, setReplyError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    const query = new URLSearchParams();
    if (status !== "all") query.set("status", status);
    if (search.trim()) query.set("search", search.trim());

    const result = await adminFetch<{
      leads: Lead[];
      counts: Record<string, number>;
    }>(`/api/admin/leads?${query.toString()}`);

    if (!result.ok) {
      setError(result.message ?? "We could not load the enquiries.");
      setLoading(false);
      return;
    }

    setLeads(result.data?.leads ?? []);
    setCounts(result.data?.counts ?? {});
    setLoading(false);
  }, [status, search]);

  useEffect(() => {
    void load();
  }, [load]);

  const selected = useMemo(
    () => leads.find((lead) => lead.id === selectedId) ?? null,
    [leads, selectedId],
  );

  useEffect(() => {
    if (!selectedId) {
      setNotes([]);
      return;
    }
    void (async () => {
      const result = await adminFetch<{ notes: Note[] }>(
        `/api/admin/leads/${selectedId}`,
      );
      if (result.ok) setNotes(result.data?.notes ?? []);
    })();
  }, [selectedId]);

  async function patchLead(payload: Record<string, unknown>) {
    if (!selectedId) return;
    setBusy(true);
    const result = await adminFetch(`/api/admin/leads/${selectedId}`, {
      method: "PATCH",
      json: payload,
    });
    setBusy(false);

    if (!result.ok) {
      setError(result.message ?? "That change could not be saved.");
      return;
    }

    setNotice("Saved.");
    void load();
  }

  async function addNote() {
    if (!selectedId || !noteDraft.trim()) return;
    setBusy(true);
    const result = await adminFetch(`/api/admin/leads/${selectedId}`, {
      method: "POST",
      json: { note: noteDraft },
    });
    setBusy(false);

    if (!result.ok) {
      setError(result.message ?? "The note could not be saved.");
      return;
    }

    setNoteDraft("");
    const refreshed = await adminFetch<{ notes: Note[] }>(
      `/api/admin/leads/${selectedId}`,
    );
    if (refreshed.ok) setNotes(refreshed.data?.notes ?? []);
  }

  async function sendReply() {
    if (!selectedId) return;
    setBusy(true);
    setReplyError(null);

    const result = await adminFetch(`/api/admin/leads/${selectedId}/reply`, {
      method: "POST",
      json: replyDraft,
    });

    setBusy(false);

    if (!result.ok) {
      setReplyError(result.message ?? "The reply could not be sent.");
      return;
    }

    setNotice("Your reply was sent.");
    setReplyDraft({ subject: "", message: "" });
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Leads"
        description="Every enquiry sent through the website, with a clear view of where each one stands."
        actions={
          <a
            href="/api/admin/leads/export"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-brand-line bg-white px-4 text-[13px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </a>
        }
      />

      {error ? (
        <AdminErrorState message={error} onRetry={() => void load()} />
      ) : null}
      {notice ? (
        <div className="flex items-start justify-between gap-4 rounded-2xl border border-brand-teal/30 bg-brand-teal/[0.06] px-4 py-3">
          <p className="text-[13px] text-ink">{notice}</p>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-[12px] font-semibold text-brand-slate hover:text-ink"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setStatus("all")}
          className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[12.5px] font-semibold transition-colors ${
            status === "all"
              ? "border-brand-blue bg-brand-blue text-white"
              : "border-brand-line bg-white text-ink hover:border-brand-blue/40"
          }`}
        >
          All
        </button>
        {LEAD_STATUSES.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setStatus(value)}
            className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[12.5px] font-semibold transition-colors ${
              status === value
                ? "border-brand-blue bg-brand-blue text-white"
                : "border-brand-line bg-white text-ink hover:border-brand-blue/40"
            }`}
          >
            {LEAD_STATUS_LABELS[value]}
            {counts[value] ? (
              <span className="text-[11px] opacity-70">{counts[value]}</span>
            ) : null}
          </button>
        ))}
      </div>

      <AdminCard>
        <div className="border-b border-brand-line p-4">
          <div className="relative max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-slate"
              aria-hidden
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, email or company…"
              aria-label="Search enquiries"
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        {loading ? (
          <div className="space-y-2 p-5">
            {[0, 1, 2].map((index) => (
              <div key={index} className="h-14 animate-pulse rounded-xl bg-brand-cloud" />
            ))}
          </div>
        ) : leads.length === 0 ? (
          <AdminEmptyState
            title="No enquiries here"
            description="When someone uses the contact form, the enquiry appears here straight away."
          />
        ) : (
          <ul className="divide-y divide-brand-line">
            {leads.map((lead) => (
              <li key={lead.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(lead.id)}
                  className={`flex w-full flex-col gap-2 px-5 py-4 text-left transition-colors hover:bg-brand-cloud sm:flex-row sm:items-center sm:justify-between ${
                    selectedId === lead.id ? "bg-brand-cloud" : ""
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-ink">
                      {lead.fullName}
                      {lead.company ? (
                        <span className="font-normal text-brand-slate">
                          {" "}
                          · {lead.company}
                        </span>
                      ) : null}
                    </p>
                    <p className="truncate text-[12.5px] text-brand-slate">
                      {lead.service} · {lead.email} ·{" "}
                      {formatDateTime(lead.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {lead.followUpAt ? (
                      <StatusPill label="Follow-up due" tone="warning" />
                    ) : null}
                    {!lead.emailDelivered ? (
                      <StatusPill label="Email not sent" tone="warning" />
                    ) : null}
                    <StatusPill
                      label={LEAD_STATUS_LABELS[
                        (lead.status as keyof typeof LEAD_STATUS_LABELS) ?? "new"
                      ] ?? lead.status}
                      tone={
                        lead.status === "won"
                          ? "positive"
                          : lead.status === "lost"
                            ? "danger"
                            : lead.status === "new"
                              ? "info"
                              : "neutral"
                      }
                    />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </AdminCard>

      {selected ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <AdminCard title={`Enquiry from ${selected.fullName}`}>
            <div className="space-y-4 p-5">
              <dl className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Email", selected.email],
                  ["Phone", selected.phone ?? "Not given"],
                  ["Company", selected.company ?? "Not given"],
                  ["Country", selected.country ?? "Not given"],
                  ["Service", selected.service],
                  ["Budget", selected.budget ?? "Not given"],
                  ["Timeline", selected.timeline ?? "Not given"],
                  ["Preferred contact", selected.preferredContact ?? "Not given"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-brand-slate">
                      {label}
                    </dt>
                    <dd className="mt-1 text-[13.5px] text-ink">{value}</dd>
                  </div>
                ))}
              </dl>

              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-brand-slate">
                  Their message
                </p>
                <p className="mt-1.5 whitespace-pre-wrap text-[13.5px] leading-relaxed text-ink">
                  {selected.description}
                </p>
              </div>

              <div className="space-y-1.5 border-t border-brand-line pt-4">
                <label
                  htmlFor="lead-status"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Stage
                </label>
                <select
                  id="lead-status"
                  value={selected.status}
                  onChange={(event) =>
                    void patchLead({ status: event.target.value })
                  }
                  disabled={busy}
                  className={inputClass}
                >
                  {LEAD_STATUSES.map((value) => (
                    <option key={value} value={value}>
                      {LEAD_STATUS_LABELS[value]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="lead-follow-up"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Follow up on
                </label>
                <input
                  id="lead-follow-up"
                  type="date"
                  value={selected.followUpAt?.slice(0, 10) ?? ""}
                  onChange={(event) =>
                    void patchLead({
                      followUpAt: event.target.value
                        ? new Date(event.target.value).toISOString()
                        : null,
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </AdminCard>

          <div className="space-y-5">
            <AdminCard title="Internal notes">
              <div className="space-y-3 p-5">
                {notes.length === 0 ? (
                  <p className="text-[12.5px] text-brand-slate">
                    No notes yet. Notes are only visible to your team.
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {notes.map((note) => (
                      <li
                        key={note.id}
                        className="rounded-xl border border-brand-line px-4 py-3"
                      >
                        <p className="text-[13px] leading-relaxed text-ink">
                          {note.note}
                        </p>
                        <p className="mt-1.5 text-[11.5px] text-brand-slate">
                          {note.createdByEmail ?? "Unknown"} ·{" "}
                          {formatDateTime(note.createdAt)}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}

                <textarea
                  value={noteDraft}
                  onChange={(event) => setNoteDraft(event.target.value)}
                  rows={3}
                  placeholder="Add a note about this enquiry…"
                  className={textareaClass}
                />
                <button
                  type="button"
                  onClick={() => void addNote()}
                  disabled={busy || !noteDraft.trim()}
                  className="inline-flex h-11 items-center rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  Save note
                </button>
              </div>
            </AdminCard>

            <AdminCard
              title="Reply by email"
              description="Sent from the website's mail provider. Nothing is stored in the browser."
            >
              <div className="space-y-3 p-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="reply-subject"
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Subject
                  </label>
                  <input
                    id="reply-subject"
                    value={replyDraft.subject}
                    onChange={(event) =>
                      setReplyDraft((current) => ({
                        ...current,
                        subject: event.target.value,
                      }))
                    }
                    placeholder="Re: your enquiry"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="reply-message"
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Message
                  </label>
                  <textarea
                    id="reply-message"
                    value={replyDraft.message}
                    onChange={(event) =>
                      setReplyDraft((current) => ({
                        ...current,
                        message: event.target.value,
                      }))
                    }
                    rows={6}
                    className={textareaClass}
                  />
                </div>

                {replyError ? (
                  <p className="rounded-xl border border-brand-magenta/30 bg-brand-magenta/[0.04] px-4 py-3 text-[13px] text-ink">
                    {replyError}
                  </p>
                ) : null}

                <button
                  type="button"
                  onClick={() => void sendReply()}
                  disabled={busy || !replyDraft.subject.trim() || !replyDraft.message.trim()}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  <Mail className="h-4 w-4" />
                  {busy ? "Sending…" : "Send reply"}
                </button>
              </div>
            </AdminCard>
          </div>
        </div>
      ) : null}
    </div>
  );
}
