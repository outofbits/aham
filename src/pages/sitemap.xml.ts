import type { APIRoute } from "astro";
import { site } from "../content/site";

const ROUTES = [
  { path: "", priority: "1.0", changefreq: "weekly" },
  { path: "privacy", priority: "0.5", changefreq: "monthly" },
  { path: "terms", priority: "0.5", changefreq: "monthly" },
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
