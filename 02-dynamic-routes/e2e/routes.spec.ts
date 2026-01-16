import { test, expect } from "@playwright/test";

test.describe("Dynamic Routes - /products/[id]", () => {
  test("displays product ID from URL parameter", async ({ page }) => {
    await page.goto("/products/123");
    await expect(page.getByTestId("product-id")).toHaveText("123");
  });

  test("displays different product ID", async ({ page }) => {
    await page.goto("/products/456");
    await expect(page.getByTestId("product-id")).toHaveText("456");
  });

  test("has correct page title", async ({ page }) => {
    await page.goto("/products/789");
    await expect(page.getByTestId("page-title")).toContainText("Product");
  });
});

test.describe("Dynamic Routes - /docs/[...slug]", () => {
  test("displays single segment slug", async ({ page }) => {
    await page.goto("/docs/getting-started");
    await expect(page.getByTestId("slug-segments")).toHaveText("getting-started");
  });

  test("displays multi-segment slug", async ({ page }) => {
    await page.goto("/docs/guides/installation/linux");
    await expect(page.getByTestId("slug-segments")).toHaveText(
      "guides/installation/linux"
    );
  });

  test("displays segment count", async ({ page }) => {
    await page.goto("/docs/a/b/c/d");
    await expect(page.getByTestId("segment-count")).toHaveText("4");
  });

  test("displays breadcrumb for each segment", async ({ page }) => {
    await page.goto("/docs/guides/advanced");
    const breadcrumbs = page.getByTestId("breadcrumb");
    await expect(breadcrumbs).toHaveCount(2);
  });
});

test.describe("Dynamic Routes - /blog/[[...slug]]", () => {
  test("displays blog index when no slug provided", async ({ page }) => {
    await page.goto("/blog");
    await expect(page.getByTestId("blog-type")).toHaveText("index");
  });

  test("displays single post with one segment", async ({ page }) => {
    await page.goto("/blog/my-first-post");
    await expect(page.getByTestId("blog-type")).toHaveText("post");
    await expect(page.getByTestId("blog-slug")).toHaveText("my-first-post");
  });

  test("displays category with multiple segments", async ({ page }) => {
    await page.goto("/blog/2024/01/new-year");
    await expect(page.getByTestId("blog-type")).toHaveText("archive");
    await expect(page.getByTestId("blog-slug")).toHaveText("2024/01/new-year");
  });

  test("displays correct segment count", async ({ page }) => {
    await page.goto("/blog/category/tech/ai");
    await expect(page.getByTestId("segment-count")).toHaveText("3");
  });
});
