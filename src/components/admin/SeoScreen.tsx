"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import {
  AdminCard,
  AdminEmptyState,
  AdminErrorState,
  AdminPageHeader,
  inputClass,
  textareaClass,
} from "@/components/admin/ui";
import { adminFetch } from "@/components/admin/api";

type Metadata = {
  id: number;
  entityType: string;
  entityId: number | null;
  slug: string | null;
  seoTitle: string | null;
  metaDescription: string | null;
  focusKeyword: string | null;
  canonicalUrl: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
  noindex: boolean;
};

type Redirect = {
  id: number;
  fromPath: string;
  toPath: string;
  statusCode: number;
  isActive: boolean;
  hits: number;
};

export function SeoScreen() {
  const [metadata, setMetadata] = useState<Metadata[]>([]);
  const [redirects, setRedirects] = useState<Redirect[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmId, setConfirmId] = useState<number | null>(null);

  const [form, setForm] = useState({
    entityType: "page",
    entityId: "",
    slug: "",
    seoTitle: "",
    metaDescription: "",
    focusKeyword: "",
    canonicalUrl: "",
    ogTitle: "",
    ogDescription: "",
    ogImage: "",
    noindex: false,
  });

  const [redirectForm, setRedirectForm] = useState({
    fromPath: "",
    toPath: "",
    statusCode: "301",
  });

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await adminFetch<{
      metadata: Metadata[];
      redirects: Redirect[];
    }>("/api/admin/seo");

    if (!result.ok) {
      setError(result.message ?? "We could not load the SEO settings.");
      setLoading(false);
      return;
    }

    setMetadata(result.data?.metadata ?? []);
    setRedirects(result.data?.redirects ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function saveMetadata(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);

    const result = await adminFetch("/api/admin/seo", {
      method: "POST",
      json: {
        ...form,
        entityId: form.entityId ? Number(form.entityId) : null,
      },
    });

    setBusy(false);

    if (!result.ok) {
      setError(result.message ?? "Those settings could not be saved.");
      return;
    }

    setNotice("Saved.");
    void load();
  }

  async function addRedirect(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);

    const result = await adminFetch("/api/admin/seo/redirects", {
      method: "POST",
      json: {
        fromPath: redirectForm.fromPath,
        toPath: redirectForm.toPath,
        statusCode: Number(redirectForm.statusCode),
      },
    });

    setBusy(false);

    if (!result.ok) {
      setError(result.message ?? "That redirect could not be added.");
      return;
    }

    setNotice("The redirect was added.");
    setRedirectForm({ fromPath: "", toPath: "", statusCode: "301" });
    void load();
  }

  async function toggleRedirect(redirect: Redirect) {
    const result = await adminFetch("/api/admin/seo/redirects", {
      method: "PATCH",
      json: { id: redirect.id, isActive: !redirect.isActive },
    });

    if (!result.ok) {
      setError(result.message ?? "That change could not be saved.");
      return;
    }

    void load();
  }

  async function removeRedirect(redirect: Redirect) {
    const result = await adminFetch(
      `/api/admin/seo/redirects?id=${redirect.id}`,
      { method: "DELETE" },
    );

    if (!result.ok) {
      setError(result.message ?? "That redirect could not be removed.");
      setConfirmId(null);
      return;
    }

    setNotice("The redirect was removed.");
    setConfirmId(null);
    void load();
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="SEO"
        description="How your pages appear in search results, and what happens to old links."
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
        title="Search listing"
        description="This is how the page appears in Google. The title is usually about 60 characters and the description about 155."
      >
        <form onSubmit={saveMetadata} className="space-y-4 p-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label
                htmlFor="seo-entity-type"
                className="block text-[12.5px] font-semibold text-ink"
              >
                This applies to
              </label>
              <select
                id="seo-entity-type"
                value={form.entityType}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    entityType: event.target.value,
                  }))
                }
                className={inputClass}
              >
                <option value="page">A page</option>
                <option value="post">A blog article</option>
                <option value="service">A service</option>
                <option value="industry">An industry</option>
                <option value="project">A portfolio project</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="seo-entity-id"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Record number
              </label>
              <input
                id="seo-entity-id"
                value={form.entityId}
                onChange={(event) =>
                  setForm((current) => ({ ...current, entityId: event.target.value }))
                }
                placeholder="optional"
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="seo-slug"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Page address
              </label>
              <input
                id="seo-slug"
                value={form.slug}
                onChange={(event) =>
                  setForm((current) => ({ ...current, slug: event.target.value }))
                }
                placeholder="/services"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="seo-title-input"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Title in search results
              </label>
              <input
                id="seo-title-input"
                value={form.seoTitle}
                onChange={(event) =>
                  setForm((current) => ({ ...current, seoTitle: event.target.value }))
                }
                maxLength={200}
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="seo-keyword"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Focus phrase
              </label>
              <input
                id="seo-keyword"
                value={form.focusKeyword}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    focusKeyword: event.target.value,
                  }))
                }
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="seo-description-input"
              className="block text-[12.5px] font-semibold text-ink"
            >
              Description in search results
            </label>
            <textarea
              id="seo-description-input"
              value={form.metaDescription}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  metaDescription: event.target.value,
                }))
              }
              rows={3}
              maxLength={500}
              className={textareaClass}
            />
          </div>

          <div className="rounded-2xl border border-brand-line bg-brand-cloud/60 p-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-brand-slate">
              Preview
            </p>
            <p className="mt-2 truncate text-[16px] font-medium text-brand-blue">
              {form.seoTitle || "Your page title"}
            </p>
            <p className="mt-1 text-[12.5px] text-brand-slate">
              {form.slug || "your-site.com/page"}
            </p>
            <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-ink">
              {form.metaDescription ||
                "The description shown under the link in the search results."}
            </p>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {busy ? "Saving…" : "Save"}
          </button>
        </form>
      </AdminCard>

      <AdminCard
        title="Saved metadata"
        description="The pages and articles that already have search settings."
      >
        {loading ? (
          <div className="space-y-2 p-5">
            {[0, 1].map((index) => (
              <div key={index} className="h-12 animate-pulse rounded-xl bg-brand-cloud" />
            ))}
          </div>
        ) : metadata.length === 0 ? (
          <AdminEmptyState
            title="No metadata saved yet"
            description="Save a search listing above and it will appear here."
          />
        ) : (
          <ul className="divide-y divide-brand-line">
            {metadata.map((row) => (
              <li
                key={row.id}
                className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold text-ink">
                    {row.seoTitle || row.slug || `Record #${row.id}`}
                  </p>
                  <p className="truncate text-[12.5px] text-brand-slate">
                    {row.entityType}
                    {row.slug ? ` · ${row.slug}` : ""}
                    {row.noindex ? " · hidden from search" : ""}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </AdminCard>

      <AdminCard
        title="Redirects"
        description="Send an old address to a new one. Use 301 for a permanent move and 302 for a temporary one."
      >
        <form onSubmit={addRedirect} className="space-y-4 p-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label
                htmlFor="redirect-from"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Old address
              </label>
              <input
                id="redirect-from"
                value={redirectForm.fromPath}
                onChange={(event) =>
                  setRedirectForm((current) => ({
                    ...current,
                    fromPath: event.target.value,
                  }))
                }
                placeholder="/old-page"
                required
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="redirect-to"
                className="block text-[12.5px] font-semibold text-ink"
              >
                New address
              </label>
              <input
                id="redirect-to"
                value={redirectForm.toPath}
                onChange={(event) =>
                  setRedirectForm((current) => ({
                    ...current,
                    toPath: event.target.value,
                  }))
                }
                placeholder="/new-page"
                required
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="redirect-status"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Type
              </label>
              <select
                id="redirect-status"
                value={redirectForm.statusCode}
                onChange={(event) =>
                  setRedirectForm((current) => ({
                    ...current,
                    statusCode: event.target.value,
                  }))
                }
                className={inputClass}
              >
                <option value="301">301 — permanent</option>
                <option value="302">302 — temporary</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            {busy ? "Adding…" : "Add the redirect"}
          </button>
        </form>

        {redirects.length === 0 ? (
          <AdminEmptyState
            title="No redirects yet"
            description="Add one above when you move a page and want the old link to keep working."
          />
        ) : (
          <ul className="divide-y divide-brand-line">
            {redirects.map((redirect) => (
              <li
                key={redirect.id}
                className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold text-ink">
                    {redirect.fromPath} → {redirect.toPath}
                  </p>
                  <p className="text-[12.5px] text-brand-slate">
                    {redirect.statusCode} · {redirect.hits} visit
                    {redirect.hits === 1 ? "" : "s"} ·{" "}
                    {redirect.isActive ? "Active" : "Switched off"}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void toggleRedirect(redirect)}
                    className="inline-flex h-10 items-center rounded-full border border-brand-line px-4 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
                  >
                    {redirect.isActive ? "Switch off" : "Switch on"}
                  </button>
                  {confirmId === redirect.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => void removeRedirect(redirect)}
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
                      onClick={() => setConfirmId(redirect.id)}
                      aria-label={`Remove the redirect from ${redirect.fromPath}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-line text-brand-magenta transition-colors hover:border-brand-magenta/40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </AdminCard>
    </div>
  );
}
