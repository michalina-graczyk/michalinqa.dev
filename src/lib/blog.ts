import type { CollectionEntry } from "astro:content";
import { getCollection } from "astro:content";
import type { Lang } from "@i18n/utils";

/**
 * Translations live in a subfolder named after the language, with the same
 * file name as the original: `src/content/blog/en/golden-set.md` is the
 * English version of `src/content/blog/golden-set.md`.
 */
const TRANSLATION_PREFIX = /^(en)\//;

type BlogEntry = CollectionEntry<"blog">;

export interface LocalizedPost {
  /** The entry to show: the translation if it exists, else the original. */
  post: BlogEntry;
  /** URL slug. It is the same in both languages. */
  slug: string;
  /** The original post when `post` is a translation. */
  original?: BlogEntry;
  /**
   * True when the post exists in both languages: a Polish original with an
   * English translation. Only then do the Polish and English pages link to
   * each other with hreflang. An English original or a Polish post with no
   * translation has one real page only, and the other URL just repeats it.
   */
  hasAlternate: boolean;
}

function isPublished(entry: BlogEntry): boolean {
  return import.meta.env.PROD ? entry.data.draft !== true : true;
}

export function isTranslation(entry: BlogEntry): boolean {
  return TRANSLATION_PREFIX.test(entry.id);
}

export function getPostSlug(entry: BlogEntry): string {
  return entry.id.replace(TRANSLATION_PREFIX, "");
}

/**
 * Get published original posts (no translations). Drafts show only in dev.
 */
export async function getPublishedPosts(): Promise<BlogEntry[]> {
  return getCollection(
    "blog",
    (entry) => isPublished(entry) && !isTranslation(entry),
  );
}

/**
 * Get the posts to list on the site of one language, newest first.
 *
 * - Polish site: every original post, in its own language (as before).
 * - English site: the English translation of a post if it exists, else the
 *   original. Posts first written in English show as they are.
 */
export async function getPostsForLang(lang: Lang): Promise<LocalizedPost[]> {
  const all = await getCollection("blog", isPublished);
  const originals = all.filter((entry) => !isTranslation(entry));
  const englishTranslations = new Map(
    all
      .filter((entry) => entry.id.startsWith("en/"))
      .map((entry) => [getPostSlug(entry), entry]),
  );

  return originals
    .map((original): LocalizedPost => {
      const slug = getPostSlug(original);
      const english =
        original.data.lang === "pl" ? englishTranslations.get(slug) : undefined;
      const hasAlternate = english !== undefined;
      return lang === "en" && english
        ? { post: english, slug, original, hasAlternate }
        : { post: original, slug, hasAlternate };
    })
    .toSorted(
      (a, b) => b.post.data.date.getTime() - a.post.data.date.getTime(),
    );
}

/**
 * Calculate reading time from markdown content body
 * @param body - Raw markdown content body
 * @returns Reading time in minutes
 */
export function calculateReadingTime(body: string): number {
  const wordsPerMinute = 200;
  const words = body.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

/**
 * Get flag emoji for language code
 */
export function getLanguageFlag(lang: "pl" | "en"): string {
  return lang === "pl" ? "🇵🇱" : "🇬🇧";
}
