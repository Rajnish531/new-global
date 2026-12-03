"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import {
  AdminCard,
  AdminEmptyState,
  AdminErrorState,
  AdminPageHeader,
  StatusPill,
  inputClass,
  textareaClass,
} from "@/components/admin/ui";
import { adminFetch } from "@/components/admin/api";

/**
 * A reusable list-and-edit screen.
 *
 * Each collection (services, industries, portfolio, blog, questions) uses
 * the same screen with its own fields, so the wording, spacing, loading and
 * error states stay identical across the dashboard.
 */

export type FieldSpec = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "select" | "checkbox";
  hint?: string;
  placeholder?: string;
  options?: { value: string; label: string }[];
  /** Shown only when editing an existing record. */
  editOnly?: boolean;
  /** Shown only when creating a record. */
  createOnly?: boolean;
  rows?: number;
  maxLength?: number;
  required?: boolean;
};

export type ResourceConfig = {
  title: string;
  description: string;
  /** Collection endpoint, e.g. /api/admin/services */
  endpoint: string;
  /** The key holding the rows in the response. */
  listKey: string;
  /** The key holding the saved row in the response. */
  itemKey: string;
  /** The column shown as the row title. */
  titleField: string;
  /** Extra columns shown under the title. */
  subtitleFields?: string[];
  fields: FieldSpec[];
  /** Status options used for the status pill. */
  statusField?: string;
  /** Permission errors are shown verbatim by the API. */
  emptyTitle?: string;
  emptyDescription?: string;
  /** Extra help shown above the form. */
  introNote?: string;
};

type Row = Record<string, unknown>;

function valueToInput(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "boolean") return value ? "true" : "false";
  if (Array.isArray(value)) return value.join(", ");
  return String(value);
}

