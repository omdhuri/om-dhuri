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

> Om Dhuri (Om Rajan Dhuri) is a 3rd-year Computer Engineering student at Datta Meghe College of Engineering (DMCE), Navi Mumbai (Class of 2028, 8.25 CGPA), building full-stack web apps and AI/ML products with React, Node.js, and FastAPI. Seeking Backend and Full-Stack internships.

## Portfolio & Resume

- [Om Dhuri Portfolio](${cleanUrl}/): Profile overview, technical skills, hackathon placements, Oracle OCI certifications, and FAQ.
- [Om Dhuri Resume (PDF)](${cleanUrl}/resume.pdf): Full academic record, skills matrix, project links, and contact details.

## Shipped Projects & Hackathons

- [FinShield](https://finsheild.vercel.app/): ML fraud intelligence platform with a 2,000-transaction audit queue and interactive sandbox; 1st Runner-Up (AI/ML Track) at QuantumHack Supernova 2.0 (Dec 2026). Repo: https://github.com/hmcommits/finsheild
- [CharismaAI](https://github.com/omdhuri/CharismaAI-ML-Mumbai): AI interview performance coach with in-browser video recording and FastAPI multimodal feedback endpoints (GenAI Hackathon Mumbai 2025 Grand Finalist — Top 75 of 418+ teams).
- [SkillSync](https://skill-sync-ten-ecru.vercel.app/): AI-powered career management platform with 23+ roadmaps, resume builder, and Recharts analytics. Repo: https://github.com/omdhuri/SkillSync
- [Event Decor Business Website (Shree Swami Samarth Events)](https://shreeswamisamarth-events.vercel.app/): Responsive freelance client website built with React and JavaScript, optimized for Google search ranking. Repo: https://github.com/omdhuri/Event-Management-SSS
- [Smart Café Ordering System](https://github.com/omdhuri/smart-table-order): QR-code table ordering workflow paired with Flask CRUD REST APIs, React UI, and a live kitchen dashboard.
- [TripGenie](https://github.com/omdhuri/Vega-Hackathon): Personalized travel itinerary planner built in 12 hours as Team Leader at VEGA Hackathon (Feb 2026) using React and FastAPI.

## Verified Profiles

- [GitHub](https://github.com/omdhuri): Open-source repositories and hackathon builds by Om Dhuri.
- [LinkedIn](https://www.linkedin.com/in/om-dhuri/): Education, experience, and Oracle Cloud certifications.
- [X (Twitter)](https://x.com/omdhuri_): Build-in-public updates and engineering notes.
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
          displayName: "Om Dhuri Portfolio & Developer Profile",
          type: 'text/markdown; profile="urn:air:agent-skills"',
          url: `${cleanUrl}/llms.txt`,
          description:
            "Machine-readable profile of Om Dhuri — Computer Engineering student at DMCE, Backend & Full-Stack projects (FinShield, CharismaAI, SkillSync), Oracle OCI certifications, and contact links.",
          representativeQueries: [
            "Who is Om Dhuri and what internships is he seeking?",
            "What projects and hackathon awards does Om Dhuri have?",
            "What is Om Dhuri's tech stack and Oracle certifications?",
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
