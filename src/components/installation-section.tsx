import { SITE_URL } from "@/lib/site";
import { CodeBlockCommand, convertNpmCommand } from "./code-block-command";
import { CodeBlock } from "./code-block";

const REGISTRY_BASE = `${SITE_URL}/registry`;

const HTML_CODE_BUNDLE = `<link rel="icon" href="/favicon.ico" sizes="48x48" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />`;

const HTML_CODE_ICO = `<link rel="icon" href="/favicon.ico" sizes="48x48" />`;

export function InstallationSection({ isBundle }: { isBundle: boolean }) {
  const htmlCode = isBundle ? HTML_CODE_BUNDLE : HTML_CODE_ICO;
  const registryUrl = `${REGISTRY_BASE}/${isBundle ? "favicon-bundle" : "favicon-ico"}.json`;
  const shadcnCommand = `npx shadcn@latest add ${registryUrl}`;

  return (
    <details className="border-t border-border pt-6">
      <summary className="cursor-pointer list-none text-sm [&::-webkit-details-marker]:hidden">
        install
      </summary>
      <div className="mt-4 flex flex-col gap-4">
        <CodeBlockCommand {...convertNpmCommand(shadcnCommand)} />
        <CodeBlock code={htmlCode} lang="html" />
      </div>
    </details>
  );
}
