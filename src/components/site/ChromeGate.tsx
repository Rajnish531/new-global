"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * The public header and footer are hidden inside the dashboard so the admin
 * area has its own navigation and nothing from the marketing site leaks into
 * it. The header and footer are passed in as props so they stay server
 * components.
 */
export function ChromeGate({
  header,
  footer,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") ?? false;

  if (isAdmin) return <>{children}</>;

  return (
    <>
      {header}
      {children}
      {footer}
    </>
  );
}
