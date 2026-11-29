import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPostsForLang } from "@lib/blog";
import { localizePath, useTranslations, type Lang } from "@i18n/utils";

/**
 * RSS feed for one language: `/rss.xml` (Polish site) and `/en/rss.xml`.
 */
export async function buildRss(context: APIContext, lang: Lang) {
  const t = useTranslations(lang);
  const posts = await getPostsForLang(lang);

  return rss({
    title: t("blog.rssTitle"),
    description: t("blog.metaDescription"),
    site: context.site!,
    items: posts.map(({ post, slug }) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.excerpt,
      link: localizePath(`/blog/${slug}/`, lang),
    })),
  });
}
