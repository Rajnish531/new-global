import { headers } from "next/headers";

/**
 * The public origin of this site.
 *
 * Derived from the incoming request so it is correct on the preview host, on
 * the live domain and in local development. Falls back to the configured site
 * URL, and only then to the live domain.
 */
export async function currentOrigin(): Promise<string> {
  const requestHeaders = await headers();

  const forwardedHost = requestHeaders.get("x-forwarded-host");
  const host = forwardedHost ?? requestHeaders.get("host");

  if (host) {
    const proto =
      requestHeaders.get("x-forwarded-proto") ??
      (host.startsWith("localhost") || host.startsWith("127.0.0.1")
        ? "http"
        : "https");
    return `${proto}://${host}`;
  }

  return (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.globalinfosofts.com"
  );
}

/** An absolute URL for a path on this site. */
export async function absolutePath(path: string): Promise<string> {
  const origin = await currentOrigin();
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}
