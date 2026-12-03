import { getMainNav } from "@/lib/content";
import { SiteHeaderClient } from "./SiteHeaderClient";

/**
 * The header reads its navigation from the database so the owner can change
 * the menu from the admin dashboard. It falls back to the original static
 * navigation when the database has no menu records.
 */
export async function SiteHeader() {
  const nav = await getMainNav();
  return <SiteHeaderClient nav={nav} />;
}
