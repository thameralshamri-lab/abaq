import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { site } from "./src/site.config.ts";

export default defineConfig({
  site: site.url,
  trailingSlash: "always",
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/offline/"),
      i18n: { defaultLocale: "ar", locales: { ar: "ar-SA", en: "en" } },
    }),
  ],
});
