import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: 850 },
      hasTouch: width < 500,
    });
    page.setDefaultTimeout(8000);
    await page.goto(process.env.BASE_URL || "http://localhost:3000/");
    const mobile = width < 500;
    if (mobile) await page.getByLabel("Open menu").tap();
    const nav = page.getByRole("navigation", {
      name: mobile ? "Mobile" : "Main",
    });
    const button = (name) => nav.getByRole("button", { name, exact: true });
    const work = button("Our Work");
    const about = button("About");
    if (mobile) await work.tap();
    else await work.hover();
    await nav.getByText("Client projects").waitFor();
    if (!mobile) {
      await work.click();
      await page.keyboard.press("Tab");
      assert.equal(
        await page.evaluate(() => document.activeElement.textContent),
        "Services",
      );
      await page.keyboard.press("Escape");
      assert.ok(await work.evaluate((el) => document.activeElement === el));
    }
    if (mobile) await about.tap();
    else await about.hover();
    await nav.getByText("Members").waitFor();
    assert.equal(await work.getAttribute("aria-expanded"), "false");
    if (process.env.PREVIEW_DIR)
      await page.screenshot({
        path: process.env.PREVIEW_DIR + "/nav" + width + ".jpg",
      });
    await nav.getByText("Members").click();
    await page.waitForURL("**/about#members");
    await page.waitForSelector("#members");
    await page.waitForSelector("dialog", { state: "hidden" });
    console.log("pass", width);
    await page.close();
  }
} finally {
  await browser.close();
}
