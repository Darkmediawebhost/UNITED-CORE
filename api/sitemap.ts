import process from "node:process";
import { serviceCategories } from "../content/services.js";
import { projects } from "../content/ownerData.js";

function resolveBaseUrl(request: Request): string {
  const envUrl = process.env.APP_URL?.trim().replace(/\/$/, "");
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    return envUrl;
  }
  const forwardedHost = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (forwardedHost) {
    const forwardedProto = request.headers.get("x-forwarded-proto") || "https";
    return `${forwardedProto}://${forwardedHost}`;
  }
  return new URL(request.url).origin;
}

export function GET(request: Request): Response {
  const baseUrl = resolveBaseUrl(request);
  const staticRoutes = ["/", "/about", "/services", "/projects", "/contact"];
  const serviceRoutes = serviceCategories.map((s) => `/services/${s.slug}`);
  const projectRoutes = projects.map((p) => `/projects/${p.slug}`);
  const urls = [...staticRoutes, ...serviceRoutes, ...projectRoutes]
    .map(
      (route) =>
        `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <changefreq>monthly</changefreq>\n  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
  return new Response(xml, {
    status: 200,
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
