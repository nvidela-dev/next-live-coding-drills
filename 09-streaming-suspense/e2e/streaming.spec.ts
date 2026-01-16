import { test, expect } from "@playwright/test";

test.describe("Streaming - Progressive Loading", () => {
  test("header loads immediately", async ({ page }) => {
    await page.goto("/feed");

    // Header should be visible immediately (not waiting for slow data)
    await expect(page.getByTestId("feed-header")).toBeVisible();
  });

  test("shows skeleton while posts load", async ({ page }) => {
    await page.goto("/feed");

    // Skeleton should appear while posts are loading
    await expect(page.getByTestId("posts-skeleton")).toBeVisible();
  });

  test("posts replace skeleton when loaded", async ({ page }) => {
    await page.goto("/feed");

    // Wait for posts to load
    await expect(page.getByTestId("posts-container")).toBeVisible({
      timeout: 5000,
    });
    await expect(page.getByTestId("posts-skeleton")).not.toBeVisible();
  });

  test("shows skeleton while recommendations load", async ({ page }) => {
    await page.goto("/feed");

    await expect(page.getByTestId("recommendations-skeleton")).toBeVisible();
  });

  test("recommendations load independently", async ({ page }) => {
    await page.goto("/feed");

    // Recommendations should eventually load
    await expect(page.getByTestId("recommendations-container")).toBeVisible({
      timeout: 7000,
    });
  });
});

test.describe("Streaming - Order Independence", () => {
  test("posts can load before recommendations", async ({ page }) => {
    await page.goto("/feed");

    // Posts (2s delay) should load before recommendations (4s delay)
    await expect(page.getByTestId("posts-container")).toBeVisible({
      timeout: 3000,
    });

    // Recommendations should still be loading
    await expect(page.getByTestId("recommendations-skeleton")).toBeVisible();
  });

  test("both sections eventually load", async ({ page }) => {
    await page.goto("/feed");

    await expect(page.getByTestId("posts-container")).toBeVisible({
      timeout: 5000,
    });
    await expect(page.getByTestId("recommendations-container")).toBeVisible({
      timeout: 7000,
    });
  });
});

test.describe("Streaming - Content", () => {
  test("displays post items", async ({ page }) => {
    await page.goto("/feed");

    await expect(page.getByTestId("posts-container")).toBeVisible({
      timeout: 5000,
    });
    await expect(page.getByTestId("post-item")).toHaveCount(3);
  });

  test("displays recommendation items", async ({ page }) => {
    await page.goto("/feed");

    await expect(page.getByTestId("recommendations-container")).toBeVisible({
      timeout: 7000,
    });
    await expect(page.getByTestId("recommendation-item")).toHaveCount(2);
  });

  test("post items have titles", async ({ page }) => {
    await page.goto("/feed");

    await expect(page.getByTestId("posts-container")).toBeVisible({
      timeout: 5000,
    });
    await expect(page.getByTestId("post-item").first()).toContainText(/Post/);
  });
});

test.describe("Streaming - Error Handling", () => {
  test("shows error fallback if posts fail", async ({ page }) => {
    // Use query param to trigger error
    await page.goto("/feed?postsError=true");

    await expect(page.getByTestId("posts-error")).toBeVisible({
      timeout: 5000,
    });
  });

  test("recommendations still load if posts fail", async ({ page }) => {
    await page.goto("/feed?postsError=true");

    // Even if posts fail, recommendations should load
    await expect(page.getByTestId("recommendations-container")).toBeVisible({
      timeout: 7000,
    });
  });
});
