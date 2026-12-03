"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Search, Trash2, Upload } from "lucide-react";
import {
  AdminCard,
  AdminEmptyState,
  AdminErrorState,
  AdminPageHeader,
  StatusPill,
  inputClass,
} from "@/components/admin/ui";
import { adminFetch } from "@/components/admin/api";

type MediaRow = {
  id: number;
  fileName: string;
  originalName: string | null;
  mimeType: string;
  sizeBytes: number;
  width: number | null;
  height: number | null;
  url: string;
  altText: string | null;
  folder: string;
  convertedToWebp: boolean;
  originalSizeBytes: number | null;
  usageCount: number;
  createdAt: string;
};

function formatSize(bytes: number) {
  if (!bytes) return "0 KB";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function MediaScreen() {
  const [media, setMedia] = useState<MediaRow[]>([]);
  const [folders, setFolders] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [folder, setFolder] = useState("all");
  const [uploadFolder, setUploadFolder] = useState("general");
  const [uploading, setUploading] = useState(false);
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [altDraft, setAltDraft] = useState<Record<number, string>>({});

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    const query = new URLSearchParams();
    if (search.trim()) query.set("search", search.trim());
    if (folder !== "all") query.set("folder", folder);

    const result = await adminFetch<{
      media: MediaRow[];
      folders: string[];
    }>(`/api/admin/media?${query.toString()}`);

    if (!result.ok) {
      setError(result.message ?? "We could not load the media library.");
      setLoading(false);
      return;
    }

    setMedia(result.data?.media ?? []);
    setFolders(result.data?.folders ?? []);
    setLoading(false);
  }, [search, folder]);

  useEffect(() => {
    void load();
  }, [load]);

  const totalSize = useMemo(
    () => media.reduce((sum, row) => sum + (row.sizeBytes ?? 0), 0),
    [media],
  );

  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fileInput = form.elements.namedItem("files") as HTMLInputElement;

    if (!fileInput.files?.length) {
      setError("Choose at least one image to upload.");
      return;
    }

    setUploading(true);
    setError(null);

    const body = new FormData();
    body.append("folder", uploadFolder);
    for (const file of Array.from(fileInput.files)) {
      body.append("files", file);
    }

    const result = await adminFetch<{ media: MediaRow[] }>("/api/admin/media", {
      method: "POST",
      body,
    });

    setUploading(false);

    if (!result.ok) {
      setError(result.message ?? "The upload did not finish.");
      return;
    }

    setNotice(
      `${result.data?.media.length ?? 0} file${(result.data?.media.length ?? 0) === 1 ? "" : "s"} uploaded.`,
    );
    form.reset();
    void load();
  }

  async function saveAlt(row: MediaRow) {
    const altText = altDraft[row.id] ?? row.altText ?? "";
    const result = await adminFetch(`/api/admin/media/${row.id}`, {
      method: "PATCH",
      json: { altText },
    });

    if (!result.ok) {
      setError(result.message ?? "The change could not be saved.");
      return;
    }

    setNotice("Saved.");
    void load();
  }

  async function remove(row: MediaRow) {
    const result = await adminFetch(`/api/admin/media/${row.id}`, {
      method: "DELETE",
    });

    if (!result.ok) {
      setError(result.message ?? "That file could not be removed.");
      setConfirmId(null);
      return;
    }

    setNotice("The file was removed.");
    setConfirmId(null);
    void load();
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Media"
        description="Every image used across the website. Uploads are compressed and converted to WebP automatically."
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

      <AdminCard title="Upload images">
        <form onSubmit={upload} className="space-y-4 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="media-folder"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Folder
              </label>
              <input
                id="media-folder"
                value={uploadFolder}
                onChange={(event) => setUploadFolder(event.target.value)}
                placeholder="general"
                className={inputClass}
              />
              <p className="text-[11.5px] text-brand-slate">
                Use short names such as homepage, services or team.
              </p>
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="media-files"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Images
              </label>
              <input
                id="media-files"
                name="files"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif,image/gif,image/svg+xml"
                multiple
                required
                className="w-full rounded-xl border border-brand-line bg-white px-3.5 py-2.5 text-[13px] text-ink file:mr-3 file:rounded-full file:border-0 file:bg-brand-cloud file:px-3 file:py-1.5 file:text-[12.5px] file:font-semibold file:text-ink"
              />
              <p className="text-[11.5px] text-brand-slate">
                Up to twenty images at a time, eight megabytes each.
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={uploading}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <Upload className="h-4 w-4" />
            {uploading ? "Uploading…" : "Upload"}
          </button>
        </form>
      </AdminCard>

      <AdminCard
        title="Library"
        description={`${media.length} file${media.length === 1 ? "" : "s"} in view · ${formatSize(totalSize)}`}
      >
        <div className="flex flex-col gap-3 border-b border-brand-line p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-slate"
              aria-hidden
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or description…"
              aria-label="Search the media library"
              className={`${inputClass} pl-10`}
            />
          </div>
          <select
            value={folder}
            onChange={(event) => setFolder(event.target.value)}
            aria-label="Filter by folder"
            className={`${inputClass} sm:w-52`}
          >
            <option value="all">All folders</option>
            {folders.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2].map((index) => (
              <div key={index} className="h-48 animate-pulse rounded-xl bg-brand-cloud" />
            ))}
          </div>
        ) : media.length === 0 ? (
          <AdminEmptyState
            title="No images here"
            description="Upload an image above, or clear the search and folder filter."
          />
        ) : (
          <ul className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
            {media.map((row) => (
              <li
                key={row.id}
                className="overflow-hidden rounded-2xl border border-brand-line bg-white"
              >
                <div className="aspect-[4/3] bg-brand-cloud">
                  {/* The image itself is served from the public uploads folder. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={row.url}
                    alt={row.altText ?? row.fileName}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="space-y-3 p-4">
                  <div>
                    <p className="truncate text-[13px] font-semibold text-ink">
                      {row.fileName}
                    </p>
                    <p className="text-[11.5px] text-brand-slate">
                      {row.width && row.height ? `${row.width}×${row.height} · ` : ""}
                      {formatSize(row.sizeBytes)}
                      {row.convertedToWebp ? " · WebP" : ""}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <StatusPill
                      label={
                        row.usageCount > 0
                          ? `Used in ${row.usageCount} place${row.usageCount === 1 ? "" : "s"}`
                          : "Not used"
                      }
                      tone={row.usageCount > 0 ? "info" : "neutral"}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor={`alt-${row.id}`}
                      className="block text-[11.5px] font-semibold text-ink"
                    >
                      Description
                    </label>
                    <input
                      id={`alt-${row.id}`}
                      defaultValue={row.altText ?? ""}
                      onBlur={(event) =>
                        setAltDraft((current) => ({
                          ...current,
                          [row.id]: event.target.value,
                        }))
                      }
                      onKeyDown={(event) => {
                        if (event.key === "Enter") void saveAlt(row);
                      }}
                      placeholder="Describe the image"
                      className={`${inputClass} h-10 text-[13px]`}
                    />
                    <button
                      type="button"
                      onClick={() => void saveAlt(row)}
                      className="text-[12px] font-semibold text-brand-blue hover:underline"
                    >
                      Save description
                    </button>
                  </div>

                  {confirmId === row.id ? (
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void remove(row)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-full bg-brand-magenta px-4 text-[12.5px] font-semibold text-white"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Confirm removal
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmId(null)}
                        className="inline-flex h-10 items-center rounded-full border border-brand-line bg-white px-4 text-[12.5px] font-semibold text-ink"
                      >
                        Keep
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmId(row.id)}
                      disabled={row.usageCount > 0}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full border border-brand-line px-4 text-[12.5px] font-semibold text-brand-magenta transition-colors hover:border-brand-magenta/40 disabled:opacity-40"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      {row.usageCount > 0 ? "In use" : "Remove"}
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
