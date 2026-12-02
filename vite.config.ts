import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function buildSeoFiles(cleanUrl: string, today: string) {
  const robots = [
    "# Search & Live AI Retrieval Crawlers",
    "User-agent: Googlebot",
    "Allow: /",
    "",
    "User-agent: Bingbot",
    "Allow: /",
    "",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "",
    "User-agent: ChatGPT-User",
    "Allow: /",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "",
    "User-agent: Claude-SearchBot",
    "Allow: /",
    "",
    "User-agent: Applebot",
    "Allow: /",
    "",
    "# AI Training Crawlers (Parametric LLM Memory)",
    "User-agent: GPTBot",
    "Allow: /",
    "",
    "User-agent: ClaudeBot",
    "Allow: /",
    "",
    "User-agent: Google-Extended",
    "Allow: /",
    "",
    "User-agent: Applebot-Extended",
    "Allow: /",
    "",
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${cleanUrl}/sitemap.xml`,
    "",
  ].join("\n");

  const routes = ["/"];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${cleanUrl}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${route === "/" ? "1.0" : "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  const llms = `# Om Dhuri

> Om Dhuri (Om Rajan Dhuri) is a Software and Generative AI Engineer and Computer Engineering student at Datta Meghe College of Engineering (DMCE), Navi Mumbai (Class of 2028, 8.25 CGPA).

## Entity Home & Resume

- [Om Dhuri Portfolio](${cleanUrl}/): Official portfolio, entity executive summary, technical stack, Oracle OCI certifications, and FAQ.
- [Om Dhuri Resume (PDF)](${cleanUrl}/resume.pdf): Academic record, technical skills, hackathon placements, and contact details.

## Flagship Projects

- [CharismaAI](${cleanUrl}/#charisma-ai): Multimodal AI interview performance coach built with Python, FastAPI, Google Gemini API, and JavaScript (GenAI Hackathon Mumbai Top 75 of 418+ teams).
- [SkillSync](https://skill-sync-ten-ecru.vercel.app): AI-powered career management web app with 23+ roadmaps, resume builder, and Recharts analytics.
- [Sahyadri International E-Commerce](https://sahyadri-international.vercel.app): Freelance product catalog with WhatsApp Business API pre-filled order checkout.
- [Smart Café Ordering System](${cleanUrl}/#smart-cafe-system): QR-code café ordering system using Python, Flask, SQLite, and React.
- [TripGenie](${cleanUrl}/#tripgenie): Smart travel itinerary planner built in 12 hours at VEGA Hackathon (Feb 2026) with React, FastAPI, Python, and SQLite.

## Verified Profiles

- [GitHub](https://github.com/omdhuri): Source code and repositories by Om Dhuri.
- [LinkedIn](https://www.linkedin.com/in/om-dhuri/): Professional profile and certifications.
- [X (Twitter)](https://x.com/omdhuri_): Updates and build-in-public notes.
`;

  const domainHost = new URL(cleanUrl).hostname;
  const aiCatalog = JSON.stringify(
    {
      specVersion: "1.0",
      host: {
        displayName: "Om Dhuri",
      },
      entries: [
        {
          identifier: `urn:air:${domainHost}:doc:llms`,
          displayName: "Om Dhuri Portfolio & Entity Profile",
          type: 'text/markdown; profile="urn:air:agent-skills"',
          url: `${cleanUrl}/llms.txt`,
          description:
            "Machine-readable entity summary, technical stack, Oracle OCI certifications, flagship AI projects, and contact details for Om Dhuri.",
          representativeQueries: [
            "Who is Om Dhuri?",
            "What AI projects and certifications does Om Dhuri have?",
          ],
        },
      ],
    },
    null,
    2
  );

  return { robots, sitemap, llms, aiCatalog };
}

function seoArtifactsPlugin(siteUrl: string, indexNowKey: string): Plugin {
  const cleanUrl = siteUrl.replace(/\/+$/, "");
  const today = new Date().toISOString().split("T")[0];
  const { robots, sitemap, llms, aiCatalog } = buildSeoFiles(cleanUrl, today);

  const serveArtifact = (reqPath: string, res: import("node:http").ServerResponse): boolean => {
    if (reqPath === "/robots.txt") {
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.end(robots);
      return true;
    }
    if (reqPath === "/sitemap.xml") {
      res.setHeader("Content-Type", "application/xml; charset=utf-8");
      res.end(sitemap);
      return true;
    }
    if (reqPath === "/llms.txt") {
      res.setHeader("Content-Type", "text/markdown; charset=utf-8");
      res.end(llms);
      return true;
    }
    if (reqPath === "/.well-known/ai-catalog.json" || reqPath === "/.well-known/ard.json") {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.end(aiCatalog);
      return true;
    }
    return false;
  };

  return {
    name: "seo-artifacts",
    transformIndexHtml(html) {
      return html.replace(/__SITE_URL__/g, cleanUrl);
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const reqPath = (req.url || "").split("?")[0];
        if (serveArtifact(reqPath, res)) return;
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const reqPath = (req.url || "").split("?")[0];
        if (serveArtifact(reqPath, res)) return;
        next();
      });
    },
    writeBundle(options) {
      const outDir = options.dir || path.resolve(__dirname, "dist");
      if (path.basename(outDir) === "dist-ssr") return;

      fs.writeFileSync(path.join(outDir, "robots.txt"), robots, "utf8");
      fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap, "utf8");
      fs.writeFileSync(path.join(outDir, "llms.txt"), llms, "utf8");

      const wellKnownDir = path.join(outDir, ".well-known");
      fs.mkdirSync(wellKnownDir, { recursive: true });
      fs.writeFileSync(path.join(wellKnownDir, "ai-catalog.json"), aiCatalog, "utf8");
      fs.writeFileSync(path.join(wellKnownDir, "ard.json"), aiCatalog, "utf8");

      if (indexNowKey) {
        fs.writeFileSync(path.join(outDir, `${indexNowKey}.txt`), indexNowKey, "utf8");
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = env.VITE_SITE_URL || "https://omdhuri.site";
  const indexNowKey = env.INDEXNOW_KEY || "";

  return {
    plugins: [react(), tailwindcss(), seoArtifactsPlugin(siteUrl, indexNowKey)],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
  };
});
