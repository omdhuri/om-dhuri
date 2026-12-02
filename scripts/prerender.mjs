import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const distDir = path.resolve("dist");
const ssrDir = path.resolve("dist-ssr");
const indexPath = path.join(distDir, "index.html");
const serverEntryPath = path.join(ssrDir, "entry-server.js");

const { render } = await import(pathToFileURL(serverEntryPath).href);
const appHtml = render();

const template = fs.readFileSync(indexPath, "utf8");
if (!template.includes("<!--app-html-->")) {
  throw new Error("Missing <!--app-html--> placeholder in dist/index.html");
}

let prerenderedHtml = template.replace("<!--app-html-->", appHtml);

// Inline the main Vite CSS bundle into <head> to eliminate render-blocking CSS requests.
const cssLinkRegex = /<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/i;
const cssMatch = prerenderedHtml.match(cssLinkRegex);
if (cssMatch) {
  const cssRelPath = cssMatch[1].replace(/^\//, "");
  const cssFilePath = path.join(distDir, cssRelPath);
  if (fs.existsSync(cssFilePath)) {
    const cssContent = fs.readFileSync(cssFilePath, "utf8");
    prerenderedHtml = prerenderedHtml.replace(cssMatch[0], `<style>${cssContent}</style>`);
  }
}

fs.writeFileSync(indexPath, prerenderedHtml, "utf8");
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log("Prerendered dist/index.html with SSR markup and inlined critical CSS.");
