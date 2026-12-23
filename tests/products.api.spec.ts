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

test("GET /products/{id} returns the same name as in the list", async ({
  request,
}) => {
  const listRes = await request.get("/products");
  const list = await listRes.json();
  const first = list.data[0];

  const res = await request.get(`/products/${first.id}`);
  expect(res.status()).toBe(200);
  const product = await res.json();
  expect(product.name).toBe(first.name);
});

test("GET /products/does-not-exist returns an error status", async ({
  request,
}) => {
  const res = await request.get("/products/does-not-exist");
  expect(res.status()).toBe(404);
});

test("GET /products?page=2 returns current_page 2", async ({ request }) => {
  const res = await request.get("/products", { params: { page: 2 } });
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.current_page).toBe(2);
});

test("page 1 and page 2 give different products", async ({ request }) => {
  const res1 = await request.get("/products", { params: { page: 1 } });
  const res2 = await request.get("/products", { params: { page: 2 } });
  const body1 = await res1.json();
  const body2 = await res2.json();

  const ids1 = body1.data.map((p: { id: string }) => p.id);
  const ids2 = body2.data.map((p: { id: string }) => p.id);

  expect(ids2.length).toBeGreaterThan(0);
  expect(ids2.some((id: string) => ids1.includes(id))).toBe(false);
});
