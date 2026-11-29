import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPostsForLang } from "@lib/blog";
import { localizePath, useTranslations, type Lang } from "@i18n/utils";

/**
 * RSS feed for one language: `/rss.xml` (Polish site) and `/en/rss.xml`.
 *
 * The English feed lists only posts in English:
 * - translations link to their `/en/blog/` page,
 * - English originals link to their canonical URL (the root page or dev.to),
 *   not to the `/en/` copy.
 * Polish posts with no translation yet are left out.
 */
export async function buildRss(context: APIContext, lang: Lang) {
  const t = useTranslations(lang);
  const posts = await getPostsForLang(lang);
  const isDefaultLang = lang === "pl";

  return rss({
    title: t("blog.rssTitle"),
    description: t("blog.metaDescription"),
    site: context.site!,
    items: posts
      .filter(({ post }) => isDefaultLang || post.data.lang === lang)
      .map(({ post, slug, original }) => ({
        title: post.data.title,
        pubDate: post.data.date,
        description: post.data.excerpt,
        link:
          isDefaultLang || original
            ? localizePath(`/blog/${slug}/`, lang)
            : (post.data.canonicalUrl ?? `/blog/${slug}/`),
      })),
  });
}
