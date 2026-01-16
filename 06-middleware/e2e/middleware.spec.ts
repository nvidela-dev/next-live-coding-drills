import { test, expect } from "@playwright/test";

test.describe("Middleware - Authentication Redirect", () => {
  test("redirects unauthenticated users from /dashboard to /login", async ({
    page,
  }) => {
    await page.goto("/dashboard");
    await expect(page).toHaveURL("/login");
  });

  test("redirects unauthenticated users from /admin to /login", async ({
    page,
  }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL("/login");
  });

  test("allows access to /dashboard with auth cookie", async ({
    page,
    context,
  }) => {
    await context.addCookies([
      { name: "auth-token", value: "valid-token", url: "http://localhost:3000" },
    ]);

    await page.goto("/dashboard");
    await expect(page).toHaveURL("/dashboard");
    await expect(page.getByTestId("page-title")).toHaveText("Dashboard");
  });

  test("allows access to /admin with admin role", async ({ page, context }) => {
    await context.addCookies([
      { name: "auth-token", value: "valid-token", url: "http://localhost:3000" },
      { name: "user-role", value: "admin", url: "http://localhost:3000" },
    ]);

    await page.goto("/admin");
    await expect(page).toHaveURL("/admin");
    await expect(page.getByTestId("page-title")).toHaveText("Admin");
  });

  test("redirects non-admin users from /admin to /dashboard", async ({
    page,
    context,
  }) => {
    await context.addCookies([
      { name: "auth-token", value: "valid-token", url: "http://localhost:3000" },
      { name: "user-role", value: "user", url: "http://localhost:3000" },
    ]);

    await page.goto("/admin");
    await expect(page).toHaveURL("/dashboard");
  });
});

test.describe("Middleware - Public Routes", () => {
  test("allows access to home page without auth", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL("/");
    await expect(page.getByTestId("page-title")).toHaveText("Home");
  });

  test("allows access to login page without auth", async ({ page }) => {
    await page.goto("/login");
    await expect(page).toHaveURL("/login");
    await expect(page.getByTestId("page-title")).toHaveText("Login");
  });

  test("redirects logged-in users from /login to /dashboard", async ({
    page,
    context,
  }) => {
    await context.addCookies([
      { name: "auth-token", value: "valid-token", url: "http://localhost:3000" },
    ]);

    await page.goto("/login");
    await expect(page).toHaveURL("/dashboard");
  });
});

test.describe("Middleware - Headers", () => {
  test("adds x-request-id header to all responses", async ({ request }) => {
    const response = await request.get("/");
    expect(response.headers()["x-request-id"]).toBeDefined();
  });

  test("x-request-id is unique per request", async ({ request }) => {
    const response1 = await request.get("/");
    const response2 = await request.get("/");

    expect(response1.headers()["x-request-id"]).not.toBe(
      response2.headers()["x-request-id"]
    );
  });

  test("adds x-middleware-processed header", async ({ request }) => {
    const response = await request.get("/api/user");
    expect(response.headers()["x-middleware-processed"]).toBe("true");
  });
});

test.describe("Middleware - Matcher", () => {
  test("middleware does not run on static assets", async ({ request }) => {
    // Static assets shouldn't have middleware headers
    const response = await request.get("/_next/static/test.js", {
      failOnStatusCode: false,
    });
    // 404 is fine, we're just checking middleware doesn't add headers
    expect(response.headers()["x-middleware-processed"]).toBeUndefined();
  });
});
