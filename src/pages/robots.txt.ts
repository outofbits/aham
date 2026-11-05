import type { APIRoute } from "astro";
import { site } from "../content/site";

export const GET: APIRoute = () => {
  const baseURL = site.url.replace(/\/$/, "");
  const robots = `# https://www.robotstxt.org/robotstxt.html
User-agent: *
Allow: /

Sitemap: ${baseURL}/sitemap.xml
`;

  return new Response(robots, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
};
