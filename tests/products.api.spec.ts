import { test, expect } from "@playwright/test";

test("GET /products returns status 200", async ({ request }) => {
  const res = await request.get("/products");
  expect(res.status()).toBe(200);
});

test("GET /products returns JSON", async ({ request }) => {
  const res = await request.get("/products");
  expect(res.headers()["content-type"]).toContain("application/json");
});

test("GET /products returns a non-empty data array", async ({ request }) => {
  const res = await request.get("/products");
  const body = await res.json();
  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);
});

test("first product has a name and a price", async ({ request }) => {
  const res = await request.get("/products");
  const body = await res.json();
  const first = body.data[0];
  expect(first.name).toBeTruthy();
  expect(first.price).toBeDefined();
});
