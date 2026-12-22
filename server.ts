import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { serviceCategories } from "./content/services";
import { projects } from "./content/ownerData";
import { contactFormSchema } from "./src/lib/validation";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "64kb" }));

  // Contact form API route: validates via Zod and sends via Resend API key from .env
  app.post("/api/contact", async (req, res) => {
    const parsed = contactFormSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid inquiry details.",
      });
    }

    const resendKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "inquiries@unitedcore-contracting.example";
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || "UNITED CORE Website <onboarding@resend.dev>";

    if (!resendKey) {
      return res.status(503).json({
        ok: false,
        error:
          "Email delivery is not configured yet. Please configure RESEND_API_KEY in the server environment to enable live inquiry emails.",
      });
    }

    const data = parsed.data;
    const selectedCategory =
      serviceCategories.find((s) => s.slug === data.service)?.title ?? "General Contracting / Multiple Divisions";

    const textBody = [
      "New Project Inquiry — UNITED CORE",
      "----------------------------------------",
      `Name: ${data.name}`,
      `Company: ${data.company || "Not provided"}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Service Division: ${selectedCategory}`,
      "",
      "Message:",
      data.message,
    ].join("\n");

    try {
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: data.email,
          subject: `[UNITED CORE Quote Request] ${selectedCategory} — ${data.name}`,
          text: textBody,
        }),
      });

      if (!emailResponse.ok) {
        const errPayload = await emailResponse.text().catch(() => "");
        console.error("Email provider returned non-OK status:", emailResponse.status, errPayload);
        return res.status(502).json({
          ok: false,
          error: "The email provider rejected the delivery request. Please verify sender and recipient configuration.",
        });
      }

      const result = (await emailResponse.json().catch(() => ({}))) as { id?: string };
      return res.status(200).json({ ok: true, id: result.id ?? null });
    } catch (err) {
      console.error("Error calling email provider:", err);
      return res.status(502).json({
        ok: false,
        error: "Unable to reach the email delivery service. Please try again shortly.",
      });
    }
  });

  // Dynamic robots.txt
  app.get("/robots.txt", (req, res) => {
    const baseUrl =
      process.env.APP_URL?.replace(/\/$/, "") || `${req.protocol}://${req.get("host")}`;
    res.type("text/plain").send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  // Dynamic sitemap.xml
  app.get("/sitemap.xml", (req, res) => {
    const baseUrl =
      process.env.APP_URL?.replace(/\/$/, "") || `${req.protocol}://${req.get("host")}`;
    const staticRoutes = ["/", "/about", "/services", "/projects", "/contact"];
    const serviceRoutes = serviceCategories.map((s) => `/services/${s.slug}`);
    const projectRoutes = projects.map((p) => `/projects/${p.slug}`);
    const urls = [...staticRoutes, ...serviceRoutes, ...projectRoutes]
      .map(
        (route) =>
          `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <changefreq>monthly</changefreq>\n  </url>`
      )
      .join("\n");

    res
      .type("application/xml")
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
      );
  });

  // Fast browser caching for static logos and photography across all devices
  app.use(
    "/brand",
    express.static(path.resolve(__dirname, "public/brand"), { maxAge: "30d", immutable: true })
  );
  app.use(
    "/src/assets",
    express.static(path.resolve(__dirname, "src/assets"), { maxAge: "30d", immutable: true })
  );

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(
      "/assets",
      express.static(path.join(distDir, "assets"), { maxAge: "365d", immutable: true })
    );
    app.use(express.static(distDir, { maxAge: "1d" }));
    app.get("/{*splat}", (_req, res) => {
      const indexPath = path.join(distDir, "index.html");
      if (fs.existsSync(indexPath)) {
        res.setHeader("Cache-Control", "no-cache");
        return res.sendFile(indexPath);
      }
      return res.status(404).send("Build output missing. Run npm run build.");
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`UNITED CORE server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
