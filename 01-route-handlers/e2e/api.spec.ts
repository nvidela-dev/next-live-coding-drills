import { test, expect } from "@playwright/test";

test.describe("Route Handlers - /api/items", () => {
  test.describe("GET /api/items", () => {
    test("returns empty array initially", async ({ request }) => {
      const response = await request.get("/api/items");
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("application/json");
      const data = await response.json();
      expect(Array.isArray(data)).toBe(true);
    });

    test("returns items after creation", async ({ request }) => {
      // Create an item first
      await request.post("/api/items", {
        data: { name: "Test Item" },
      });

      const response = await request.get("/api/items");
      expect(response.status()).toBe(200);
      const data = await response.json();
      expect(data.length).toBeGreaterThan(0);
    });
  });

  test.describe("POST /api/items", () => {
    test("creates a new item", async ({ request }) => {
      const response = await request.post("/api/items", {
        data: { name: "New Item" },
      });

      expect(response.status()).toBe(201);
      const data = await response.json();
      expect(data).toHaveProperty("id");
      expect(data.name).toBe("New Item");
    });

    test("returns 400 for missing name", async ({ request }) => {
      const response = await request.post("/api/items", {
        data: {},
      });

      expect(response.status()).toBe(400);
      const data = await response.json();
      expect(data).toHaveProperty("error");
    });
  });
});

test.describe("Route Handlers - /api/items/[id]", () => {
  test.describe("GET /api/items/[id]", () => {
    test("returns a single item by ID", async ({ request }) => {
      // Create an item first
      const createResponse = await request.post("/api/items", {
        data: { name: "Specific Item" },
      });
      const created = await createResponse.json();

      const response = await request.get(`/api/items/${created.id}`);
      expect(response.status()).toBe(200);
      const data = await response.json();
      expect(data.id).toBe(created.id);
      expect(data.name).toBe("Specific Item");
    });

    test("returns 404 for non-existent ID", async ({ request }) => {
      const response = await request.get("/api/items/non-existent-id");
      expect(response.status()).toBe(404);
      const data = await response.json();
      expect(data).toHaveProperty("error");
    });
  });

  test.describe("PUT /api/items/[id]", () => {
    test("updates an existing item", async ({ request }) => {
      // Create an item first
      const createResponse = await request.post("/api/items", {
        data: { name: "Original Name" },
      });
      const created = await createResponse.json();

      const response = await request.put(`/api/items/${created.id}`, {
        data: { name: "Updated Name" },
      });

      expect(response.status()).toBe(200);
      const data = await response.json();
      expect(data.id).toBe(created.id);
      expect(data.name).toBe("Updated Name");
    });

    test("returns 404 for non-existent ID", async ({ request }) => {
      const response = await request.put("/api/items/non-existent-id", {
        data: { name: "Updated" },
      });
      expect(response.status()).toBe(404);
    });

    test("returns 400 for missing name", async ({ request }) => {
      const createResponse = await request.post("/api/items", {
        data: { name: "Test" },
      });
      const created = await createResponse.json();

      const response = await request.put(`/api/items/${created.id}`, {
        data: {},
      });
      expect(response.status()).toBe(400);
    });
  });

  test.describe("DELETE /api/items/[id]", () => {
    test("deletes an existing item", async ({ request }) => {
      // Create an item first
      const createResponse = await request.post("/api/items", {
        data: { name: "To Delete" },
      });
      const created = await createResponse.json();

      const response = await request.delete(`/api/items/${created.id}`);
      expect(response.status()).toBe(204);

      // Verify it's deleted
      const getResponse = await request.get(`/api/items/${created.id}`);
      expect(getResponse.status()).toBe(404);
    });

    test("returns 404 for non-existent ID", async ({ request }) => {
      const response = await request.delete("/api/items/non-existent-id");
      expect(response.status()).toBe(404);
    });
  });
});
