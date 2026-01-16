import { test, expect } from "@playwright/test";

test.describe("Loading State", () => {
  test("shows loading indicator while fetching", async ({ page }) => {
    await page.goto("/products/slow");
    await expect(page.getByTestId("loading-spinner")).toBeVisible();
  });

  test("loading indicator has accessible text", async ({ page }) => {
    await page.goto("/products/slow");
    await expect(page.getByTestId("loading-spinner")).toContainText("Loading");
  });

  test("loading state disappears when content loads", async ({ page }) => {
    await page.goto("/products/slow");
    await expect(page.getByTestId("loading-spinner")).toBeVisible();
    await expect(page.getByTestId("product-name")).toBeVisible({ timeout: 10000 });
    await expect(page.getByTestId("loading-spinner")).not.toBeVisible();
  });
});

test.describe("Error State", () => {
  test("displays error boundary for thrown errors", async ({ page }) => {
    await page.goto("/products/error");
    await expect(page.getByTestId("error-container")).toBeVisible();
  });

  test("error boundary shows error message", async ({ page }) => {
    await page.goto("/products/error");
    await expect(page.getByTestId("error-message")).toContainText("went wrong");
  });

  test("error boundary has retry button", async ({ page }) => {
    await page.goto("/products/error");
    await expect(page.getByTestId("retry-button")).toBeVisible();
  });

  test("retry button attempts to reload", async ({ page }) => {
    await page.goto("/products/error");
    await expect(page.getByTestId("error-container")).toBeVisible();

    // Click retry - it should attempt to re-render
    await page.getByTestId("retry-button").click();

    // Error should still show (since the error condition persists)
    await expect(page.getByTestId("error-container")).toBeVisible();
  });
});

test.describe("Not Found State", () => {
  test("displays not-found for missing products", async ({ page }) => {
    await page.goto("/products/nonexistent");
    await expect(page.getByTestId("not-found-container")).toBeVisible();
  });

  test("not-found shows appropriate message", async ({ page }) => {
    await page.goto("/products/nonexistent");
    await expect(page.getByTestId("not-found-message")).toContainText("not found");
  });

  test("not-found has link back to products", async ({ page }) => {
    await page.goto("/products/nonexistent");
    await expect(page.getByTestId("back-link")).toBeVisible();
  });
});

test.describe("Success State", () => {
  test("displays product for valid ID", async ({ page }) => {
    await page.goto("/products/1");
    await expect(page.getByTestId("product-name")).toBeVisible();
  });

  test("shows product details", async ({ page }) => {
    await page.goto("/products/1");
    await expect(page.getByTestId("product-name")).toHaveText("Product 1");
    await expect(page.getByTestId("product-price")).toBeVisible();
  });

  test("different products show different data", async ({ page }) => {
    await page.goto("/products/1");
    const name1 = await page.getByTestId("product-name").textContent();

    await page.goto("/products/2");
    const name2 = await page.getByTestId("product-name").textContent();

    expect(name1).not.toBe(name2);
  });
});
