import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/admin/session";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

/**
 * The dashboard shell.
 *
 * Every screen inside it is behind a signed-in session. The navigation is
 * built from the signed-in user's permissions, so a person only ever sees
 * the modules they are allowed to open.
 */
export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getSessionUser();

  if (!user) {
    redirect("/admin/login");
  }

  return (
    <AdminShell
      user={{
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.roleName,
        roleKey: user.roleKey,
        permissions: user.permissions,
      }}
    >
      {children}
    </AdminShell>
  );
}
