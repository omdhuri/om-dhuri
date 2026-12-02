const siteUrl = (process.env.VITE_SITE_URL || "https://omdhuri.site").replace(/\/+$/, "");
const key = process.env.INDEXNOW_KEY;

if (!key) {
  console.error("Missing INDEXNOW_KEY environment variable.");
  process.exit(1);
}

const host = new URL(siteUrl).hostname;
const payload = {
  host,
  key,
  keyLocation: `${siteUrl}/${key}.txt`,
  urlList: [`${siteUrl}/`],
};

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response for ${host}: ${res.status} ${res.statusText}`);
if (!res.ok) process.exit(1);
