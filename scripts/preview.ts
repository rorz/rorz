import { join } from "node:path";
import readme from "../README.md" with { type: "text" };

const output = join(import.meta.dir, "..", "preview.html");
const body = Bun.markdown.html(readme);
await Bun.write(output, `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>GitHub profile README preview</title>
  <style>
    :root { color-scheme: light dark; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      color: #202020;
      background: #fff;
      font: 16px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    main {
      display: grid;
      grid-template-columns: minmax(24px, 1fr) minmax(0, 730px) minmax(24px, 1fr);
      padding-top: clamp(24px, 5vw, 64px);
    }
    main > * { grid-column: 2; }
    p { margin: 0 0 16px; }
    h3 { margin: 12px 0 8px; font-size: 1rem; }
    ul { margin: 0; padding-left: 1.15em; }
    li + li { margin-top: 4px; }
    img { max-width: 100%; height: auto; vertical-align: middle; }
    a { color: inherit; text-underline-offset: 2px; }
    a:has(picture) { text-decoration: none; }
    main > p[align="center"] {
      grid-column: 1 / -1;
      margin: clamp(12px, 2vw, 28px) 0 0;
      min-width: 0;
    }
    main > p[align="center"] picture,
    main > p[align="center"] img { display: block; width: 100%; }
    @media (prefers-color-scheme: dark) {
      body { color: #e6e6e6; background: #141414; }
    }
  </style>
</head>
<body>
  <main>${body}</main>
</body>
</html>
`);
console.log(output);
