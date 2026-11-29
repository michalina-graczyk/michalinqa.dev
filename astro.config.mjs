import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import { defineConfig, envField } from "astro/config";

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
