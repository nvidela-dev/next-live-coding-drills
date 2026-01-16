import { test, expect } from "@playwright/test";

test.describe("Server Components", () => {
  test("displays server-rendered timestamp", async ({ page }) => {
    await page.goto("/");
    const timestamp = page.getByTestId("server-timestamp");
    await expect(timestamp).toBeVisible();
    // Timestamp should be present in initial HTML (server-rendered)
    const text = await timestamp.textContent();
    expect(text).toMatch(/\d+/);
  });

  test("displays server message", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("server-message")).toHaveText(
      "Hello from the server!"
    );
  });

  test("server component inside client card displays correctly", async ({
    page,
  }) => {
    await page.goto("/");
    // ServerMessage should be inside the Card
    const card = page.getByTestId("info-card");
    await expect(card).toBeVisible();
    await expect(card.getByTestId("server-message")).toBeVisible();
  });
});

test.describe("Client Components", () => {
  test("counter starts at 0", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("counter-value")).toHaveText("0");
  });

  test("counter increments on click", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("increment-button").click();
    await expect(page.getByTestId("counter-value")).toHaveText("1");
  });

  test("counter decrements on click", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("increment-button").click();
    await page.getByTestId("increment-button").click();
    await page.getByTestId("decrement-button").click();
    await expect(page.getByTestId("counter-value")).toHaveText("1");
  });

  test("card has interactive toggle", async ({ page }) => {
    await page.goto("/");
    const card = page.getByTestId("info-card");
    const content = card.getByTestId("card-content");

    // Content should be visible initially
    await expect(content).toBeVisible();

    // Toggle should hide content
    await card.getByTestId("card-toggle").click();
    await expect(content).not.toBeVisible();

    // Toggle again should show content
    await card.getByTestId("card-toggle").click();
    await expect(content).toBeVisible();
  });
});

test.describe("Component Composition", () => {
  test("page has both server and client content", async ({ page }) => {
    await page.goto("/");

    // Server content
    await expect(page.getByTestId("server-timestamp")).toBeVisible();
    await expect(page.getByTestId("server-message")).toBeVisible();

    // Client interactivity
    await page.getByTestId("increment-button").click();
    await expect(page.getByTestId("counter-value")).toHaveText("1");
  });

  test("multiple counters work independently", async ({ page }) => {
    await page.goto("/");

    const counters = page.getByTestId("counter");
    await expect(counters).toHaveCount(2);

    // Click first counter twice
    await counters.first().getByTestId("increment-button").click();
    await counters.first().getByTestId("increment-button").click();

    // Click second counter once
    await counters.last().getByTestId("increment-button").click();

    // Values should be independent
    await expect(
      counters.first().getByTestId("counter-value")
    ).toHaveText("2");
    await expect(
      counters.last().getByTestId("counter-value")
    ).toHaveText("1");
  });
});
