import { test, expect } from "@playwright/test";

const email = "week15-test-123@example.com";
const password = "Welcome-01-Test!";

test("login with demo customer returns 200 and an access_token", async ({
  request,
}) => {
  const res = await request.post("/users/login", { data: { email, password } });
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.access_token).toBeTruthy();
});

test("login with wrong password is rejected", async ({ request }) => {
  const res = await request.post("/users/login", {
    data: {
      email: "nobody-" + Date.now() + "@example.com",
      password: "wrong-password",
    },
  });
  expect(res.status()).toBe(401);
});

test("GET /users/me with token returns the customer's email", async ({
  request,
}) => {
  const loginRes = await request.post("/users/login", {
    data: { email, password },
  });
  const { access_token } = await loginRes.json();

  const res = await request.get("/users/me", {
    headers: { Authorization: "Bearer " + access_token },
  });
  expect(res.status()).toBe(200);
  const me = await res.json();
  expect(me.email).toBe(email);
});

test("GET /users/me without a token is rejected", async ({ request }) => {
  const res = await request.get("/users/me");
  expect(res.status()).toBe(401);
});
