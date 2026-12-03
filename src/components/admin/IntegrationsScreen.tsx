"use client";

import { useCallback, useEffect, useState } from "react";
import { Plug } from "lucide-react";
import {
  AdminCard,
  AdminErrorState,
  AdminPageHeader,
  StatusPill,
  inputClass,
} from "@/components/admin/ui";
import { adminFetch, formatDateTime } from "@/components/admin/api";

type Integration = {
  key: string;
  name: string;
  provider: string;
  description: string;
  isEnabled: boolean;
  config: Record<string, unknown>;
  secretEnvName: string | null;
  secretPresent: boolean | null;
  status: "connected" | "not_connected" | "disabled";
  lastCheckedAt: string | null;
  lastError: string | null;
};

const CONFIG_LABELS: Record<string, string> = {
  measurementId: "Measurement ID",
  siteUrl: "Site address",
  clientId: "Client ID",
  containerId: "Container ID",
  fromEmail: "From email address",
  number: "WhatsApp number",
  calendarId: "Calendar ID",
};

export function IntegrationsScreen() {
  const [items, setItems] = useState<Integration[]>([]);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [savingKey, setSavingKey] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    const result = await adminFetch<{ integrations: Integration[] }>(
      "/api/admin/integrations",
    );

    if (!result.ok) {
      setError(result.message ?? "We could not load the integrations.");
      setLoading(false);
      return;
    }

    const integrations = result.data?.integrations ?? [];
    setItems(integrations);

    const nextDrafts: Record<string, string> = {};
    for (const item of integrations) {
      for (const configKey of Object.keys(item.config ?? {})) {
        nextDrafts[`${item.key}:${configKey}`] = String(item.config[configKey] ?? "");
      }
    }
    setDrafts(nextDrafts);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function save(item: Integration, isEnabled: boolean) {
    setSavingKey(item.key);
    setError(null);

    const config: Record<string, string> = {};
    for (const configKey of Object.keys(item.config ?? {})) {
      const value = drafts[`${item.key}:${configKey}`] ?? "";
      if (value.trim()) config[configKey] = value.trim();
    }

    const result = await adminFetch("/api/admin/integrations", {
      method: "PUT",
      json: { key: item.key, isEnabled, config },
    });

    setSavingKey(null);

    if (!result.ok) {
      setError(result.message ?? "That integration could not be saved.");
      return;
    }

    setNotice(
      isEnabled
        ? `${item.name} is now turned on.`
        : `${item.name} is now turned off.`,
    );
    void load();
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Integrations"
        description="Connect the services you already use. Secrets such as API keys stay on the server and are never shown or stored here — only the public identifiers are saved."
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
        <div className="space-y-3">
          {[0, 1, 2].map((index) => (
            <div key={index} className="h-32 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => {
            const configKeys = Object.keys(item.config ?? {});
            const canEnable = !item.secretEnvName || item.secretPresent;

            return (
              <AdminCard key={item.key}>
                <div className="space-y-4 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-[15.5px] font-bold text-ink">
                          {item.name}
                        </h2>
                        <StatusPill
                          label={
                            item.status === "connected"
                              ? "Connected"
                              : item.status === "disabled"
                                ? "Turned off"
                                : "Not connected"
                          }
                          tone={
                            item.status === "connected"
                              ? "positive"
                              : item.status === "disabled"
                                ? "neutral"
                                : "warning"
                          }
                        />
                        <StatusPill label={item.provider} tone="info" />
                      </div>
                      <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-brand-slate">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {configKeys.length ? (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {configKeys.map((configKey) => (
                        <div key={configKey} className="space-y-1.5">
                          <label
                            htmlFor={`${item.key}-${configKey}`}
                            className="block text-[12.5px] font-semibold text-ink"
                          >
                            {CONFIG_LABELS[configKey] ?? configKey}
                          </label>
                          <input
                            id={`${item.key}-${configKey}`}
                            value={drafts[`${item.key}:${configKey}`] ?? ""}
                            onChange={(event) =>
                              setDrafts((current) => ({
                                ...current,
                                [`${item.key}:${configKey}`]: event.target.value,
                              }))
                            }
                            className={inputClass}
                          />
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {item.secretEnvName ? (
                    <p className="text-[12.5px] leading-relaxed text-brand-slate">
                      {item.secretPresent ? (
                        <>
                          The key <code className="font-mono">{item.secretEnvName}</code>{" "}
                          is set on this deployment.
                        </>
                      ) : (
                        <>
                          The key <code className="font-mono">{item.secretEnvName}</code>{" "}
                          is not set on this deployment yet, so this integration
                          cannot be turned on. Ask your developer to add it.
                        </>
                      )}
                    </p>
                  ) : null}

                  {item.lastError ? (
                    <p className="text-[12.5px] text-brand-magenta">{item.lastError}</p>
                  ) : null}

                  {item.lastCheckedAt ? (
                    <p className="text-[12px] text-brand-slate">
                      Last checked {formatDateTime(item.lastCheckedAt)}
                    </p>
                  ) : null}

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => void save(item, true)}
                      disabled={savingKey === item.key || !canEnable}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                      <Plug className="h-4 w-4" />
                      {savingKey === item.key
                        ? "Saving…"
                        : item.isEnabled
                          ? "Save changes"
                          : "Turn on"}
                    </button>
                    {item.isEnabled ? (
                      <button
                        type="button"
                        onClick={() => void save(item, false)}
                        disabled={savingKey === item.key}
                        className="inline-flex h-11 items-center rounded-full border border-brand-line bg-white px-5 text-[13.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40 disabled:opacity-50"
                      >
                        Turn off
                      </button>
                    ) : null}
                  </div>
                </div>
              </AdminCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
