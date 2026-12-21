import { createMiddleware, createStart } from "@tanstack/react-start";

import { parseGeneratorTab, TAB_REDIRECTS } from "@/lib/generator-tabs";
import { SITE_BASE_PATH, SITE_URL } from "@/lib/site";

const PRODUCTION_HOST = new URL(SITE_URL).hostname;
const BASE_PREFIX = `${SITE_BASE_PATH}/`;
const HOME_ALIASES = new Set(["favicon-generator", "favicon-maker", "free-favicon-generator"]);
const ASSET_PREFIXES = ["/assets/", "/fonts/", "/registry/"];

function stripBase(pathname: string): string {
  if (pathname === SITE_BASE_PATH) return "/";
  if (pathname.startsWith(BASE_PREFIX)) return pathname.slice(SITE_BASE_PATH.length);
  return pathname;
}

function publicPath(pathname: string, controllerHost: boolean): string {
  if (controllerHost) return pathname;
  return pathname === "/" ? `${SITE_BASE_PATH}/` : `${SITE_BASE_PATH}${pathname}`;
}

function isKnownPath(pathname: string): boolean {
  return (
    pathname === "/" ||
    pathname.includes(".") ||
    ASSET_PREFIXES.some((prefix) => pathname.startsWith(prefix))
  );
}

function redirect(location: string): Response {
  return new Response(null, { status: 301, headers: { location } });
}

/**
 * Normalize trailing slashes, keyword slugs and home aliases with a
 * root-relative Location. The microfrontend controller prepends `/favcn` to
 * same-origin redirects, so responses on atyb.dev must not already carry the
 * mount path. Unknown paths return 404 directly.
 */
const cleanPaths = createMiddleware({ type: "request" }).server(
  ({ request, serverFnMeta, next }) => {
    const method = request.method;

    if (serverFnMeta || (method !== "GET" && method !== "HEAD")) {
      return next();
    }

    const url = new URL(request.url);
    const pathname = stripBase(url.pathname);
    const controllerHost = url.hostname === PRODUCTION_HOST;
    const trimmedPath = pathname.replace(/\/+$/, "") || "/";
    const hadTrailingSlash = trimmedPath !== pathname && pathname.length > 1;
    const slug = trimmedPath.slice(1);

    const tab = TAB_REDIRECTS[slug];
    if (tab) {
      return redirect(`${publicPath("/", controllerHost)}#${tab}`);
    }

    if (HOME_ALIASES.has(slug)) {
      return redirect(publicPath("/", controllerHost));
    }

    if (hadTrailingSlash) {
      return redirect(`${publicPath(trimmedPath, controllerHost)}${url.search}`);
    }

    if (!isKnownPath(trimmedPath)) {
      return new Response("Not Found", {
        status: 404,
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }

    return next();
  },
);

/**
 * Nothing this site renders depends on a query string, so a variant like
 * `/favcn/?ref=atyb.dev` is a second copy of `/` as far as a crawler is
 * concerned. Every document request that carries a query string is sent to
 * the clean URL with a permanent redirect instead. Old `?tab=` links keep
 * working by moving the tab into the fragment, where crawlers ignore it.
 */
const canonicalQueryStrings = createMiddleware({ type: "request" }).server(
  ({ request, serverFnMeta, next }) => {
    const method = request.method;
    const wantsHtml = request.headers.get("accept")?.includes("text/html");

    if (serverFnMeta || !wantsHtml || (method !== "GET" && method !== "HEAD")) {
      return next();
    }

    const url = new URL(request.url);
    if (!url.search) return next();

    const controllerHost = url.hostname === PRODUCTION_HOST;
    const trimmedPath = url.pathname.replace(/\/+$/, "") || "/";
    const path =
      trimmedPath === "/" || trimmedPath === SITE_BASE_PATH
        ? publicPath("/", controllerHost)
        : trimmedPath;
    const tab = parseGeneratorTab(url.searchParams.get("tab"));

    return redirect(`${path}${tab ? `#${tab}` : ""}`);
  },
);

export const startInstance = createStart(() => ({
  requestMiddleware: [cleanPaths, canonicalQueryStrings],
}));