export function ResourceScreen({
  config,
  idParam = "id",
}: {
  config: ResourceConfig;
  idParam?: string;
}) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Row>({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await adminFetch<Record<string, Row[]>>(
      config.endpoint,
    );
    if (!result.ok) {
      setError(result.message ?? "We could not load this list.");
      setLoading(false);
      return;
    }
    setRows(result.data?.[config.listKey] ?? []);
    setLoading(false);
  }, [config.endpoint, config.listKey]);

  useEffect(() => {
    void load();
  }, [load]);

  const visibleFields = useMemo(
    () =>
      config.fields.filter((field) => {
        if (field.createOnly && !creating) return false;
        if (field.editOnly && !editingId) return false;
        return true;
      }),
    [config.fields, creating, editingId],
  );

  function startCreate() {
    setCreating(true);
    setEditingId(null);
    setForm({});
    setFormError(null);
  }

  function startEdit(row: Row) {
    setCreating(false);
    setEditingId(Number(row.id));
    setForm({ ...row });
    setFormError(null);
  }

  function closeForm() {
    setCreating(false);
    setEditingId(null);
    setForm({});
    setFormError(null);
  }

  function setField(name: string, value: unknown) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setFormError(null);

    const payload: Row = {};
    for (const field of config.fields) {
      const raw = form[field.name];
      if (raw === undefined) continue;
      if (field.type === "number") {
        const parsed = Number(raw);
        payload[field.name] = Number.isFinite(parsed) ? parsed : 0;
      } else if (field.type === "checkbox") {
        payload[field.name] = raw === true || raw === "true";
      } else {
        payload[field.name] = raw;
      }
    }

    const result = editingId
      ? await adminFetch(`${config.endpoint}/${editingId}`, {
          method: "PATCH",
          json: payload,
        })
      : await adminFetch(config.endpoint, { method: "POST", json: payload });

    setSaving(false);

    if (!result.ok) {
      setFormError(result.message ?? "That change could not be saved.");
      return;
    }

    setNotice(editingId ? "Saved." : "Created.");
    closeForm();
    void load();
  }

  async function remove(row: Row) {
    const id = Number(row.id);
    const result = await adminFetch(`${config.endpoint}/${id}`, {
      method: "DELETE",
    });

    if (!result.ok) {
      setError(result.message ?? "That record could not be removed.");
      setConfirmId(null);
      return;
    }

    setNotice("Removed.");
    setConfirmId(null);
    void load();
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={config.title}
        description={config.description}
        actions={
          <button
            type="button"
            onClick={startCreate}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            Add new
          </button>
        }
      />

      {config.introNote ? (
        <p className="rounded-2xl border border-brand-line bg-white px-4 py-3 text-[13px] leading-relaxed text-brand-slate">
          {config.introNote}
        </p>
      ) : null}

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

      {creating || editingId ? (
        <AdminCard
          title={creating ? "Add a new record" : "Edit this record"}
          actions={
            <button
              type="button"
              onClick={closeForm}
              className="text-[12.5px] font-semibold text-brand-slate hover:text-ink"
            >
              Close
            </button>
          }
        >
          <form onSubmit={save} className="space-y-4 p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {visibleFields.map((field) => (
                <div
                  key={field.name}
                  className={
                    field.type === "textarea" ? "sm:col-span-2" : undefined
                  }
                >
                  <label
                    htmlFor={`field-${field.name}`}
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    {field.label}
                  </label>

                  {field.type === "textarea" ? (
                    <textarea
                      id={`field-${field.name}`}
                      value={valueToInput(form[field.name])}
                      onChange={(event) =>
                        setField(field.name, event.target.value)
                      }
                      rows={field.rows ?? 4}
                      maxLength={field.maxLength}
                      required={field.required}
                      placeholder={field.placeholder}
                      className={`${textareaClass} mt-1.5`}
                    />
                  ) : field.type === "select" ? (
                    <select
                      id={`field-${field.name}`}
                      value={valueToInput(form[field.name])}
                      onChange={(event) =>
                        setField(field.name, event.target.value)
                      }
                      className={`${inputClass} mt-1.5`}
                    >
                      {field.options?.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "checkbox" ? (
                    <label className="mt-2 flex items-start gap-2.5">
                      <input
                        id={`field-${field.name}`}
                        type="checkbox"
                        checked={form[field.name] === true}
                        onChange={(event) =>
                          setField(field.name, event.target.checked)
                        }
                        className="mt-0.5 h-4 w-4 rounded border-brand-line"
                      />
                      <span className="text-[12.5px] text-ink">
                        {field.hint}
                      </span>
                    </label>
                  ) : (
                    <input
                      id={`field-${field.name}`}
                      type={field.type === "number" ? "number" : "text"}
                      value={valueToInput(form[field.name])}
                      onChange={(event) =>
                        setField(field.name, event.target.value)
                      }
                      maxLength={field.maxLength}
                      required={field.required}
                      placeholder={field.placeholder}
                      className={`${inputClass} mt-1.5`}
                    />
                  )}

                  {field.hint && field.type !== "checkbox" ? (
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-brand-slate">
                      {field.hint}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>

            {formError ? (
              <p className="rounded-xl border border-brand-magenta/30 bg-brand-magenta/[0.04] px-4 py-3 text-[13px] text-ink">
                {formError}
              </p>
            ) : null}

            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                {saving ? "Saving…" : editingId ? "Save changes" : "Create"}
              </button>
              <button
                type="button"
                onClick={closeForm}
                className="inline-flex h-11 items-center rounded-full border border-brand-line bg-white px-5 text-[13.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
              >
                Cancel
              </button>
            </div>
          </form>
        </AdminCard>
      ) : null}

      <AdminCard>
        {loading ? (
          <div className="space-y-2 p-5">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className="h-14 animate-pulse rounded-xl bg-brand-cloud"
              />
            ))}
          </div>
        ) : rows.length === 0 ? (
          <AdminEmptyState
            title={config.emptyTitle ?? "Nothing here yet"}
            description={
              config.emptyDescription ??
              "Add your first record to fill this section of the website."
            }
            action={
              <button
                type="button"
                onClick={startCreate}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white"
              >
                <Plus className="h-4 w-4" />
                Add new
              </button>
            }
          />
        ) : (
          <ul className="divide-y divide-brand-line">
            {rows.map((row) => {
              const id = Number(row.id);
              const subtitle = (config.subtitleFields ?? [])
                .map((field) => row[field])
                .filter((value) => value !== null && value !== undefined && value !== "")
                .join(" · ");
              const status = config.statusField
                ? String(row[config.statusField] ?? "")
                : "";

              return (
                <li
                  key={id}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-ink">
                      {String(row[config.titleField] ?? "Untitled")}
                    </p>
                    {subtitle ? (
                      <p className="truncate text-[12.5px] text-brand-slate">
                        {subtitle}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {status ? (
                      <StatusPill
                        label={status.replace(/_/g, " ")}
                        tone={
                          status === "published"
                            ? "positive"
                            : status === "draft"
                              ? "neutral"
                              : "warning"
                        }
                      />
                    ) : null}
                    <button
                      type="button"
                      onClick={() => startEdit(row)}
                      className="inline-flex h-10 items-center rounded-full border border-brand-line px-4 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
                    >
                      Edit
                    </button>
                    {confirmId === id ? (
                      <>
                        <button
                          type="button"
                          onClick={() => void remove(row)}
                          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-brand-magenta px-4 text-[12.5px] font-semibold text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmId(null)}
                          className="inline-flex h-10 items-center rounded-full border border-brand-line bg-white px-4 text-[12.5px] font-semibold text-ink"
                        >
                          Keep
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmId(id)}
                        aria-label={`Remove ${String(row[config.titleField] ?? "this record")}`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-line text-brand-magenta transition-colors hover:border-brand-magenta/40"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </AdminCard>
    </div>
  );
}
