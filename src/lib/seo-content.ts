export const FAQ_ITEMS = [
  {
    question: "What is favcn?",
    answer:
      "favcn is a free favicon generator that runs in your browser. Start with an image, emoji, text, shape or gradient, and it builds favicon.ico, the png sizes, an apple touch icon, android icons and a web manifest. No account, no upload, no server.",
  },
  {
    question: "What is a favicon generator?",
    answer:
      "A favicon generator turns a logo, emoji or short text into the icon files browsers and phones request. favcn builds favicon.ico, the png sizes, an apple touch icon, android icons and site.webmanifest in one download.",
  },
  {
    question: "Is favcn free to use?",
    answer:
      "Yes. favcn is free, needs no account and has no download limit. Every icon renders in your browser, so there is no server cost to pass on.",
  },
  {
    question: "Do my images get uploaded to a server?",
    answer:
      "No. favcn draws every icon on a canvas inside your browser, so your image stays on your device.",
  },
  {
    question: "Can I make a favicon from an emoji?",
    answer:
      "Yes. Open the emoji tab, choose one and download. favcn renders it into the ICO and every png size in the bundle, up to the 512px android icon.",
  },
  {
    question: "Can I make a favicon from text?",
    answer:
      "Yes. Open the text tab and type one to three characters, then pick a font, weight and colour. Leave the background off to keep the icon transparent. Fonts include Geist Sans, Geist Mono, Geist Pixel, system UI, Arial, Georgia, Times New Roman and Courier New.",
  },
  {
    question: "Which files does the favicon bundle include?",
    answer:
      "The zip contains favicon.ico with 16, 32 and 48px frames, favicon-16x16.png, favicon-32x32.png, favicon-48x48.png, a 180px apple touch icon, 192px and 512px android icons, and site.webmanifest. You can also untick the bundle and download favicon.ico alone.",
  },
  {
    question: "What size should a favicon be?",
    answer:
      "Browsers use 16x16 and 32x32 pixel icons, and 48x48 covers shortcuts and taskbar icons. favcn also exports a 180x180 apple touch icon, 192x192 and 512x512 android icons, and a web manifest with the android sizes.",
  },
  {
    question: "How do I add a favicon to Next.js, Vite, Astro or plain HTML?",
    answer:
      "Download the zip, put the files in your public folder, then paste the link tags favcn prints into the head of your page or layout. The tags are plain HTML, so they work in Next.js, Vite, Astro, Svelte, React and any other framework.",
  },
  {
    question: "Does favcn work with shadcn/ui?",
    answer:
      "Yes. favcn prints a shadcn CLI command that installs a React Favicon component for your project. Run it in a shadcn/ui project, or copy the HTML link tags if you prefer.",
  },
  {
    question: "Is favcn open source?",
    answer:
      "Yes. The source code is on GitHub at github.com/atybdot/favcn. The site is built by atyb.",
  },
  {
    question: "Is favcn the same as other tools with a similar name?",
    answer:
      "No. favcn is the favicon generator at atyb.dev/favcn, built by atyb. It is not affiliated with any other product or channel that uses a similar name.",
  },
] as const;

export const FAVICON_SIZES = [
  { file: "favicon.ico", size: "16, 32 and 48px", use: "Browser tabs, bookmarks and shortcuts" },
  { file: "favicon-16x16.png", size: "16px", use: "Browser tabs" },
  { file: "favicon-32x32.png", size: "32px", use: "High density tabs and taskbars" },
  { file: "favicon-48x48.png", size: "48px", use: "Google search results and shortcuts" },
  { file: "apple-touch-icon.png", size: "180px", use: "iOS home screen" },
  { file: "android-chrome-192x192.png", size: "192px", use: "Android home screen and manifest" },
  { file: "android-chrome-512x512.png", size: "512px", use: "Android splash screen and manifest" },
  { file: "site.webmanifest", size: "JSON", use: "Android and PWA metadata" },
] as const;

export const HOW_TO_STEPS = [
  {
    name: "Choose a source",
    text: "Drop an image, pick an emoji, type a few letters, or start from a shape or gradient. The browser tab shows the result live.",
  },
  {
    name: "Download the icons",
    text: "Take the zip with the ICO, the png sizes, the apple touch and android icons, and the manifest. Or untick the bundle and download the ICO alone.",
  },
  {
    name: "Add the files to your project",
    text: "Unzip the icons into your public folder, then paste the link tags favcn prints into your site head. The tags work in Next.js, Vite, Astro, Svelte and plain HTML.",
  },
  {
    name: "Or run the shadcn CLI",
    text: "In a shadcn/ui project, run the printed command instead. It installs a React Favicon component that renders the tags for you.",
  },
] as const;

export const FEATURES = [
  {
    title: "image to favicon",
    text: "Drop a png, jpg, svg or webp. favcn keeps transparency on the way down to 16px.",
  },
  {
    title: "emoji favicon",
    text: "Pick any emoji and it renders at every size, ICO and 512px android icon included.",
  },
  {
    title: "text favicon",
    text: "Type one to three characters, choose a font and weight, and pick the glyph colour. Leave the background off and the icon stays transparent. Fonts include Geist Sans, Geist Mono and Geist Pixel.",
  },
  {
    title: "shapes and gradients",
    text: "Start from a geometric shape or a gradient when you have no logo yet.",
  },
  {
    title: "one complete bundle",
    text: "Get favicon.ico with 16, 32 and 48px frames, matching pngs, a 180px apple touch icon, android icons at 192 and 512px, and site.webmanifest in one zip.",
  },
  {
    title: "nothing leaves your device",
    text: "Rendering happens on canvas, on your machine. No file touches a server, and there is no account to create.",
  },
] as const;
