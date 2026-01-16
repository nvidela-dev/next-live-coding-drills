import { test, expect } from "@playwright/test";

test.beforeEach(async ({ request }) => {
  // Reset data before each test
  await request.delete("/api/posts");
});

test.describe("Parallel Data Fetching", () => {
  test("displays user info and posts together", async ({ page }) => {
    await page.goto("/dashboard");

    // Both should be visible (fetched in parallel)
    await expect(page.getByTestId("user-info")).toBeVisible();
    await expect(page.getByTestId("posts-list")).toBeVisible();
  });

  test("shows user name", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("user-name")).toContainText("John");
  });

  test("shows posts count", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("posts-count")).toHaveText("2");
  });

  test("lists all posts", async ({ page }) => {
    await page.goto("/dashboard");
    const posts = page.getByTestId("post-item");
    await expect(posts).toHaveCount(2);
  });
});

test.describe("Data Revalidation", () => {
  test("refresh button revalidates data", async ({ page, request }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("posts-count")).toHaveText("2");

    // Add a post via API
    await request.post("/api/posts", {
      data: { title: "New Post" },
    });

    // Click refresh to revalidate
    await page.getByTestId("refresh-button").click();

    // Wait for revalidation
    await expect(page.getByTestId("posts-count")).toHaveText("3");
  });

  test("shows refreshing indicator", async ({ page }) => {
    await page.goto("/dashboard");

    // Click refresh
    const refreshPromise = page.getByTestId("refresh-button").click();

    // Should show refreshing state
    await expect(page.getByTestId("refreshing-indicator")).toBeVisible();

    await refreshPromise;
  });
});

test.describe("Fetch Timestamps", () => {
  test("displays fetch timestamp", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("fetch-time")).toBeVisible();
  });

  test("timestamp updates on refresh", async ({ page }) => {
    await page.goto("/dashboard");

    const time1 = await page.getByTestId("fetch-time").textContent();

    await page.waitForTimeout(100);
    await page.getByTestId("refresh-button").click();

    await expect(async () => {
      const time2 = await page.getByTestId("fetch-time").textContent();
      expect(time1).not.toBe(time2);
    }).toPass();
  });
});

test.describe("Cache Behavior", () => {
  test("displays cache status indicator", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("cache-status")).toBeVisible();
  });

  test("shows data source info", async ({ page }) => {
    await page.goto("/dashboard");
    // Should indicate whether data is fresh or cached
    await expect(page.getByTestId("cache-status")).toContainText(/fresh|cached/i);
  });
});
