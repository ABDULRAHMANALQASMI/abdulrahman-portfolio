import { chromium } from "@playwright/test";
const browser = await chromium.launch({
  headless: true,
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
    : {}),
});
for (const lang of ["ar", "en"])
  for (const [label, width, height] of [
    ["desktop", 1440, 1024],
    ["mobile", 390, 844],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 1,
    });
    await page.goto(
      `http://127.0.0.1:4173/abdulrahman-portfolio/?lang=${lang}`,
    );
    await page.evaluate(() => document.fonts.ready);
    for (const img of await page.locator("img").all())
      await img.scrollIntoViewIfNeeded();
    await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({
      path: `docs/previews/portfolio-${lang}-${label}.png`,
      fullPage: true,
    });
    console.log(`${lang} ${label}`);
    await page.close();
  }
await browser.close();
