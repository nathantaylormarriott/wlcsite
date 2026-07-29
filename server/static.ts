import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { injectRouteMeta } from "./seo";

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  app.use(express.static(distPath));

  // fall through to index.html if the file doesn't exist, injecting
  // per-route SEO/share-image meta tags for crawlers that don't run JS
  app.use("*", (req, res) => {
    const html = fs.readFileSync(path.resolve(distPath, "index.html"), "utf-8");
    res.status(200).set({ "Content-Type": "text/html" }).end(injectRouteMeta(html, req.originalUrl));
  });
}
