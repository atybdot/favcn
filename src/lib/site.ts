/**
 * Canonical production URL and shared SEO copy.
 *
 * Keep this file dependency-free: it is imported by `vite.config.ts` at build
 * time (for the sitemap host) and by client/server components at runtime.
 */
export const SITE_BASE_PATH = "/favcn";

export const SITE_URL = `https://atyb.dev${SITE_BASE_PATH}`;

/**
 * Prefix a root-relative path with the mount path. Use this for files that
 * live in `public/` and for links in document head.
 */
export function sitePath(pathname = "/"): string {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${SITE_BASE_PATH}${path}`;
}

/**
 * Absolute URL a route should point its `rel="canonical"` at. The root keeps
 * its trailing slash, every other path drops it, so `/showcase/` and
 * `/showcase` resolve to one address.
 */
export function canonicalUrl(pathname: string): string {
  const path = pathname.replace(/\/+$/, "");
  return path ? `${SITE_URL}${path}` : `${SITE_URL}/`;
}

export const SITE_NAME = "favcn";

export const SITE_TITLE = "Free favicon generator for ico, png and touch icons | favcn";

export const SITE_DESCRIPTION =
  "Free favicon generator for ico, png, apple touch and android icons. Use an image, emoji, text, shape or gradient. Runs in your browser, no upload, no account.";

export const SITE_KEYWORDS = [
  "favicon generator",
  "free favicon generator",
  "favicon maker",
  "favicon creator",
  "favicon from image",
  "emoji favicon",
  "text favicon",
  "gradient favicon",
  "shape favicon",
  "png to ico",
  "ico converter",
  "apple touch icon generator",
  "android icon generator",
  "pwa icon generator",
  "favicon generator no upload",
].join(", ");

export const SITE_AUTHOR = {
  name: "atyb",
  url: "https://atyb.me",
  github: "https://github.com/atybdot",
} as const;

export const SITE_SOCIAL = {
  x: "@atybdot",
  github: "https://github.com/atybdot/favcn",
} as const;

export const SITE_OG_IMAGE = `${SITE_URL}/opengraph.png`;

export const SITE_UPDATED = "2026-12-22";
export const SITE_UPDATED_DISPLAY = "22 December 2026";
