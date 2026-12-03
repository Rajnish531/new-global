"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Save } from "lucide-react";
import {
  AdminCard,
  AdminErrorState,
  AdminPageHeader,
  inputClass,
  textareaClass,
} from "@/components/admin/ui";
import { adminFetch } from "@/components/admin/api";

type SettingRow = {
  key: string;
  value: unknown;
  label: string;
  type: string;
  protected: boolean;
};

const GROUP_LABELS: Record<string, string> = {
  general: "Company and contact details",
  social: "Social links",
  bookings: "Consultation availability",
};

export function SettingsScreen() {
  const [groups, setGroups] = useState<Record<string, SettingRow[]>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [openGroup, setOpenGroup] = useState<string>("general");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    const result = await adminFetch<{ groups: Record<string, SettingRow[]> }>(
      "/api/admin/settings",
    );

    if (!result.ok) {
      setError(result.message ?? "We could not load the settings.");
      setLoading(false);
      return;
    }

    const nextGroups = result.data?.groups ?? {};
    setGroups(nextGroups);

    const nextDrafts: Record<string, string> = {};
    for (const [groupName, rows] of Object.entries(nextGroups)) {
      for (const row of rows) {
        nextDrafts[row.key] = Array.isArray(row.value)
          ? row.value.join(", ")
          : String(row.value ?? "");
      }
    }
    setDrafts(nextDrafts);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const groupNames = useMemo(() => Object.keys(groups), [groups]);

  async function saveGroup(groupName: string) {
    setSaving(true);
    setError(null);

    const values: Record<string, string> = {};
    for (const row of groups[groupName] ?? []) {
      values[row.key] = drafts[row.key] ?? "";
    }

    const result = await adminFetch("/api/admin/settings", {
      method: "PUT",
      json: { values, group: groupName },
    });

    setSaving(false);

    if (!result.ok) {
      setError(result.message ?? "Those settings could not be saved.");
      return;
    }

    setNotice("Saved. The change is live on the website.");
    void load();
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Site settings"
        description="The details used across the whole website: contact details, addresses, opening hours and social links."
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

      {loading ? (
        <div className="h-64 animate-pulse rounded-2xl bg-white" />
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            {groupNames.map((groupName) => (
              <button
                key={groupName}
                type="button"
                onClick={() => setOpenGroup(groupName)}
                className={`inline-flex h-11 items-center rounded-full border px-5 text-[13.5px] font-semibold transition-colors ${
                  openGroup === groupName
                    ? "border-brand-blue bg-brand-blue text-white"
                    : "border-brand-line bg-white text-ink hover:border-brand-blue/40"
                }`}
              >
                {GROUP_LABELS[groupName] ?? groupName}
              </button>
            ))}
          </div>

          <AdminCard
            title={GROUP_LABELS[openGroup] ?? openGroup}
            description="Changes take effect on the website straight after saving."
          >
            <div className="space-y-4 p-5">
              {(groups[openGroup] ?? []).map((row) => (
                <div key={row.key} className="space-y-1.5">
                  <label
                    htmlFor={`setting-${row.key}`}
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    {row.label}
                    {row.protected ? (
                      <span className="ml-2 text-[11px] font-normal text-brand-slate">
                        Super Admin only
                      </span>
                    ) : null}
                  </label>
                  {row.type === "textarea" ? (
                    <textarea
                      id={`setting-${row.key}`}
                      value={drafts[row.key] ?? ""}
                      onChange={(event) =>
                        setDrafts((current) => ({
                          ...current,
                          [row.key]: event.target.value,
                        }))
                      }
                      rows={3}
                      className={textareaClass}
                    />
                  ) : (
                    <input
                      id={`setting-${row.key}`}
                      value={drafts[row.key] ?? ""}
                      onChange={(event) =>
                        setDrafts((current) => ({
                          ...current,
                          [row.key]: event.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  )}
                </div>
              ))}

              <button
                type="button"
                onClick={() => void saveGroup(openGroup)}
                disabled={saving}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                {saving ? "Saving…" : "Save these settings"}
              </button>
            </div>
          </AdminCard>
        </>
      )}
    </div>
  );
}
