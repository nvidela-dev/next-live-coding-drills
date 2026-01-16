import { test, expect } from "@playwright/test";

test.describe("Server Actions - Add Todo", () => {
  test("form submits and adds new todo", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("todo-input").fill("Buy groceries");
    await page.getByTestId("add-button").click();

    await expect(page.getByTestId("todo-item")).toContainText("Buy groceries");
  });

  test("form clears after submission", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("todo-input").fill("Test todo");
    await page.getByTestId("add-button").click();

    await expect(page.getByTestId("todo-input")).toHaveValue("");
  });

  test("shows validation error for empty input", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("add-button").click();

    await expect(page.getByTestId("error-message")).toBeVisible();
    await expect(page.getByTestId("error-message")).toContainText("required");
  });

  test("multiple todos can be added", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("todo-input").fill("First");
    await page.getByTestId("add-button").click();

    await page.getByTestId("todo-input").fill("Second");
    await page.getByTestId("add-button").click();

    await expect(page.getByTestId("todo-item")).toHaveCount(2);
  });
});

test.describe("Server Actions - Toggle Todo", () => {
  test("clicking todo toggles completion", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("todo-input").fill("Toggle me");
    await page.getByTestId("add-button").click();

    const todo = page.getByTestId("todo-item");
    await expect(todo).not.toHaveClass(/completed/);

    await todo.getByTestId("toggle-button").click();
    await expect(todo).toHaveClass(/completed/);

    await todo.getByTestId("toggle-button").click();
    await expect(todo).not.toHaveClass(/completed/);
  });
});

test.describe("Server Actions - Delete Todo", () => {
  test("delete button removes todo", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("todo-input").fill("Delete me");
    await page.getByTestId("add-button").click();

    await expect(page.getByTestId("todo-item")).toHaveCount(1);

    await page.getByTestId("delete-button").click();

    await expect(page.getByTestId("todo-item")).toHaveCount(0);
  });

  test("deletes correct todo when multiple exist", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("todo-input").fill("Keep me");
    await page.getByTestId("add-button").click();

    await page.getByTestId("todo-input").fill("Delete me");
    await page.getByTestId("add-button").click();

    const todos = page.getByTestId("todo-item");
    await todos.last().getByTestId("delete-button").click();

    await expect(page.getByTestId("todo-item")).toHaveCount(1);
    await expect(page.getByTestId("todo-item")).toContainText("Keep me");
  });
});

test.describe("Server Actions - Form State", () => {
  test("shows pending state during submission", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("todo-input").fill("Slow todo");

    // Start the click but don't await
    const clickPromise = page.getByTestId("add-button").click();

    // Check for pending indicator
    await expect(page.getByTestId("pending-indicator")).toBeVisible();

    await clickPromise;
  });

  test("displays todo count", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("todo-count")).toHaveText("0");

    await page.getByTestId("todo-input").fill("One");
    await page.getByTestId("add-button").click();
    await expect(page.getByTestId("todo-count")).toHaveText("1");

    await page.getByTestId("todo-input").fill("Two");
    await page.getByTestId("add-button").click();
    await expect(page.getByTestId("todo-count")).toHaveText("2");
  });
});
