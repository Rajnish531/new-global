"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, HardDriveDownload, RotateCcw, ShieldCheck, Trash2 } from "lucide-react";
import {
  AdminCard,
  AdminEmptyState,
  AdminErrorState,
  AdminPageHeader,
  StatusPill,
  inputClass,
} from "@/components/admin/ui";
import { adminFetch, formatDateTime } from "@/components/admin/api";

type BackupRow = {
  id: number;
  fileName: string;
  sizeBytes: number;
  kind: string;
  status: string;
  tables: string[];
  note: string | null;
  error: string | null;
  createdAt: string;
  completedAt: string | null;
};

function formatSize(bytes: number) {
  if (!bytes) return "0 KB";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function BackupsScreen() {
  const [backups, setBackups] = useState<BackupRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [creating, setCreating] = useState(false);
  const [restoringId, setRestoringId] = useState<number | null>(null);
  const [confirmText, setConfirmText] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    const result = await adminFetch<{ backups: BackupRow[] }>("/api/admin/backups");

    if (!result.ok) {
      setError(result.message ?? "We could not load the backups.");
      setLoading(false);
      return;
    }

    setBackups(result.data?.backups ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function createBackup() {
    setCreating(true);
    setError(null);

    const result = await adminFetch("/api/admin/backups", {
      method: "POST",
      json: { note: note.trim() || undefined },
    });

    setCreating(false);

    if (!result.ok) {
      setError(result.message ?? "The backup could not be created.");
      return;
    }

    setNote("");
    setNotice("Backup created. It is stored safely outside the public website.");
    void load();
  }

  async function deleteBackup(id: number) {
    setError(null);

    const result = await adminFetch(`/api/admin/backups?id=${id}`, {
      method: "DELETE",
    });

    if (!result.ok) {
      setError(result.message ?? "That backup could not be deleted.");
      return;
    }

    setNotice("Backup deleted.");
    void load();
  }

  async function restoreBackup(id: number) {
    if (confirmText.trim().toUpperCase() !== "RESTORE") {
      setError("Type RESTORE to confirm. This replaces the current site content.");
      return;
    }

    setBusy(true);
    setError(null);

    const result = await adminFetch(`/api/admin/backups/${id}/restore`, {
      method: "POST",
      json: { confirmation: "RESTORE" },
    });

    setBusy(false);

    if (!result.ok) {
      setError(result.message ?? "The restore could not be completed.");
      return;
    }

    setConfirmText("");
    setRestoringId(null);
    setNotice("Restore complete. The site now shows the contents of that backup.");
    void load();
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Backups"
        description="A backup is a copy of your pages, services, blog, media and settings. It is stored outside the public website, so nobody can reach it through a browser."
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

      <AdminCard
        title="Take a backup now"
        description="Use a short note so you can remember why you made it."
      >
        <div className="space-y-4 p-5">
          <div className="space-y-1.5">
            <label
              htmlFor="backup-note"
              className="block text-[12.5px] font-semibold text-ink"
            >
              Note (optional)
            </label>
            <input
              id="backup-note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Before the January price update"
              className={inputClass}
            />
          </div>
          <button
            type="button"
            onClick={() => void createBackup()}
            disabled={creating}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <ShieldCheck className="h-4 w-4" />
            {creating ? "Creating…" : "Create backup"}
          </button>
        </div>
      </AdminCard>

      <AdminCard title="Backup history" description="Newest first.">
        {loading ? (
          <div className="space-y-2 p-5">
            {[0, 1, 2].map((index) => (
              <div key={index} className="h-14 animate-pulse rounded-xl bg-brand-cloud" />
            ))}
          </div>
        ) : backups.length === 0 ? (
          <AdminEmptyState
            title="No backups yet"
            description="Create one above before making large changes, so you always have a way back."
          />
        ) : (
          <ul className="divide-y divide-brand-line">
            {backups.map((backup) => (
              <li key={backup.id} className="space-y-3 px-5 py-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-ink">
                      {backup.fileName}
                    </p>
                    <p className="mt-1 text-[12px] text-brand-slate">
                      {formatDateTime(backup.createdAt)} ·{" "}
                      {formatSize(backup.sizeBytes)} ·{" "}
                      {backup.tables?.length ?? 0} sections
                    </p>
                    {backup.note ? (
                      <p className="mt-1 text-[12.5px] text-ink">{backup.note}</p>
                    ) : null}
                    {backup.error ? (
                      <p className="mt-1 text-[12.5px] text-brand-magenta">
                        {backup.error}
                      </p>
                    ) : null}
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <StatusPill
                      label={
                        backup.status === "completed"
                          ? "Ready"
                          : backup.status === "running"
                            ? "In progress"
                            : backup.status
                      }
                      tone={
                        backup.status === "completed"
                          ? "positive"
                          : backup.status === "running"
                            ? "info"
                            : "danger"
                      }
                    />
                    <a
                      href={`/api/admin/backups/${backup.id}/download`}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-brand-line bg-white px-4 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
                    >
                      <Download className="h-4 w-4" />
                      Download
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        setRestoringId(
                          restoringId === backup.id ? null : backup.id,
                        )
                      }
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-brand-line bg-white px-4 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Restore
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteBackup(backup.id)}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-brand-magenta/40 bg-white px-4 text-[12.5px] font-semibold text-brand-magenta transition-colors hover:bg-brand-magenta/[0.06]"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </div>
                </div>

                {restoringId === backup.id ? (
                  <div className="space-y-3 rounded-xl border border-brand-magenta/30 bg-brand-magenta/[0.04] p-4">
                    <p className="text-[13px] leading-relaxed text-ink">
                      Restoring replaces the current pages, services, blog,
                      enquiries and settings with the contents of this backup.
                      It runs as a single transaction, so a failure leaves the
                      site exactly as it is now.
                    </p>
                    <div className="space-y-1.5">
                      <label
                        htmlFor={`restore-confirm-${backup.id}`}
                        className="block text-[12.5px] font-semibold text-ink"
                      >
                        Type RESTORE to confirm
                      </label>
                      <input
                        id={`restore-confirm-${backup.id}`}
                        value={confirmText}
                        onChange={(event) => setConfirmText(event.target.value)}
                        placeholder="RESTORE"
                        className={inputClass}
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void restoreBackup(backup.id)}
                        disabled={busy}
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-magenta px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                      >
                        <HardDriveDownload className="h-4 w-4" />
                        {busy ? "Restoring…" : "Restore this backup"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setRestoringId(null);
                          setConfirmText("");
                        }}
                        className="inline-flex h-11 items-center rounded-full border border-brand-line bg-white px-5 text-[13.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </AdminCard>

      <AdminCard
        title="What a backup covers"
        description="Knowing what is included helps you decide when to take one."
      >
        <div className="space-y-3 p-5 text-[13.5px] leading-relaxed text-brand-slate">
          <p>
            A backup copies your site content and settings: pages and their
            sections, services, industries, portfolio, blog articles, FAQs,
            testimonials, media records, SEO metadata, redirects, enquiries,
            notes and consultation bookings.
          </p>
          <p>
            Your admin accounts, roles and permissions are not included, so a
            restore can never lock you out of the dashboard.
          </p>
        </div>
      </AdminCard>
    </div>
  );
}
