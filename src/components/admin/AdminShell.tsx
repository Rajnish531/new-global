"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  ExternalLink,
  HelpCircle,
  LogOut,
  Menu,
  Search,
  X,
} from "lucide-react";
import { ADMIN_NAV, type AdminNavItem } from "@/components/admin/nav";
import type { PermissionKey } from "@/lib/admin/permissions";
import { cn } from "@/lib/utils";

export type AdminShellUser = {
  id: number;
  name: string;
  email: string;
  role: string;
  roleKey: string;
  permissions: PermissionKey[];
};

function canSee(item: AdminNavItem, permissions: PermissionKey[]) {
  return permissions.includes(item.permission);
}

export function AdminShell({
  user,
  children,
}: {
  user: AdminShellUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [signingOut, setSigningOut] = useState(false);

  const groups = useMemo(
    () =>
      ADMIN_NAV.map((group) => ({
        ...group,
        items: group.items.filter((item) => canSee(item, user.permissions)),
      })).filter((group) => group.items.length > 0),
    [user.permissions],
  );

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return groups.flatMap((group) =>
      group.items.filter((item) =>
        [item.label, item.description, ...(item.keywords ?? [])]
          .join(" ")
          .toLowerCase()
          .includes(term),
      ),
    );
  }, [groups, query]);

  const activeItem = useMemo(() => {
    const all = groups.flatMap((group) => group.items);
    return (
      all.find(
        (item) =>
          item.href === pathname ||
          (item.href !== "/admin" && pathname?.startsWith(item.href)),
      ) ?? null
    );
  }, [groups, pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  async function signOut() {
    setSigningOut(true);
    try {
      await fetch("/api/admin/session", { method: "DELETE" });
    } catch {
      // The cookie is cleared server-side on the next request either way.
    }
    router.replace("/admin/login");
    router.refresh();
  }

  const sidebar = (
    <div className="flex h-full flex-col bg-ink text-white">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-5">
        <Link href="/admin" className="min-w-0">
          <p className="truncate font-display text-[15px] font-extrabold text-white">
            Global Infosoft
          </p>
          <p className="truncate text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-cyan/70">
            Content dashboard
          </p>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Close the menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Dashboard sections">
        {groups.map((group) => (
          <div key={group.label} className="mb-6">
            <p className="px-3 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/35">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const isActive =
                  item.href === pathname ||
                  (item.href !== "/admin" && pathname?.startsWith(item.href));
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition-colors",
                        isActive
                          ? "bg-brand-blue text-white"
                          : "text-white/65 hover:bg-white/[0.06] hover:text-white",
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 px-5 py-4">
        <p className="truncate text-[13px] font-semibold text-white">{user.name}</p>
        <p className="truncate text-[11.5px] text-white/45">{user.role}</p>
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => void signOut()}
            disabled={signingOut}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-2.5 py-1.5 text-[12px] font-semibold text-white/70 transition-colors hover:border-white/35 hover:text-white disabled:opacity-60"
          >
            <LogOut className="h-3.5 w-3.5" />
            {signingOut ? "Signing out…" : "Sign out"}
          </button>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-2.5 py-1.5 text-[12px] font-semibold text-white/70 transition-colors hover:border-white/35 hover:text-white"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View site
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-brand-cloud">
      <a
        href="#admin-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-brand-line bg-white px-4 py-3 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-line text-ink"
          aria-label="Open the menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <p className="truncate font-display text-[15px] font-bold text-ink">
          {activeItem?.label ?? "Dashboard"}
        </p>
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-line text-ink"
          aria-label="Search the dashboard"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close the menu"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-ink/60"
          />
          <div className="absolute inset-y-0 left-0 w-[86%] max-w-[320px] shadow-2xl">
            {sidebar}
          </div>
        </div>
      ) : null}

      <div className="lg:flex">
        <aside className="sticky top-0 hidden h-screen w-[264px] shrink-0 lg:block">
          {sidebar}
        </aside>

        <div className="min-w-0 flex-1">
          <div className="hidden items-center justify-between gap-4 border-b border-brand-line bg-white px-8 py-4 lg:flex">
            <div className="min-w-0">
              <p className="truncate font-display text-[16px] font-bold text-ink">
                {activeItem?.label ?? "Dashboard"}
              </p>
              {activeItem ? (
                <p className="truncate text-[12.5px] text-brand-slate">
                  {activeItem.description}
                </p>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              {activeItem ? (
                <ModuleHelp item={activeItem} />
              ) : null}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-brand-line bg-white px-3 py-2 text-[12.5px] font-medium text-brand-slate transition-colors hover:border-brand-blue/40"
              >
                <Search className="h-3.5 w-3.5" />
                Search
                <kbd className="rounded border border-brand-line px-1.5 py-0.5 text-[10.5px] text-brand-slate/70">
                  ⌘K
                </kbd>
              </button>
            </div>
          </div>

          <div id="admin-content" className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {children}
          </div>
        </div>
      </div>

      {searchOpen ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]">
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-ink/50"
          />
          <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-brand-line bg-white shadow-2xl">
            <div className="flex items-center gap-2 border-b border-brand-line px-4">
              <Search className="h-4 w-4 text-brand-slate" aria-hidden />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the dashboard…"
                aria-label="Search the dashboard"
                className="h-12 w-full bg-transparent text-[14px] text-ink outline-none placeholder:text-brand-slate/60"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg p-1.5 text-brand-slate hover:bg-brand-cloud"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[50vh] overflow-y-auto p-2">
              {query.trim() && results.length === 0 ? (
                <p className="px-3 py-6 text-center text-[13px] text-brand-slate">
                  Nothing matches “{query.trim()}”. Try a shorter word.
                </p>
              ) : null}

              {results.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSearchOpen(false)}
                  className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-brand-cloud"
                >
                  <p className="text-[13.5px] font-semibold text-ink">{item.label}</p>
                  <p className="text-[12px] text-brand-slate">{item.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** The short contextual help for the module you are in. */
function ModuleHelp({ item }: { item: AdminNavItem }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 rounded-xl border border-brand-line bg-white px-3 py-2 text-[12.5px] font-medium text-brand-slate transition-colors hover:border-brand-blue/40"
      >
        <HelpCircle className="h-3.5 w-3.5" />
        Help
        <ChevronDown className="h-3.5 w-3.5" />
      </button>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Close the help panel"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-10 cursor-default"
          />
          <div className="absolute right-0 top-full z-20 mt-2 w-[320px] rounded-2xl border border-brand-line bg-white p-5 shadow-[0_28px_60px_-30px_rgba(8,11,16,0.4)]">
            <p className="font-display text-[14px] font-bold text-ink">
              {item.label}
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-brand-slate">
              {item.help}
            </p>
          </div>
        </>
      ) : null}
    </div>
  );
}
