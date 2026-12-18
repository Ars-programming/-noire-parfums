import { expect, test } from "@playwright/test";

test.describe("HTTP status codes", () => {
  const notFound = [
    "/en/product/does-not-exist",
    "/ru/product/does-not-exist",
    "/en/collections/does-not-exist",
    "/ru/collections/does-not-exist",
    "/en/product/velours-noir/extra",
    "/en/unknown-page",
    "/ru/a/b/c",
  ];
  for (const path of notFound) {
    test(`404 for ${path}`, async ({ request }) => {
      const res = await request.get(path, { maxRedirects: 0 });
      expect(res.status()).toBe(404);
      expect(await res.text()).toContain('name="robots" content="noindex"');
    });
  }

  const ok = ["/en", "/ru", "/en/shop", "/ru/product/velours-noir", "/en/collections/absolus", "/sitemap.xml", "/robots.txt"];
  for (const path of ok) {
    test(`200 for ${path}`, async ({ request }) => {
      const res = await request.get(path, { maxRedirects: 0 });
      expect(res.status()).toBe(200);
    });
  }

  test("localized 404 page in Russian", async ({ page }) => {
    const res = await page.goto("/ru/product/does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.locator("main")).toContainText(/испарилась/i);
  });
});

test.describe("Security headers", () => {
  for (const path of ["/en", "/ru/product/velours-noir", "/en/product/does-not-exist"]) {
    test(`headers on ${path}`, async ({ request }) => {
      const h = (await request.get(path, { maxRedirects: 0 })).headers();
      expect(h["content-security-policy"]).toContain("default-src 'self'");
      expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
      expect(h["x-frame-options"]).toBe("DENY");
      expect(h["x-content-type-options"]).toBe("nosniff");
      expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
      expect(h["permissions-policy"]).toContain("camera=()");
      expect(h["strict-transport-security"]).toContain("max-age=63072000");
      expect(h["x-powered-by"]).toBeUndefined();
    });
  }
});
