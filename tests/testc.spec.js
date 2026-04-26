import { test, expect } from "@playwright/test";

test("closing of search box", async ({ page }) => {
  await page.goto("https://pathstone.com/");
  await page.getByRole("heading", { name: "Individuals & Families" }).click();
  await page.getByRole("searchbox", { name: "Search our site" }).click();
  await expect(page.locator("#search")).toBeVisible();
  await page.locator("#search").click();
  await page.locator("#search").fill("book");
  await page.getByRole("button", { name: "Close Form" }).click();
  await expect(page.getByText("WHAT WE DO").first()).toBeVisible();
});
