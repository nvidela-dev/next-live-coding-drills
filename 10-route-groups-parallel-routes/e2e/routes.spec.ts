import { test, expect } from "@playwright/test";

test.describe("Route Groups - Marketing", () => {
  test("about page has marketing navigation", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByTestId("marketing-nav")).toBeVisible();
  });

  test("pricing page has marketing navigation", async ({ page }) => {
    await page.goto("/pricing");
    await expect(page.getByTestId("marketing-nav")).toBeVisible();
  });

  test("marketing nav has links to about and pricing", async ({ page }) => {
    await page.goto("/about");
    const nav = page.getByTestId("marketing-nav");
    await expect(nav.getByRole("link", { name: /about/i })).toBeVisible();
    await expect(nav.getByRole("link", { name: /pricing/i })).toBeVisible();
  });

  test("about page displays correct title", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByTestId("page-title")).toHaveText("About");
  });

  test("pricing page displays correct title", async ({ page }) => {
    await page.goto("/pricing");
    await expect(page.getByTestId("page-title")).toHaveText("Pricing");
  });

  test("marketing layout does not appear on dashboard", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("marketing-nav")).not.toBeVisible();
  });
});

test.describe("Route Groups - Dashboard", () => {
  test("dashboard has different layout from marketing", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("dashboard-nav")).toBeVisible();
    await expect(page.getByTestId("marketing-nav")).not.toBeVisible();
  });

  test("dashboard nav is present", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("dashboard-nav")).toBeVisible();
  });
});

test.describe("Parallel Routes - Slots", () => {
  test("dashboard displays stats slot", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("stats-slot")).toBeVisible();
  });

  test("dashboard displays activity slot", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("activity-slot")).toBeVisible();
  });

  test("stats slot shows statistics", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("stats-slot")).toContainText(/stats|statistics/i);
  });

  test("activity slot shows recent activity", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("activity-slot")).toContainText(/activity|recent/i);
  });

  test("both slots render simultaneously", async ({ page }) => {
    await page.goto("/dashboard");

    // Both should be visible at the same time
    await expect(page.getByTestId("stats-slot")).toBeVisible();
    await expect(page.getByTestId("activity-slot")).toBeVisible();
  });
});

test.describe("Parallel Routes - Independence", () => {
  test("stats slot has loading state", async ({ page }) => {
    await page.goto("/dashboard");

    // Stats slot should show its own loading or content
    await expect(
      page.getByTestId("stats-slot").or(page.getByTestId("stats-loading"))
    ).toBeVisible();
  });

  test("activity slot has loading state", async ({ page }) => {
    await page.goto("/dashboard");

    await expect(
      page.getByTestId("activity-slot").or(page.getByTestId("activity-loading"))
    ).toBeVisible();
  });
});

test.describe("Route Groups - URL Structure", () => {
  test("about page URL does not include group name", async ({ page }) => {
    await page.goto("/about");
    expect(page.url()).toContain("/about");
    expect(page.url()).not.toContain("marketing");
  });

  test("pricing page URL does not include group name", async ({ page }) => {
    await page.goto("/pricing");
    expect(page.url()).toContain("/pricing");
    expect(page.url()).not.toContain("marketing");
  });

  test("dashboard URL does not include group name", async ({ page }) => {
    await page.goto("/dashboard");
    expect(page.url()).toContain("/dashboard");
    expect(page.url()).not.toContain("(dashboard)");
  });
});
