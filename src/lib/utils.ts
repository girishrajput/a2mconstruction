/** Join conditional class names (tiny stand-in for the clsx utility). */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Absolute URL for a site-relative path (canonical, Open Graph, sitemap). */
export function absoluteUrl(path: string, base: string): string {
  return new URL(path, `${base}/`).toString();
}

/** Format an ISO date (YYYY-MM-DD) for display, e.g. "November 18, 2026". */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Strip a trailing slash except for the root path. */
export function normalizePath(path: string): string {
  if (path.length > 1 && path.endsWith("/")) {
    return path.slice(0, -1);
  }
  return path;
}
