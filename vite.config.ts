import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { url as accountsUrl } from "./src/account/dexo-account-config.js";
import { PAGES, SITE } from "./src/data/pages";

// Same strict CSP as the rest of dexo.games. Lyrik talks to nothing off-origin
// except the Supabase project behind dexo.games accounts: fonts, icons and the song data are all served from the site itself.
const CSP =
  "default-src 'self'; " +
  "script-src 'self' 'unsafe-inline'; " +
  "style-src 'self' 'unsafe-inline'; " +
  "font-src 'self'; " +
  "img-src 'self' data:; " +
  `connect-src 'self' https://dexo.games ${accountsUrl}; ` +
  "base-uri 'self'; " +
  "form-action 'none'; " +
  "frame-ancestors 'none';";

function injectCspOnBuild(): Plugin {
  return {
    name: "inject-csp-on-build",
    apply: "build",
    transformIndexHtml(html) {
      return html.replace(
        "</title>",
        `</title>\n    <meta http-equiv="Content-Security-Policy" content="${CSP}">`,
      );
    },
  };
}

// GitHub Pages serves /abba from abba.html, so every page gets its own copy of the
// built index.html. Without one it still loads through 404.html, but as a "not
// found" that search engines and link previews ignore.
function pageFiles(): Plugin {
  return {
    name: "page-files",
    apply: "build",
    closeBundle() {
      const dist = resolve(__dirname, "dist");
      const index = resolve(dist, "index.html");
      if (!existsSync(index)) return;
      const html = readFileSync(index, "utf8");
      const swap = (page: string, tag: RegExp, value: string) => {
        if (!tag.test(page)) throw new Error(`Could not find ${tag} in the built HTML.`);
        return page.replace(tag, (_, before) => before + value);
      };
      const write = (file: string, page: string) => {
        mkdirSync(dirname(resolve(dist, file)), { recursive: true });
        writeFileSync(resolve(dist, file), page);
      };
      for (const { path, title, description, canonical, image, alt } of PAGES) {
        const url = SITE + canonical;
        let page = swap(html, /(<title>)[^<]*/, title);
        page = swap(page, /(<link rel="canonical" href=")[^"]*/, url);
        page = swap(page, /(<meta property="og:url" content=")[^"]*/, SITE + path);
        for (const tag of ["name=\"description", "property=\"og:description", "name=\"twitter:description"])
          page = swap(page, new RegExp(`(<meta ${tag}" content=")[^"]*`), description);
        for (const tag of ["property=\"og:title", "name=\"twitter:title"])
          page = swap(page, new RegExp(`(<meta ${tag}" content=")[^"]*`), title);
        for (const tag of ["property=\"og:image", "name=\"twitter:image"])
          page = swap(page, new RegExp(`(<meta ${tag}" content=")[^"]*`), SITE + image);
        page = swap(page, /(<meta property="og:image:alt" content=")[^"]*/, alt);
        page = page.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
        page = swap(page, /(<noscript>\s*<h1>)[^<]*/, title);
        page = swap(page, /(<noscript>\s*<h1>[^<]*<\/h1>\s*<p>)[^<]*/, description);
        write(`${path.slice(1)}.html`, page);
        // A catalogue is a folder too, so /abba/ needs a page as well as /abba.
        if (path === canonical && !path.endsWith("/daily")) write(`${path.slice(1)}/index.html`, page);
      }
      const urls = ["/", ...PAGES.filter((p) => p.path === p.canonical).map((p) => p.path)];
      write(
        "sitemap.xml",
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`,
      );
      copyFileSync(index, resolve(dist, "404.html"));
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [react(), injectCspOnBuild(), pageFiles()],
  build: {
    rollupOptions: {
      output: {
        // Keep the song payload out of the JS bundle graph; it is fetched.
        manualChunks: { motion: ["framer-motion"] },
      },
    },
  },
});
