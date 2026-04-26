// @ts-check
import { test, expect } from "@playwright/test";

test("open Pathstone website", async ({ page }) => {
  // Navigate to the website
  await page.goto("https://pathstone.com/");

  // Verify page loaded by checking title
  await expect(page).toHaveTitle("Welcome to Pathstone");
  await expect(page.locator("#home-landing-wrapper")).toContainText(
    "Welcome to Pathstone. 775+* team members. Specialized expertise. $170B+ in aggregate assets.**",
  );
  await expect(page.locator("h5")).toContainText(
    "CHOOSE THE SITE EXPERIENCE MOST RELEVANT TO YOU:",
  );
  await expect(page.locator("#home-landing-wrapper")).toContainText(
    "Individuals & Families",
  );
  await expect(page.locator("#home-landing-wrapper")).toContainText(
    "Family Offices",
  );
  await expect(page.locator("#home-landing-wrapper")).toContainText(
    "Institutions",
  );
  await expect(page.locator("#home-landing-wrapper")).toContainText(
    "An individual or family navigating the complexity of significant, multigenerational wealth and seeking a trusted partner for stewardship, strategy, and legacy.",
  );
  await expect(page.locator("#home-landing-wrapper")).toContainText(
    "A privately held company managing the financial, legal, and personal affairs of a wealthy family, providing tailored support with discretion and foresight.",
  );
  await expect(page.locator("#home-landing-wrapper")).toContainText(
    "A mission-driven foundation, endowment, or organization seeking strategic financial oversight, governance support, and long term impact.",
  );
  await expect(page.locator("img").nth(4)).toBeVisible();
  await expect(page.getByText("*As of October 6, 2025,")).toBeVisible();
  await expect(page.getByText("Terms & DisclosuresGeneral")).toBeVisible();
});

test("verify plus icon opens content", async ({ page }) => {
  await page.goto("https://pathstone.com/");

  await expect(page.getByRole("img").nth(1)).toBeVisible();
  await page.getByRole("img").nth(1).click({ force: true });
  await expect(page.getByRole("main")).toContainText("WHAT WE DO");
  await expect(page.getByRole("main")).toContainText(
    "Wealth advisory. Planning for your preferred life. Prosperity as you define it.",
  );
});

test("Second slice family office", async ({ page }) => {
  await page.goto("https://pathstone.com/");
  await page.getByRole("img").nth(2).click();
  await expect(page.getByRole("main")).toContainText(
    "A dedicated extension of your family office.",
  );
  await expect(page.getByRole("main")).toContainText(
    "Pathstone seeks to partner with family offices across every stage of their lifecycle—from inception and structuring to expansion, maturity, and succession. Whether you need a consulting partner to set up or grow your office, operational support, or a full outsourced solution, our model aims to flex to your priorities. From investment strategy and governance to bespoke reporting, technology, and succession planning, we seek to elevate your family office’s effectiveness without adding unnecessary complexity. We work with families of significant complexity—so they can be successful in their mission as a family office.",
  );
  await expect(page.getByRole("button").first()).toBeVisible();
  await expect(
    page.getByRole("button", { name: "  Learn about us" }),
  ).toBeVisible();
  await expect(page.getByRole("banner")).toContainText("Read insights");
  await expect(
    page.getByRole("link", { name: "  Meet our people" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "  Locate an office" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "  Attend an event" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "  Access client portal" }),
  ).toBeVisible();
  await page.getByRole("link", { name: " Start a conversation" }).click();
});

test("Activnes of persona individual", async ({ page }) => {
  await page.goto("https://pathstone.com/");
  const plusIcon = page
    .locator("#home-landing-wrapper figure.plus-icon")
    .first();

  await expect(plusIcon).toBeVisible();
  await plusIcon.click();
  await page.getByRole("link", { name: " Start a conversation" }).click();

  const familyOfficeOption = page.locator(
    'a[data-persona="family_office"][data-type="persona_selector"]',
  );

  const institutionOption = page.locator(
    'a[data-persona="institution"][data-type="persona_selector"]',
  );
  const individual = page.locator(
    'a[data-persona="individual"][data-type="persona_selector"]',
  );

  await expect(familyOfficeOption).toBeVisible();
  await expect(institutionOption).toBeVisible();
  await expect(familyOfficeOption).not.toHaveClass(/active/);
  await expect(institutionOption).not.toHaveClass(/active/);
  await expect(individual).toHaveClass(/active/);
});

test("Activnes of persona single family", async ({ page }) => {
  await page.goto("https://pathstone.com/");
  await page.getByRole("img").nth(3).click();
  await expect(page.getByRole("main")).toContainText(
    "A dedicated extension of your family office.",
  );
  await page.getByRole("link", { name: " Start a conversation" }).click();

  const familyOfficeOption = page.locator(
    'a[data-persona="family_office"][data-type="persona_selector"]',
  );

  const institutionOption = page.locator(
    'a[data-persona="institution"][data-type="persona_selector"]',
  );
  const individual = page.locator(
    'a[data-persona="individual"][data-type="persona_selector"]',
  );

  await expect(familyOfficeOption).toBeVisible();
  await expect(institutionOption).toBeVisible();
  await expect(familyOfficeOption).toHaveClass(/active/);
  await expect(institutionOption).not.toHaveClass(/active/);
  await expect(individual).not.toHaveClass(/active/);
});

test("Activnes of persona institute", async ({ page }) => {
  await page.goto("https://pathstone.com/");
  /*const plusIcon = page
    .locator("#home-landing-wrapper figure.plus-icon")
    .third();

  await expect(plusIcon).toBeVisible();
  await plusIcon.click();*/

  await page.getByRole("heading", { name: "Institutions" }).click();

  await page.getByRole("link", { name: " Start a conversation" }).click();

  const familyOfficeOption = page.locator(
    'a[data-persona="family_office"][data-type="persona_selector"]',
  );

  const institutionOption = page.locator(
    'a[data-persona="institution"][data-type="persona_selector"]',
  );
  const individual = page.locator(
    'a[data-persona="individual"][data-type="persona_selector"]',
  );

  await expect(familyOfficeOption).toBeVisible();
  await expect(institutionOption).toBeVisible();
  await expect(familyOfficeOption).not.toHaveClass(/active/);
  await expect(institutionOption).toHaveClass(/active/);
  await expect(individual).not.toHaveClass(/active/);
});

test("Opening of search box", async ({ page }) => {
  await page.goto("https://pathstone.com/");
  await page.getByRole("heading", { name: "Individuals & Families" }).click();
  await page.getByRole("searchbox", { name: "Search our site" }).click();
  await expect(page.locator("#search")).toBeVisible();
  await expect(
    page.locator("#search-modal").getByRole("button").filter({ hasText: /^$/ }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Close Form" })).toBeVisible();
});

test("closing of search box", async ({ page }) => {
  await page.goto("https://pathstone.com/");
  await page.getByRole("heading", { name: "Individuals & Families" }).click();
  await page.getByRole("searchbox", { name: "Search our site" }).click();
  await expect(page.locator("#search")).toBeVisible();
  await expect(
    page.locator("#search-modal").getByRole("button").filter({ hasText: /^$/ }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Close Form" })).toBeVisible();
});

test("function of search box", async ({ page }) => {
  await page.goto("https://pathstone.com/");
  await page.getByRole("heading", { name: "Individuals & Families" }).click();
  await page.getByRole("searchbox", { name: "Search our site" }).click();
  await expect(page.locator("#search")).toBeVisible();
  await expect(
    page.locator("#search-modal").getByRole("button").filter({ hasText: /^$/ }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Close Form" })).toBeVisible();
});
