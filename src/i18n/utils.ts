import { defaultLang, languages, ui, type Lang, type UIKey } from "./ui";

export { defaultLang, languages, type Lang };

/**
 * Read the page language from Astro's i18n routing. `currentLocale` is
 * "en" for URLs under `/en/` and "pl" for every other URL.
 */
export function getLang(currentLocale: string | undefined): Lang {
  return currentLocale && currentLocale in languages
    ? (currentLocale as Lang)
    : defaultLang;
}

/**
 * Return a lookup function for the UI strings of one language.
 * `{name}` placeholders take their values from `params`.
 */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey, params?: Record<string, string>): string {
    const text: string = ui[lang][key] ?? ui[defaultLang][key];
    if (!params) return text;
    return text.replace(/\{(\w+)\}/g, (match, name) => params[name] ?? match);
  };
}

/**
 * Add the language prefix to an internal path.
 * `localizePath("/blog", "en")` gives `/en/blog`.
 * `localizePath("/#about", "en")` gives `/en/#about`.
 */
export function localizePath(path: string, lang: Lang): string {
  if (lang === defaultLang) return path;
  if (path === "/") return `/${lang}/`;
  if (path.startsWith("/#")) return `/${lang}/${path.slice(1)}`;
  return `/${lang}${path}`;
}

/**
 * Remove the language prefix from a path. `/en/blog/x` gives `/blog/x`.
 */
export function stripLangPrefix(pathname: string): string {
  for (const lang of Object.keys(languages)) {
    if (lang === defaultLang) continue;
    if (pathname === `/${lang}` || pathname === `/${lang}/`) return "/";
    if (pathname.startsWith(`/${lang}/`)) {
      return pathname.slice(lang.length + 1);
    }
  }
  return pathname;
}

/**
 * Return the path of the same page in another language.
 * Every page exists in both languages under the same slug, so a prefix
 * swap is enough.
 */
export function translatePath(pathname: string, targetLang: Lang): string {
  return localizePath(stripLangPrefix(pathname), targetLang);
}
