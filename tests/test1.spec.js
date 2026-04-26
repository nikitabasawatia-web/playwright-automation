import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://pathstone.com/");
  await expect(page.locator("#home-landing-wrapper")).toContainText(
    "Welcome to Pathstone. 775+ team members.* Specialized expertise. $185B+ in aggregate assets.**",
  );
});
