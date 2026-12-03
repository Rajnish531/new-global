"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from "lucide-react";
import {
  AdminCard,
  AdminEmptyState,
  AdminErrorState,
  AdminPageHeader,
  inputClass,
} from "@/components/admin/ui";
import { adminFetch } from "@/components/admin/api";

type MenuItem = {
  id: number;
  location: "header" | "footer";
  groupTitle: string | null;
  label: string;
  href: string;
  description: string | null;
  parentId: number | null;
  isVisible: boolean;
  displayOrder: number;
};

export function NavigationScreen() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [form, setForm] = useState({
    location: "header",
    groupTitle: "",
    label: "",
    href: "",
    description: "",
    parentId: "",
  });

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await adminFetch<{ items: MenuItem[] }>("/api/admin/navigation");
    if (!result.ok) {
      setError(result.message ?? "We could not load the menus.");
      setLoading(false);
      return;
    }
    setItems(result.data?.items ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const header = useMemo(
    () =>
      items
        .filter((item) => item.location === "header" && !item.parentId)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [items],
  );
  const headerChildren = useMemo(() => {
    const map = new Map<number, MenuItem[]>();
    for (const item of items) {
      if (!item.parentId) continue;
      const list = map.get(item.parentId) ?? [];
      list.push(item);
      map.set(item.parentId, list);
    }
    return map;
  }, [items]);
  const footer = useMemo(
    () =>
      items
        .filter((item) => item.location === "footer")
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [items],
  );

  async function addItem(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);

    const result = await adminFetch("/api/admin/navigation", {
      method: "POST",
      json: {
        location: form.location,
        groupTitle: form.groupTitle,
        label: form.label,
        href: form.href,
        description: form.description,
        parentId: form.parentId ? Number(form.parentId) : null,
      },
    });

    setBusy(false);

    if (!result.ok) {
      setError(result.message ?? "That link could not be added.");
      return;
    }

    setNotice("The link was added.");
    setForm({
      location: "header",
      groupTitle: "",
      label: "",
      href: "",
      description: "",
      parentId: "",
    });
    void load();
  }

  async function reorder(list: MenuItem[], index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= list.length) return;

    const next = [...list];
    [next[index], next[target]] = [next[target], next[index]];

    const result = await adminFetch("/api/admin/navigation", {
      method: "PATCH",
      json: { order: next.map((item) => item.id) },
    });

    if (!result.ok) {
      setError(result.message ?? "The new order could not be saved.");
      void load();
      return;
    }

    void load();
  }

  async function toggleVisible(item: MenuItem) {
    const result = await adminFetch("/api/admin/navigation", {
      method: "PATCH",
      json: { updates: { [item.id]: { isVisible: !item.isVisible } } },
    });

    if (!result.ok) {
      setError(result.message ?? "That change could not be saved.");
      return;
    }

    void load();
  }

  async function remove(item: MenuItem) {
    const result = await adminFetch(
      `/api/admin/navigation?id=${item.id}`,
      { method: "DELETE" },
    );

    if (!result.ok) {
      setError(result.message ?? "That link could not be removed.");
      setConfirmId(null);
      return;
    }

    setNotice("The link was removed.");
    setConfirmId(null);
    void load();
  }

  function renderRow(item: MenuItem, list: MenuItem[], index: number, nested = false) {
    return (
      <li
        key={item.id}
        className={`flex flex-col gap-2 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between ${
          nested ? "bg-brand-cloud/50" : ""
        }`}
      >
        <div className="min-w-0">
          <p className="truncate text-[13.5px] font-semibold text-ink">
            {item.label}
            {!item.isVisible ? (
              <span className="ml-2 text-[11.5px] font-normal text-brand-slate">
                Hidden
              </span>
            ) : null}
          </p>
          <p className="truncate text-[12px] text-brand-slate">{item.href}</p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => void reorder(list, index, -1)}
            aria-label={`Move ${item.label} up`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-line text-brand-slate transition-colors hover:border-brand-blue/40 hover:text-ink"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => void reorder(list, index, 1)}
            aria-label={`Move ${item.label} down`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-line text-brand-slate transition-colors hover:border-brand-blue/40 hover:text-ink"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => void toggleVisible(item)}
            className="inline-flex h-9 items-center rounded-lg border border-brand-line px-3 text-[12px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
          >
            {item.isVisible ? "Hide" : "Show"}
          </button>
          {confirmId === item.id ? (
            <>
              <button
                type="button"
                onClick={() => void remove(item)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-magenta px-3 text-[12px] font-semibold text-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmId(null)}
                className="inline-flex h-9 items-center rounded-lg border border-brand-line bg-white px-3 text-[12px] font-semibold text-ink"
              >
                Keep
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmId(item.id)}
              aria-label={`Remove ${item.label}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-line text-brand-magenta transition-colors hover:border-brand-magenta/40"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </li>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Navigation"
        description="The header menu and the footer. Hide a link to take it off the site without deleting it."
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

      <AdminCard title="Add a link">
        <form onSubmit={addItem} className="space-y-4 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="nav-location"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Where does it go?
              </label>
              <select
                id="nav-location"
                value={form.location}
                onChange={(event) =>
                  setForm((current) => ({ ...current, location: event.target.value }))
                }
                className={inputClass}
              >
                <option value="header">Header menu</option>
                <option value="footer">Footer</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="nav-parent"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Sits under
              </label>
              <select
                id="nav-parent"
                value={form.parentId}
                onChange={(event) =>
                  setForm((current) => ({ ...current, parentId: event.target.value }))
                }
                className={inputClass}
              >
                <option value="">Nothing — a top-level link</option>
                {header.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="nav-label"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Link text
              </label>
              <input
                id="nav-label"
                value={form.label}
                onChange={(event) =>
                  setForm((current) => ({ ...current, label: event.target.value }))
                }
                required
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="nav-href"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Address
              </label>
              <input
                id="nav-href"
                value={form.href}
                onChange={(event) =>
                  setForm((current) => ({ ...current, href: event.target.value }))
                }
                required
                placeholder="/services"
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="nav-group"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Footer column title
              </label>
              <input
                id="nav-group"
                value={form.groupTitle}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    groupTitle: event.target.value,
                  }))
                }
                placeholder="Services"
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="nav-description"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Short description
              </label>
              <input
                id="nav-description"
                value={form.description}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    description: event.target.value,
                  }))
                }
                className={inputClass}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            {busy ? "Adding…" : "Add the link"}
          </button>
        </form>
      </AdminCard>

      {loading ? (
        <div className="h-40 animate-pulse rounded-2xl bg-white" />
      ) : (
        <>
          <AdminCard title="Header menu">
            {header.length === 0 ? (
              <AdminEmptyState
                title="The header menu is empty"
                description="Add a link above to build the main navigation."
              />
            ) : (
              <ul className="divide-y divide-brand-line">
                {header.map((item, index) => (
                  <div key={item.id}>
                    {renderRow(item, header, index)}
                    {headerChildren.get(item.id)?.length ? (
                      <ul className="divide-y divide-brand-line">
                        {(headerChildren.get(item.id) ?? [])
                          .sort((a, b) => a.displayOrder - b.displayOrder)
                          .map((child, childIndex) =>
                            renderRow(
                              child,
                              (headerChildren.get(item.id) ?? []).sort(
                                (a, b) => a.displayOrder - b.displayOrder,
                              ),
                              childIndex,
                              true,
                            ),
                          )}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </ul>
            )}
          </AdminCard>

          <AdminCard title="Footer">
            {footer.length === 0 ? (
              <AdminEmptyState
                title="The footer is empty"
                description="Add footer links above. Give each one a column title to group them."
              />
            ) : (
              <ul className="divide-y divide-brand-line">
                {footer.map((item, index) => renderRow(item, footer, index))}
              </ul>
            )}
          </AdminCard>
        </>
      )}
    </div>
  );
}
