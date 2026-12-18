import { defineConfig } from "astro/config";
import netlify from "@astrojs/netlify";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import { rehypePlainMath } from "./src/lib/plain-math.mjs";
import { isLegacyRedirect, legacyRedirects } from "./scripts/legacy-redirects.mjs";

function walk(node, visit) {
  visit(node);
  if (Array.isArray(node?.children)) {
    for (const child of node.children) walk(child, visit);
  }
}

function rehypeExternalLinks() {
  return (tree) => {
    walk(tree, (node) => {
      if (node.tagName !== "a") return;
      const href = node.properties?.href;
      if (typeof href !== "string") return;
      if (href.startsWith("#") || href.startsWith("/") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }
      try {
        const url = new URL(href, "https://abiaryan.com");
        if (url.origin === "https://abiaryan.com") return;
        if (url.protocol !== "http:" && url.protocol !== "https:") return;
      } catch {
        return;
      }
      node.properties = node.properties ?? {};
      node.properties.target = "_blank";
      const rel = new Set(String(node.properties.rel ?? "").split(/\s+/).filter(Boolean));
      rel.add("noopener");
      rel.add("noreferrer");
      node.properties.rel = [...rel].join(" ");
    });
  };
}

export default defineConfig({
  site: "https://abiaryan.com",
  trailingSlash: "always",
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [
      rehypeRaw,
      [rehypeKatex, { throwOnError: false, strict: "ignore" }],
      rehypePlainMath,
      rehypeExternalLinks,
    ],
  },
  build: {
    assets: "site",
  },
  adapter: process.env.ASTRO_LOCAL ? undefined : netlify(),
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !pathname.includes("/404") && !pathname.includes("/advisory/thanks") && !isLegacyRedirect(pathname);
      },
      customPages: ["https://abiaryan.com/llms.txt", "https://abiaryan.com/llms-full.txt"],
      serialize(item) {
        const path = new URL(item.url).pathname;
        const top =
          path === "/" ||
          path === "/about/" ||
          path === "/courses/" ||
          path === "/books/" ||
          path === "/writing/" ||
          path === "/code/" ||
          path === "/speaking/" ||
          path === "/conferences/" ||
          path === "/sitemap/";
        const investigation = path.startsWith("/writing/") && path !== "/writing/";
        return {
          ...item,
          lastmod: new Date().toISOString(),
          changefreq: investigation ? "weekly" : "daily",
          priority: top ? 1 : investigation ? 0.9 : path.includes("/advisory") || path.includes("/speaking") ? 0.8 : 0.6,
        };
      },
    }),
  ],
  redirects: {
    ...Object.fromEntries(legacyRedirects),
    "/advisory/gpu": "/advisory/retainer/",
    "/advisory/agents": "/advisory/retainer/",
  },
});
