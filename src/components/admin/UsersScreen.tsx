"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import {
  AdminCard,
  AdminEmptyState,
  AdminErrorState,
  AdminPageHeader,
  StatusPill,
  inputClass,
} from "@/components/admin/ui";
import { adminFetch, formatDateTime } from "@/components/admin/api";

type User = {
  id: number;
  email: string;
  name: string;
  status: string;
  roleId: number;
  roleKey: string;
  roleName: string;
  twoFactorEnabled: boolean;
  emailVerified: boolean;
  lastLoginAt: string | null;
  failedLoginCount: number;
  lockedUntil: string | null;
  mustChangePassword: boolean;
};

type Role = {
  id: number;
  key: string;
  name: string;
  description: string | null;
  isSystem: boolean;
  canManageSecurity: boolean;
  permissions: string[];
};

export function UsersScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Record<string, { module: string; label: string; description?: string }>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    roleId: "",
  });

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    const result = await adminFetch<{
      users: User[];
      roles: Role[];
      permissions: Record<string, { module: string; label: string }>;
    }>("/api/admin/users");

    if (!result.ok) {
      setError(result.message ?? "We could not load the team.");
      setLoading(false);
      return;
    }

    setUsers(result.data?.users ?? []);
    setRoles(result.data?.roles ?? []);
    setPermissions(result.data?.permissions ?? {});
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function createUser(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setFormError(null);

    const result = await adminFetch("/api/admin/users", {
      method: "POST",
      json: {
        name: form.name,
        email: form.email,
        password: form.password,
        roleId: form.roleId ? Number(form.roleId) : undefined,
      },
    });

    setBusy(false);

    if (!result.ok) {
      setFormError(result.message ?? "That account could not be created.");
      return;
    }

    setNotice(
      "The account was created. Ask them to sign in and change the password you set.",
    );
    setShowForm(false);
    setForm({ name: "", email: "", password: "", roleId: "" });
    void load();
  }

  async function patchUser(id: number, payload: Record<string, unknown>) {
    setBusy(true);
    const result = await adminFetch(`/api/admin/users`, {
      method: "PATCH",
      json: { id, ...payload },
    });
    setBusy(false);

    if (!result.ok) {
      setError(result.message ?? "That change could not be saved.");
      return;
    }

    setNotice("Saved.");
    void load();
  }

  async function removeUser(user: User) {
    const result = await adminFetch(`/api/admin/users?id=${user.id}`, {
      method: "DELETE",
    });

    if (!result.ok) {
      setError(result.message ?? "That account could not be removed.");
      setConfirmId(null);
      return;
    }

    setNotice("The account was removed.");
    setConfirmId(null);
    void load();
  }

  async function toggleRolePermission(role: Role, permission: string) {
    const next = role.permissions.includes(permission)
      ? role.permissions.filter((key) => key !== permission)
      : [...role.permissions, permission];

    const result = await adminFetch("/api/admin/roles", {
      method: "PATCH",
      json: { id: role.id, permissions: next },
    });

    if (!result.ok) {
      setError(result.message ?? "That change could not be saved.");
      return;
    }

    setNotice("The role was updated.");
    void load();
  }

  const modules = Array.from(
    new Set(Object.values(permissions).map((permission) => permission.module)),
  );

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Users & roles"
        description="Who can sign in, and exactly what each person is allowed to do."
        actions={
          <button
            type="button"
            onClick={() => setShowForm((value) => !value)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            Add a team member
          </button>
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

      {showForm ? (
        <AdminCard title="New team member">
          <form onSubmit={createUser} className="space-y-4 p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="user-name"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Full name
                </label>
                <input
                  id="user-name"
                  value={form.name}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, name: event.target.value }))
                  }
                  required
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="user-email"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Email address
                </label>
                <input
                  id="user-email"
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, email: event.target.value }))
                  }
                  required
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="user-password"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Temporary password
                </label>
                <input
                  id="user-password"
                  type="text"
                  value={form.password}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      password: event.target.value,
                    }))
                  }
                  required
                  className={inputClass}
                />
                <p className="text-[11.5px] leading-relaxed text-brand-slate">
                  At least 12 characters, with an upper-case letter, a lower-case
                  letter, a number and a symbol. They must change it after the
                  first sign-in.
                </p>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="user-role"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Role
                </label>
                <select
                  id="user-role"
                  value={form.roleId}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, roleId: event.target.value }))
                  }
                  required
                  className={inputClass}
                >
                  <option value="">Choose a role</option>
                  {roles.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {formError ? (
              <p className="rounded-xl border border-brand-magenta/30 bg-brand-magenta/[0.04] px-4 py-3 text-[13px] text-ink">
                {formError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {busy ? "Creating…" : "Create the account"}
            </button>
          </form>
        </AdminCard>
      ) : null}

      <AdminCard title="Team">
        {loading ? (
          <div className="space-y-2 p-5">
            {[0, 1].map((index) => (
              <div key={index} className="h-14 animate-pulse rounded-xl bg-brand-cloud" />
            ))}
          </div>
        ) : users.length === 0 ? (
          <AdminEmptyState
            title="No accounts yet"
            description="Add a team member above so somebody else can help manage the site."
          />
        ) : (
          <ul className="divide-y divide-brand-line">
            {users.map((user) => (
              <li
                key={user.id}
                className="space-y-3 px-5 py-4"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-ink">
                      {user.name}
                    </p>
                    <p className="truncate text-[12.5px] text-brand-slate">
                      {user.email} · {user.roleName}
                    </p>
                    <p className="text-[11.5px] text-brand-slate">
                      {user.lastLoginAt
                        ? `Last signed in ${formatDateTime(user.lastLoginAt)}`
                        : "Has never signed in"}
                      {user.mustChangePassword ? " · must change password" : ""}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <StatusPill
                      label={user.status}
                      tone={
                        user.status === "active"
                          ? "positive"
                          : user.status === "suspended"
                            ? "danger"
                            : "warning"
                      }
                    />
                    {user.twoFactorEnabled ? (
                      <StatusPill label="Two-factor on" tone="info" />
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label={`Role for ${user.name}`}
                    value={user.roleId}
                    onChange={(event) =>
                      void patchUser(user.id, { roleId: Number(event.target.value) })
                    }
                    disabled={busy}
                    className="h-10 rounded-xl border border-brand-line bg-white px-3 text-[12.5px] text-ink"
                  >
                    {roles.map((role) => (
                      <option key={role.id} value={role.id}>
                        {role.name}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() =>
                      void patchUser(user.id, {
                        status: user.status === "suspended" ? "active" : "suspended",
                      })
                    }
                    disabled={busy}
                    className="inline-flex h-10 items-center rounded-full border border-brand-line px-4 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40 disabled:opacity-50"
                  >
                    {user.status === "suspended" ? "Reactivate" : "Suspend"}
                  </button>

                  {confirmId === user.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => void removeUser(user)}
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
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmId(user.id)}
                      aria-label={`Remove ${user.name}`}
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

      <AdminCard
        title="Roles and permissions"
        description="A role decides which parts of the dashboard a person can open and change."
      >
        {loading ? (
          <div className="h-40 animate-pulse rounded-2xl bg-brand-cloud" />
        ) : (
          <div className="space-y-6 p-5">
            {roles.map((role) => (
              <div key={role.id}>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-[14.5px] font-bold text-ink">
                    {role.name}
                  </h3>
                  {role.canManageSecurity ? (
                    <StatusPill label="Full control" tone="info" />
                  ) : null}
                  {role.isSystem ? (
                    <StatusPill label="Built-in" tone="neutral" />
                  ) : null}
                </div>
                {role.description ? (
                  <p className="mt-1 text-[12.5px] leading-relaxed text-brand-slate">
                    {role.description}
                  </p>
                ) : null}

                <div className="mt-3 space-y-2">
                  {modules.map((moduleName) => {
                    const keys = Object.entries(permissions)
                      .filter(([, permission]) => permission.module === moduleName)
                      .map(([key]) => key);

                    if (!keys.length) return null;

                    return (
                      <div key={moduleName} className="rounded-xl border border-brand-line p-3.5">
                        <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-brand-slate">
                          {moduleName}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {keys.map((key) => {
                            const enabled = role.permissions.includes(key);
                            return (
                              <button
                                key={key}
                                type="button"
                                onClick={() =>
                                  void toggleRolePermission(role, key)
                                }
                                disabled={role.canManageSecurity}
                                className={`inline-flex min-h-9 items-center rounded-full border px-3 text-[11.5px] font-semibold transition-colors disabled:opacity-60 ${
                                  enabled
                                    ? "border-brand-blue bg-brand-blue text-white"
                                    : "border-brand-line bg-white text-brand-slate hover:border-brand-blue/40"
                                }`}
                              >
                                {permissions[key]?.label ?? key}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </AdminCard>
    </div>
  );
}
