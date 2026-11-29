import type { CollectionEntry } from "astro:content";
import { getCollection } from "astro:content";
import { emailAddress } from "@config/contact";
import { useTranslations, type Lang } from "@i18n/utils";

const TRANSLATION_PREFIX = /^(en)\//;

export interface LocalizedOffer {
  offer: CollectionEntry<"offers">;
  /** URL slug and image key. It is the same in both languages. */
  slug: string;
  /** Language of the content of `offer`. */
  contentLang: Lang;
  /**
   * True when the offer has an English translation. Only then do the Polish
   * and English pages link to each other with hreflang.
   */
  hasAlternate: boolean;
}

/**
 * Get the offers for one language. Translations live in a subfolder named
 * after the language (`src/content/offers/en/konsultacje.md`). An offer with
 * no translation shows in Polish.
 */
export async function getOffersForLang(lang: Lang): Promise<LocalizedOffer[]> {
  const all = await getCollection("offers");
  const originals = all.filter((entry) => !TRANSLATION_PREFIX.test(entry.id));
  const englishTranslations = new Map(
    all
      .filter((entry) => entry.id.startsWith("en/"))
      .map((entry) => [entry.id.replace(TRANSLATION_PREFIX, ""), entry]),
  );
  return originals.map((offer): LocalizedOffer => {
    const english = englishTranslations.get(offer.id);
    const hasAlternate = english !== undefined;
    return lang === "en" && english
      ? { offer: english, slug: offer.id, contentLang: "en", hasAlternate }
      : { offer, slug: offer.id, contentLang: "pl", hasAlternate };
  });
}

/**
 * Shared helpers for the offers collection.
 * Keep this in sync with `mode: "waitlist"` semantics in `src/content.config.ts`.
 *
 * `mode` is the single source of truth for waitlist state. The `WAITLIST_TAG`
 * constant exists only so we can defensively filter the literal "Waitlista"
 * string out of frontmatter `tags[]` (in case anyone keeps it around) — the
 * UI should never render it as a normal tag.
 */
export const WAITLIST_TAG = "Waitlista";

export function isWaitlistTag(tag: string): boolean {
  return tag.toLowerCase() === WAITLIST_TAG.toLowerCase();
}

/**
 * Tags array minus any defensive "Waitlista" entry. The waitlist visual
 * (WaitlistBadge) is driven by `mode === "waitlist"`, not by tag presence,
 * so we never want to render the literal tag.
 */
export function tagsWithoutWaitlist(
  tags: readonly string[] | undefined,
): string[] {
  if (!tags) return [];
  return tags.filter((tag) => !isWaitlistTag(tag));
}

/**
 * Default email subject for the waitlist CTA. Used when frontmatter does not
 * override `waitlistSubject`.
 */
export function buildWaitlistSubject(title: string, lang: Lang = "pl"): string {
  return `${useTranslations(lang)("offers.waitlistSubject")} - ${title}`;
}

/**
 * Build a `mailto:` href for the waitlist CTA.
 *
 * RFC 6068 specifies bare `\n` (encoded as `%0A`) as the body line break.
 * Using `\r\n` (`%0D%0A`) leaks `%0D` into the body and renders as a visible
 * artifact / double break in some clients (older Apple Mail, Thunderbird in
 * certain configs). Stick to `\n`.
 */
export function buildWaitlistMailto(
  title: string,
  subject?: string,
  lang: Lang = "pl",
): string {
  const finalSubject = subject ?? buildWaitlistSubject(title, lang);
  const body = useTranslations(lang)("offers.waitlistBody", { title });
  return `mailto:${emailAddress.replace(/^mailto:/, "")}?subject=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(body)}`;
}
