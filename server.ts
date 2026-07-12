import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { LOCATIONS } from "./src/lib/locations";
import { getSEOData } from "./src/lib/seo";
import React from "react";
import { renderToString } from "react-dom/server";
import App from "./src/App";

// Bulletproof search engine index booster helper (Inject static tags, titles, desc, schema on server-load)
function injectMetadata(html: string, urlPath: string): string {
  const seo = getSEOData(urlPath);
  let modified = html;
  
  // Render the React application to static HTML on the server
  let appHtml = "";
  try {
    const cleanPath = urlPath.split("?")[0].split("#")[0];
    appHtml = renderToString(React.createElement(App, { initialPath: cleanPath }));
  } catch (err) {
    console.error("SSR rendering error for path:", urlPath, err);
  }

  // Inject the rendered React markup into the #root div
  if (modified.includes('<div id="root"></div>')) {
    modified = modified.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  } else if (/<div\s+id="root"[^>]*><\/div>/i.test(modified)) {
    modified = modified.replace(/<div\s+id="root"[^>]*><\/div>/i, `<div id="root">${appHtml}</div>`);
  }

  // Replace title safely
  if (/<title>[^]*?<\/title>/i.test(modified)) {
    modified = modified.replace(/<title>[^]*?<\/title>/i, `<title>${seo.title}</title>`);
  } else {
    modified = modified.replace(/<\/head>/i, `  <title>${seo.title}</title>\n</head>`);
  }
  
  // Replace description safely
  if (/<meta\s+name="description"\s+content="[^]*?"\s*\/?>/i.test(modified)) {
    modified = modified.replace(/<meta\s+name="description"\s+content="[^]*?"\s*\/?>/i, `<meta name="description" content="${seo.description}" />`);
  } else {
    modified = modified.replace(/<\/head>/i, `  <meta name="description" content="${seo.description}" />\n</head>`);
  }
  
  // Replace keywords safely
  if (/<meta\s+name="keywords"\s+content="[^]*?"\s*\/?>/i.test(modified)) {
    modified = modified.replace(/<meta\s+name="keywords"\s+content="[^]*?"\s*\/?>/i, `<meta name="keywords" content="${seo.keywords}" />`);
  } else {
    modified = modified.replace(/<\/head>/i, `  <meta name="keywords" content="${seo.keywords}" />\n</head>`);
  }
  
  // Replace canonical URL safely
  if (/<link\s+rel="canonical"\s+href="[^]*?"\s*\/?>/i.test(modified)) {
    modified = modified.replace(/<link\s+rel="canonical"\s+href="[^]*?"\s*\/?>/i, `<link rel="canonical" href="${seo.canonicalUrl}" />`);
  } else {
    modified = modified.replace(/<\/head>/i, `  <link rel="canonical" href="${seo.canonicalUrl}" />\n</head>`);
  }
  
  // Replace OpenGraph Title safely
  if (/<meta\s+property="og:title"\s+content="[^]*?"\s*\/?>/i.test(modified)) {
    modified = modified.replace(/<meta\s+property="og:title"\s+content="[^]*?"\s*\/?>/i, `<meta property="og:title" content="${seo.title}" />`);
  } else {
    modified = modified.replace(/<\/head>/i, `  <meta property="og:title" content="${seo.title}" />\n</head>`);
  }
  
  // Replace OpenGraph Description safely
  if (/<meta\s+property="og:description"\s+content="[^]*?"\s*\/?>/i.test(modified)) {
    modified = modified.replace(/<meta\s+property="og:description"\s+content="[^]*?"\s*\/?>/i, `<meta property="og:description" content="${seo.description}" />`);
  } else {
    modified = modified.replace(/<\/head>/i, `  <meta property="og:description" content="${seo.description}" />\n</head>`);
  }
  
  // Replace OpenGraph URL safely
  if (/<meta\s+property="og:url"\s+content="[^]*?"\s*\/?>/i.test(modified)) {
    modified = modified.replace(/<meta\s+property="og:url"\s+content="[^]*?"\s*\/?>/i, `<meta property="og:url" content="${seo.canonicalUrl}" />`);
  } else {
    modified = modified.replace(/<\/head>/i, `  <meta property="og:url" content="${seo.canonicalUrl}" />\n</head>`);
  }
  
  // Inject JSON-LD Schema block and initial path state right before the closing head
  const schemaScript = `  <script id="jsonld-schema" type="application/ld+json">\n  ${JSON.stringify(seo.schema, null, 2)}\n  </script>\n  <script>window.__INITIAL_PATH__ = ${JSON.stringify(urlPath.split("?")[0].split("#")[0])};</script>\n</head>`;
  modified = modified.replace(/<\/head>/i, schemaScript);
  
  return modified;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Trust proxy so Express correctly detects original protocol/security on cloud environments
  app.set("trust proxy", true);

  // Canonical Host and Protocol Redirection for Production SEO
  app.use((req, res, next) => {
    const host = req.headers.host || "";
    const isWww = host.startsWith("www.619.me");
    const isHttp = req.protocol === "http" || req.headers["x-forwarded-proto"] === "http";

    if (isWww || (host === "619.me" && isHttp)) {
      // Redirect 301 to the secure non-www canonical domain
      return res.redirect(301, `https://619.me${req.originalUrl}`);
    }
    next();
  });

  // Web Crawler SEO: Dynamic Sitemap route
  app.get("/sitemap.xml", (req, res) => {
    res.header("Content-Type", "application/xml");
    const today = new Date().toISOString().split('T')[0];
    
    // Dynamically build sitemap entries for all premium 619 regional locations
    const urlsXml = Object.keys(LOCATIONS)
      .map((slug) => {
        return `  <url>
    <loc>https://619.me/${slug}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`;
      })
      .join("\n");

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://619.me/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
${urlsXml}
</urlset>`;
    res.send(sitemapXml);
  });

  // Web Crawler SEO: Dynamic robots.txt route
  app.get("/robots.txt", (req, res) => {
    res.header("Content-Type", "text/plain");
    res.send(`User-agent: *\nAllow: /\nSitemap: https://619.me/sitemap.xml`);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom",
    });
    app.use(vite.middlewares);

    // Dynamic fallback for SPA routing in development to prevent 404 on direct loads
    app.get("*", async (req, res, next) => {
      const url = req.originalUrl;
      if (url.startsWith("/api") || url.includes(".")) {
        return next();
      }
      try {
        let template = fs.readFileSync(path.resolve(process.cwd(), "index.html"), "utf-8");
        template = await vite.transformIndexHtml(url, template);
        const html = injectMetadata(template, url);
        res.status(200).set({ "Content-Type": "text/html" }).end(html);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    // Mount static items except main index.html to avoid bypassing injection rules
    app.use(express.static(distPath, { index: false }));

    // Memory-cached dynamic HTML injector
    let cachedIndex = "";
    try {
      cachedIndex = fs.readFileSync(path.join(distPath, "index.html"), "utf-8");
    } catch (e) {
      console.warn("Index HTML loading failed; will retry on request load.");
    }

    app.get('*', (req, res, next) => {
      const url = req.originalUrl;
      if (url.startsWith("/api") || url.includes(".")) {
        return next();
      }
      try {
        if (!cachedIndex) {
          cachedIndex = fs.readFileSync(path.join(distPath, "index.html"), "utf-8");
        }
        const html = injectMetadata(cachedIndex, url);
        res.status(200).set({ "Content-Type": "text/html" }).send(html);
      } catch (e) {
        console.error("Index injection error:", e);
        res.sendFile(path.join(distPath, 'index.html'));
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server launched on port ${PORT}`);
  });
}

startServer();
