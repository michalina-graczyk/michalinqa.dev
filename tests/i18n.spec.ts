import { expect, test } from "@playwright/test";
import { acceptConsentIfVisible } from "./helpers/mixpanel";

test.describe("Language versions", () => {
  test("Polish homepage stays at the root URL", async ({ page, baseURL }) => {
    await page.goto(baseURL!);
    await expect(page.getByTestId("html")).toHaveAttribute("lang", "pl");
    await expect(page.getByTestId("hero")).toContainText("Cześć! Jestem");
  });

  test("English homepage is under /en/", async ({ page, baseURL }) => {
    await page.goto(`${baseURL}/en/`);
    await expect(page.getByTestId("html")).toHaveAttribute("lang", "en");
    await expect(page.getByTestId("hero")).toContainText("Hi! I'm");
    await expect(page.getByTestId("about")).toContainText("About me");
  });

  test("Pages link to both language versions with hreflang", async ({
    page,
    baseURL,
  }) => {
    await page.goto(`${baseURL}/en/blog/golden-set`);
    await expect(page.locator('link[hreflang="pl"]')).toHaveAttribute(
      "href",
      /\/blog\/golden-set\/?$/,
    );
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute(
      "href",
      /\/en\/blog\/golden-set\/?$/,
    );
    await expect(page.locator('link[hreflang="x-default"]')).toHaveCount(1);
  });
});

test.describe("Language toggle", () => {
  test.beforeEach(async ({ page, baseURL }) => {
    await page.goto(baseURL!);
    await acceptConsentIfVisible(page);
  });

  test("Toggle marks the current language", async ({ page }) => {
    const toggle = page.getByTestId("language-toggle");
    await expect(toggle.getByTestId("language-toggle-pl")).toHaveAttribute(
      "aria-current",
      "true",
    );
    await expect(toggle.getByTestId("language-toggle-en")).toHaveAttribute(
      "href",
      "/en/",
    );
  });

  test("Toggle opens the same page in the other language", async ({
    page,
    baseURL,
  }) => {
    await page.goto(`${baseURL}/cv`);
    await expect(page.getByTestId("language-toggle-en")).toHaveAttribute(
      "href",
      /^\/en\/cv\/?$/,
    );

    await page.goto(`${baseURL}/en/blog/human-in-the-loop`);
    await expect(page.getByTestId("language-toggle-pl")).toHaveAttribute(
      "href",
      /^\/blog\/human-in-the-loop\/?$/,
    );
  });
});

test.describe("English content", () => {
  test("Menu links stay in the English version", async ({ page, baseURL }) => {
    await page.goto(`${baseURL}/en/`);
    const header = page.getByTestId("header");
    await expect(header.locator('a[href="/en/blog"]')).toHaveCount(1);
    await expect(header.locator('a[href="/en/cv"]')).toHaveCount(1);
    await expect(header.locator('a[href="/en/#offers"]')).toHaveCount(1);
  });

  // A post with no translation yet (for example a draft in dev) shows in
  // Polish, so the test checks the links, not the language of each post.
  test("English blog links stay in the English version", async ({
    page,
    baseURL,
  }) => {
    await page.goto(`${baseURL}/en/blog`);
    const links = page.locator('main a[href^="/en/blog/"]');
    expect(await links.count()).toBeGreaterThan(0);
    await expect(page.locator('main a[href^="/blog/"]')).toHaveCount(0);
    await expect(
      page.locator('main a[href="/en/blog/golden-set"]'),
    ).toContainText("Golden set + evals: The foundation");
  });

  test("Translated post shows a link to the original", async ({
    page,
    baseURL,
  }) => {
    await page.goto(`${baseURL}/en/blog/golden-set`);
    await expect(page.getByTestId("html")).toHaveAttribute("lang", "en");
    const note = page.getByTestId("translation-note");
    await expect(note).toBeVisible();
    await expect(note.locator("a")).toHaveAttribute("href", "/blog/golden-set");
  });

  test("Post first written in English points to the original URL", async ({
    page,
    baseURL,
  }) => {
    await page.goto(`${baseURL}/en/blog/from-cypress-to-playwright`);
    await expect(page.getByTestId("translation-note")).toHaveCount(0);
    await expect(page.locator('link[hreflang="pl"]')).toHaveCount(0);
  });

  test("English offer page uses English UI", async ({ page, baseURL }) => {
    await page.goto(`${baseURL}/en/offers/audyt-jakosci`);
    await expect(page.locator("h1")).toHaveText("Quality Process Audit");
    await expect(
      page.locator('main a[href="/en/#offers"]').first(),
    ).toBeVisible();
  });

  test("English CV uses English data", async ({ page, baseURL }) => {
    await page.goto(`${baseURL}/en/cv`);
    await expect(page.locator("main")).toContainText("Experience");
    await expect(page.locator("main")).toContainText("Parental leave");
  });

  test("English RSS feed links to English posts", async ({
    request,
    baseURL,
  }) => {
    const response = await request.get(`${baseURL}/en/rss.xml`);
    expect(response.ok()).toBeTruthy();
    const body = await response.text();
    expect(body).toContain("/en/blog/golden-set/");
  });
});

test.describe("Pages with only one real language version", () => {
  test("English original at the root URL has no hreflang links", async ({
    page,
    baseURL,
  }) => {
    await page.goto(`${baseURL}/blog/from-cypress-to-playwright`);
    await expect(page.locator("link[hreflang]")).toHaveCount(0);
  });

  test("Translated post keeps hreflang links on the Polish page", async ({
    page,
    baseURL,
  }) => {
    await page.goto(`${baseURL}/blog/golden-set`);
    await expect(page.locator('link[hreflang="en"]')).toHaveCount(1);
  });

  test("English RSS lists only English posts with their real URLs", async ({
    request,
    baseURL,
  }) => {
    const body = await (await request.get(`${baseURL}/en/rss.xml`)).text();
    // An English original links to its canonical URL, not the /en/ copy.
    expect(body).not.toContain("/en/blog/from-cypress-to-playwright");
    expect(body).toContain("dev.to/saleor/from-cypress-to-playwright");
    // Polish titles of untranslated posts stay out of the English feed.
    expect(body).not.toContain("Agent czy skill");
  });
});

test.describe("Language toggle details", () => {
  test("Toggle group has a neutral label", async ({ page, baseURL }) => {
    await page.goto(baseURL!);
    await expect(page.getByTestId("language-toggle")).toHaveAttribute(
      "aria-label",
      "Język / Language",
    );
  });

  test("Toggle keeps the section hash only on the homepage", async ({
    page,
    baseURL,
  }) => {
    await page.goto(baseURL!);
    await expect(page.getByTestId("language-toggle-en")).toHaveAttribute(
      "data-keep-hash",
      "",
    );

    await page.goto(`${baseURL}/blog/testing-station-llm-qa-w-praktyce`);
    await expect(page.getByTestId("language-toggle-en")).not.toHaveAttribute(
      "data-keep-hash",
    );
  });
});
