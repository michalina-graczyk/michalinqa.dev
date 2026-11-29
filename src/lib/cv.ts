import cvPl from "@data/cv.json";
import cvEn from "@data/cv.en.json";
import type { Lang } from "@i18n/utils";

export type CvData = typeof cvPl;

/**
 * CV data for one language. Keep `cv.json` (Polish) and `cv.en.json`
 * (English) in sync: same entries in the same order.
 */
export function getCvData(lang: Lang): CvData {
  return lang === "en" ? (cvEn as CvData) : cvPl;
}
