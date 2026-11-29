import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import { defineConfig, envField } from "astro/config";
import { readdirSync } from "node:fs";

/**
 * Paths under /en/ that only repeat a page from the root URL: posts and
 * offers with no file in the `en/` subfolder. These pages point to the
 * original with a canonical link, so they stay out of the sitemap. This also
 * stops the sitemap from pairing them with the original as hreflang
 * alternates.
 */
function untranslatedEnglishPaths(collection, urlPrefix) {
  const dir = new URL(`./src/content/${collection}/`, import.meta.url);
  const slugs = (path) =>
    readdirSync(path, { withFileTypes: true })
      .filter((entry) => entry.isFile() && /\.mdx?$/.test(entry.name))
      .map((entry) => entry.name.replace(/\.mdx?$/, ""));
  let translated = [];
  try {
    translated = slugs(new URL("./en/", dir));
  } catch {
    // No translations yet.
  }
  return slugs(dir)
    .filter((slug) => !translated.includes(slug))
    .map((slug) => `/en/${urlPrefix}/${slug}/`);
}

const sitemapExcludedPaths = new Set([
  ...untranslatedEnglishPaths("blog", "blog"),
  ...untranslatedEnglishPaths("offers", "offers"),
]);

// https://astro.build/config
export default defineConfig({
  site: "https://michalinqa.dev/",
  // Polish stays at the root URLs. English lives under /en/.
  i18n: {
    locales: ["pl", "en"],
    defaultLocale: "pl",
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    mdx(),
    icon(),
    sitemap({
      filter: (page) => !sitemapExcludedPaths.has(new URL(page).pathname),
      i18n: {
        defaultLocale: "pl",
        locales: { pl: "pl-PL", en: "en-US" },
      },
    }),
  ],
  image: {
    responsiveStyles: true,
  },
  devToolbar: {
    placement: "bottom-right",
  },
  vite: {
    plugins: [tailwindcss()],
  },
  env: {
    schema: {
      PUBLIC_MIXPANEL_TOKEN: envField.string({
        context: "client",
        access: "public",
      }),
    },
  },
});
