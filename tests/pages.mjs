import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";

const browser = await chromium.launch({ channel: "chrome" });
const base = process.env.BASE_URL || "http://127.0.0.1:3000/";
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    for (const route of [
      "projects",
      "services",
      "insights",
      "contact",
      "about",
      "recruitment",
      "sponsor",
    ]) {
      const response = await page.goto(new URL(route, base).href, {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });
      assert.equal(response.status(), 200, route);
      await page.waitForSelector("main h1", { timeout: 10000 });
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator("h1").count(), 1);
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        route,
      );
      if (process.env.PREVIEW_DIR)
        await page.screenshot({
          path: process.env.PREVIEW_DIR + "/" + route + width + ".jpg",
        });
      if (route === "projects") {
        await page
          .getByRole("button", { name: "Strategy", exact: true })
          .click();
        await page.waitForSelector(
          "button[aria-pressed=true]:text-is('Strategy')",
          { timeout: 5000 },
        );
        assert.equal(await page.locator("main article").count(), 3);
      }
      if (route === "services") {
        const first = page.locator("main summary").first();
        await first.press("Enter");
        assert.equal(await page.locator("main details[open]").count(), 1);
      }
      if (route === "insights") {
        const reports = await page
          .locator("main a")
          .evaluateAll((links) =>
            links.map((link) => link.getAttribute("href")),
          );
        assert.equal(reports.length, 3);
        for (const path of reports)
          assert.ok(existsSync("public" + path), path);
      }
      if (route === "contact")
        assert.equal(await page.locator("form label").count(), 4);
      if (route === "sponsor")
        assert.equal(await page.locator("#sponsor-form").count(), 1);
      console.log("pass", width, route);
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
