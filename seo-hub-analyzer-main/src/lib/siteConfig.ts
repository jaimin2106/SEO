/**
 * src/lib/siteConfig.ts
 * ─────────────────────────────────────────────────────────────
 * Single source of truth for site-wide URL config.
 * All SEO canonical/schema URLs and MetaTags pull from here.
 *
 * The production origin is configured as VITE_APP_URL in netlify.toml.
 * Netlify previews and local development continue to use their active origin.
 * ─────────────────────────────────────────────────────────────
 */

/** Use a production override when configured, otherwise respect the active origin. */
export const SITE_URL: string = (
  import.meta.env.VITE_APP_URL ||
  (typeof window === "undefined" ? "" : window.location.origin)
).replace(/\/$/, "");

/** Helper: build an absolute URL from a path */
export const siteUrl = (path: string): string =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** Keep canonical URLs on this deployment's configured site origin. */
export const canonicalSiteUrl = (url: string): string => {
  const target = new URL(url, `${SITE_URL}/`);
  const origin = new URL(SITE_URL).origin;
  return `${origin}${target.pathname}${target.search}${target.hash}`;
};

/** Resolve relative image and metadata URLs against the configured site origin. */
export const absoluteSiteUrl = (url: string): string =>
  new URL(url, `${SITE_URL}/`).toString();
