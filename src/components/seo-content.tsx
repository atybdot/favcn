import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { FAQ_ITEMS, FAVICON_SIZES, FEATURES, HOW_TO_STEPS } from "@/lib/seo-content";
import { SITE_UPDATED, SITE_UPDATED_DISPLAY } from "@/lib/site";

const TAB_LINKS = [
  { tab: "image", label: "image to favicon" },
  { tab: "emoji", label: "emoji favicon" },
  { tab: "text", label: "text favicon" },
  { tab: "shapes", label: "shape favicon" },
  { tab: "gradient", label: "gradient favicon" },
] as const;

export function SeoContent({ collapsed = false }: { collapsed?: boolean }) {
  const [isOpen, setIsOpen] = useState(!collapsed);

  // Collapse while the installation steps take over the page, expand again
  // once they are gone. The content stays in the DOM either way.
  useEffect(() => {
    setIsOpen(!collapsed);
  }, [collapsed]);

  return (
    <section className="mt-20 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
      <details
        className="group/guide"
        open={isOpen}
        onToggle={(event) => setIsOpen(event.currentTarget.open)}
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <span className="text-sm text-foreground">favicon guide</span>
          <span
            aria-hidden="true"
            className="font-mono text-xs text-muted-foreground transition-transform group-open/guide:rotate-45"
          >
            +
          </span>
        </summary>

        <div className="space-y-14 pt-12">
          <div id="about" className="space-y-3">
            <h2 className="text-lg text-foreground">about favcn</h2>
            <p>
              favcn is a free favicon maker. It turns a logo, photo, emoji, a couple of letters, a
              shape, or a gradient into every icon file a browser or phone asks for. Everything runs
              on canvas inside this tab, so the source file never leaves your device. If all you
              have is a png, the same page works as a png to ico converter.
            </p>
            <p>
              The zip is plain icon files, so it works in any framework. favcn prints the exact
              snippet for Next.js App Router, Vite, Astro, and plain HTML, and a shadcn CLI command
              that installs a Favicon component. If the ICO is all you need, untick the bundle and
              take the single file.
            </p>
            <nav
              aria-label="Favicon types"
              className="flex flex-wrap gap-x-4 gap-y-2 pt-1 font-mono text-[11px]"
            >
              {TAB_LINKS.map((link) => (
                <Link
                  key={link.tab}
                  to="/"
                  search={{ tab: link.tab }}
                  className="underline underline-offset-4 transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <p className="pt-1 font-mono text-[11px]">
              Last updated <time dateTime={SITE_UPDATED}>{SITE_UPDATED_DISPLAY}</time>
            </p>
          </div>

          <div id="sizes" className="space-y-4">
            <h2 className="text-lg text-foreground">favicon sizes and files</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-border text-foreground">
                    <th className="py-2 pr-4 font-normal">file</th>
                    <th className="py-2 pr-4 font-normal">size</th>
                    <th className="py-2 font-normal">use</th>
                  </tr>
                </thead>
                <tbody>
                  {FAVICON_SIZES.map((row) => (
                    <tr key={row.file} className="border-b border-border">
                      <td className="py-2 pr-4 font-mono text-[11px] text-foreground">
                        {row.file}
                      </td>
                      <td className="py-2 pr-4 whitespace-nowrap">{row.size}</td>
                      <td className="py-2">{row.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div id="how-to" className="space-y-4">
            <h2 className="text-lg text-foreground">how to create a favicon in four steps</h2>
            <ol className="space-y-3">
              {HOW_TO_STEPS.map((step, index) => (
                <li key={step.name} className="flex gap-3">
                  <span className="mt-0.5 font-mono text-[10px] text-muted-foreground/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="text-foreground">{step.name}.</span> {step.text}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div id="features" className="space-y-4">
            <h2 className="text-lg text-foreground">what you get</h2>
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {FEATURES.map((feature) => (
                <div key={feature.title} className="space-y-1">
                  <dt className="text-foreground">{feature.title}</dt>
                  <dd className="text-xs leading-relaxed">{feature.text}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div id="faq" className="space-y-4">
            <h2 className="text-lg text-foreground">favicon generator faq</h2>
            <div className="divide-y divide-border border-y border-border">
              {FAQ_ITEMS.map((item) => (
                <details key={item.question} className="group py-3">
                  <summary className="cursor-pointer list-none text-foreground [&::-webkit-details-marker]:hidden">
                    <span className="flex items-start justify-between gap-4">
                      {item.question}
                      <span
                        aria-hidden="true"
                        className="text-muted-foreground transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-2 pr-6 text-xs leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </details>
    </section>
  );
}
