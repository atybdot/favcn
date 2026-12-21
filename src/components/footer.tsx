import { SOCIALS } from "@/lib/socials";

export default function Footer() {
  return (
    <footer className="mx-auto mt-16 max-w-xl px-6 py-4 text-center text-xs text-muted-foreground">
      <a
        href={SOCIALS.author.site}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-4"
      >
        atyb
      </a>
      <span> / </span>
      <a
        href={SOCIALS.site.github}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-4"
      >
        source
      </a>
    </footer>
  );
}
