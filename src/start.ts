import { createMiddleware, createStart } from "@tanstack/react-start";

import { parseGeneratorTab } from "@/lib/generator-tabs";

/**
 * Nothing this site renders depends on a query string, so a variant like
 * `/?ref=atyb.dev` is a second copy of `/` as far as a crawler is concerned.
 * Search Console reported exactly that: Google treated the variant as its own
 * canonical and ignored the page's `rel="canonical"`.
 *
 * Every document request that carries a query string is sent to the clean URL
 * with a permanent redirect instead, which is what Google asks for when a
 * parameter must not be indexed. Old `?tab=` links keep working by moving the
 * tab into the fragment, where it is client state and crawlers ignore it.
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

    // Same shape as the canonical link: the root keeps its slash, every other
    // path loses one, so the redirect lands in a single hop.
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const tab = parseGeneratorTab(url.searchParams.get("tab"));

    return new Response(null, {
      status: 301,
      headers: { location: `${path}${tab ? `#${tab}` : ""}` },
    });
  },
);

export const startInstance = createStart(() => ({
  requestMiddleware: [canonicalQueryStrings],
}));
