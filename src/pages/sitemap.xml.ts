import type { APIRoute } from "astro";
import { site } from "../data/site";

const ROUTES = [
  { path: "", priority: "1.0", changefreq: "weekly" },
  { path: "services", priority: "0.9", changefreq: "monthly" },
  { path: "about", priority: "0.8", changefreq: "monthly" },
  { path: "contact", priority: "0.8", changefreq: "monthly" },
  { path: "faq", priority: "0.7", changefreq: "monthly" },
  { path: "assessment", priority: "0.7", changefreq: "monthly" },
  { path: "crisis-help", priority: "0.6", changefreq: "monthly" },
  { path: "privacy", priority: "0.3", changefreq: "yearly" },
  { path: "accessibility", priority: "0.3", changefreq: "yearly" },
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split("T")[0];
  const baseURL = site.url.replace(/\/$/, "");

  const sitemapXML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (r) => `  <url>
    <loc>${baseURL}/${r.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
).join("\n")}
</urlset>`;

  return new Response(sitemapXML, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
};
