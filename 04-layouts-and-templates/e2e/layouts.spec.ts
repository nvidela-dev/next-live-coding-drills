import { test, expect } from "@playwright/test";

test.describe("Root Layout", () => {
  test("displays header on all pages", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("root-header")).toBeVisible();

    await page.goto("/dashboard");
    await expect(page.getByTestId("root-header")).toBeVisible();

    await page.goto("/marketing");
    await expect(page.getByTestId("root-header")).toBeVisible();
  });

  test("displays footer on all pages", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("root-footer")).toBeVisible();

    await page.goto("/dashboard");
    await expect(page.getByTestId("root-footer")).toBeVisible();
  });

  test("header contains app name", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("root-header")).toContainText("MyApp");
  });
});

test.describe("Dashboard Layout", () => {
  test("displays sidebar on dashboard pages", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("dashboard-sidebar")).toBeVisible();
  });

  test("sidebar persists across dashboard routes", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("dashboard-sidebar")).toBeVisible();

    await page.goto("/dashboard/settings");
    await expect(page.getByTestId("dashboard-sidebar")).toBeVisible();

    await page.goto("/dashboard/profile");
    await expect(page.getByTestId("dashboard-sidebar")).toBeVisible();
  });

  test("sidebar not visible on non-dashboard pages", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("dashboard-sidebar")).not.toBeVisible();

    await page.goto("/marketing");
    await expect(page.getByTestId("dashboard-sidebar")).not.toBeVisible();
  });

  test("sidebar contains navigation links", async ({ page }) => {
    await page.goto("/dashboard");
    const sidebar = page.getByTestId("dashboard-sidebar");

    await expect(sidebar.getByRole("link", { name: /settings/i })).toBeVisible();
    await expect(sidebar.getByRole("link", { name: /profile/i })).toBeVisible();
  });

  test("sidebar navigation works", async ({ page }) => {
    await page.goto("/dashboard");

    await page.getByTestId("dashboard-sidebar").getByRole("link", { name: /settings/i }).click();
    await expect(page).toHaveURL("/dashboard/settings");
    await expect(page.getByTestId("page-title")).toHaveText("Settings");
  });
});

test.describe("Page Content", () => {
  test("home page displays welcome message", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("page-title")).toHaveText("Welcome");
  });

  test("dashboard page displays dashboard title", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("page-title")).toHaveText("Dashboard");
  });

  test("settings page displays settings title", async ({ page }) => {
    await page.goto("/dashboard/settings");
    await expect(page.getByTestId("page-title")).toHaveText("Settings");
  });

  test("profile page displays profile title", async ({ page }) => {
    await page.goto("/dashboard/profile");
    await expect(page.getByTestId("page-title")).toHaveText("Profile");
  });
});

test.describe("Marketing Template", () => {
  test("displays promo banner", async ({ page }) => {
    await page.goto("/marketing");
    await expect(page.getByTestId("promo-banner")).toBeVisible();
  });

  test("promo banner shows timestamp", async ({ page }) => {
    await page.goto("/marketing");
    const banner = page.getByTestId("promo-banner");
    await expect(banner.getByTestId("render-time")).toBeVisible();
  });

  test("template re-renders on navigation (timestamp changes)", async ({ page }) => {
    await page.goto("/marketing");
    const firstTime = await page.getByTestId("render-time").textContent();

    // Navigate away and back
    await page.goto("/");
    await page.waitForTimeout(100); // Small delay to ensure different timestamp
    await page.goto("/marketing");

    const secondTime = await page.getByTestId("render-time").textContent();
    expect(firstTime).not.toBe(secondTime);
  });

  test("marketing page has correct title", async ({ page }) => {
    await page.goto("/marketing");
    await expect(page.getByTestId("page-title")).toHaveText("Marketing");
  });
});
