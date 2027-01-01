import { chromium } from "playwright-core";
import assert from "node:assert/strict";
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const width of [390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 850 } });
      await page.goto(process.env.BASE_URL || "http://127.0.0.1:3000/", {
        waitUntil: "domcontentloaded",
      });
      await page.waitForSelector("h1", { timeout: 15000 });
      await page.waitForTimeout(1100);
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        true,
      );
      assert.equal(
        await page.getByText("Discuss a project").getAttribute("href"),
        "/contact",
      );
      assert.equal(
        await page.locator("#home a").last().getAttribute("href"),
        "/recruitment",
      );
      if (width === 390) {
        const open = page.getByLabel("Open menu");
        await open.click();
        await page.waitForSelector("dialog[open]", { timeout: 4000 });
        await page.keyboard.press("Escape");
        await page.waitForSelector("dialog", { state: "hidden" });
        assert.ok(await open.evaluate((el) => document.activeElement === el));
        await open.click();
        await page.setViewportSize({ width: 1100, height: 850 });
        await page.waitForSelector("dialog", {
          state: "hidden",
          timeout: 4000,
        });
      }
      console.log("pass", width);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})();
