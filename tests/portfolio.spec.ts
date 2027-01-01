import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const lang of ["ar", "en"]) {
  for (const width of [320, 390, 768, 1440]) {
    test(`${lang}: responsive layout and WCAG scan at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      const failures: string[] = [];
      page.on("pageerror", (e) => failures.push(e.message));
      page.on("response", (r) => {
        if (r.status() >= 400) failures.push(`${r.status()} ${r.url()}`);
      });
      await page.goto(`?lang=${lang}`);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("html")).toHaveAttribute(
        "dir",
        lang === "ar" ? "rtl" : "ltr",
      );
      await expect(page.locator("h1")).toContainText(
        lang === "ar" ? "عبدالرحمن محمد" : "Abdulrahman",
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
      // Scroll through lazy-loaded content before checking every rendered image.
      for (const image of await page.locator("img").all()) {
        await image.scrollIntoViewIfNeeded();
        await expect(image).toHaveJSProperty("complete", true);
        expect(
          await image.evaluate((el: HTMLImageElement) => el.naturalWidth),
        ).toBeGreaterThan(0);
      }
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(result.violations).toEqual([]);
      expect(failures).toEqual([]);
    });
  }
  test(`${lang}: certificate filtering, modal keyboard focus and document links`, async ({
    page,
    request,
  }) => {
    await page.goto(`?lang=${lang}`);
    const cards = page.locator(".certificate");
    await expect(cards).toHaveCount(3);
    await expect(cards.first()).toContainText(lang === "ar" ? "نظرة عامة" : "Overview of AI");
    await expect(page.locator(".feature-card")).toHaveCount(2);
    await page.locator(".search input").fill("Cybersecurity");
    await expect(cards).toHaveCount(1);
    await cards.first().click();
    await expect(page.locator("dialog")).toBeVisible();
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations).toEqual([]);
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press("Tab");
      expect(
        await page.evaluate(() => !!document.activeElement?.closest("dialog")),
      ).toBeTruthy();
    }
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog")).not.toBeVisible();
    await expect(cards.first()).toBeFocused();
    await page.locator(".search input").fill("");
    await page.locator(".filters button").nth(1).click();
    await expect(cards).toHaveCount(3);
    await page.locator(".filters button").first().click();
    await page.locator(".show-more button").click();
    await expect(cards).toHaveCount(21);
    for (const href of await page
      .locator("a[download]")
      .evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).href))) {
      const r = await request.get(href);
      expect(r.ok()).toBeTruthy();
      expect((await r.body()).subarray(0, 5).toString()).toBe("%PDF-");
    }
  });
}
test("Language switch, mobile menu, skip link and reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page.locator(".language").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.locator(".menu-button").click();
  await expect(page.locator(".navigation")).toBeVisible();
  await page.locator('.navigation a[href="#experience"]').click();
  await expect(page.locator(".menu-button")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
});


test("AQ Motion: scroll depth and motion toggle", async ({ page }) => {
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto("?lang=en");
  await expect(page.locator(".portfolio")).toHaveAttribute("data-motion","on");
  await expect(page.locator(".edition-pill").first()).toContainText("MOTION EDITION");
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator(".portfolio").evaluate(el => parseFloat((el as HTMLElement).style.getPropertyValue("--scroll-progress")))).toBeGreaterThan(0);
  const toggle=page.locator(".motion-toggle");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed","false");
  await expect(page.locator(".portfolio")).not.toHaveAttribute("data-motion","on");
  await page.reload();
  await expect(toggle).toHaveAttribute("aria-pressed","false");
  await toggle.click();
  await expect(page.locator(".portfolio")).toHaveAttribute("data-motion","on");
  await page.emulateMedia({ reducedMotion:"reduce" });
  await expect(toggle).toBeDisabled();
  await expect(page.locator(".portfolio")).not.toHaveAttribute("data-motion","on");
});
