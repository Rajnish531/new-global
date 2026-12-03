import type { ReactNode } from "react";
import { getSessionUser, hasPermission } from "@/lib/admin/session";
import type { PermissionKey } from "@/lib/admin/permissions";

/**
 * Server-side permission gate for dashboard screens.
 *
 * The admin APIs verify permissions on every request, so this is a second
 * layer: it stops a person without the right role from loading a screen at
 * all, and it explains why in plain language instead of showing an error.
 */
export async function AdminSection({
  permission,
  children,
}: {
  permission: PermissionKey;
  children: ReactNode;
}) {
  const user = await getSessionUser();

  if (!user) {
    return null;
  }

  if (!hasPermission(user, permission)) {
    return (
      <div className="rounded-2xl border border-brand-line bg-white px-6 py-10 text-center">
        <p className="font-display text-[17px] font-bold text-ink">
          You do not have access to this screen
        </p>
        <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-brand-slate">
          Your role is {user.roleName}. Ask a Super Admin if you need access to
          this part of the dashboard.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
