import { expect, test, type BrowserContext, type Page } from "@playwright/test";

/**
 * The 30 storefront checks. They run in order on one browser tab because the
 * cart and wishlist built up early on are checked again later (persistence,
 * cart page, language switch).
 */
test.describe.configure({ mode: "serial", timeout: 60_000 });

let ctx: BrowserContext;
let p: Page;
const errors: string[] = [];
const main = () => p.locator("main");

test.beforeAll(async ({ browser }) => {
  ctx = await browser.newContext({ viewport: { width: 1280, height: 860 } });
  p = await ctx.newPage();
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("404")) errors.push(m.text());
  });
});

test.afterAll(async () => {
  await ctx.close();
});

test.describe("Cart", () => {
  test("Add to bag opens cart drawer", async () => {
    await p.goto("/en/product/cedre-nu", { waitUntil: "networkidle" });
    await p.getByRole("radio", { name: /50 ml/ }).click({ force: true });
    await p.getByRole("button", { name: "Add to bag" }).click();
    await expect(p.getByRole("dialog", { name: /Your bag/ })).toBeVisible();
  });

  test("Drawer shows Cèdre Nu 50 ml $195", async () => {
    await expect(p.getByRole("dialog")).toContainText("Cèdre Nu");
    await expect(p.getByRole("dialog")).toContainText("$195");
  });

  test("Quantity +1 updates subtotal to $390", async () => {
    await p.getByRole("button", { name: /Increase quantity of Cèdre Nu/ }).click();
    await expect(p.getByRole("dialog")).toContainText("$390");
  });

  test("Escape closes drawer", async () => {
    await p.keyboard.press("Escape");
    await expect(p.locator("[role=dialog]")).toHaveCount(0, { timeout: 3000 });
  });

  test("Header bag count shows 2", async () => {
    await expect(p.getByRole("button", { name: /Bag, 2 items/ })).toBeVisible();
  });

  test("Cart persists after reload", async () => {
    await p.reload({ waitUntil: "networkidle" });
    await expect(p.getByRole("button", { name: /Bag, 2 items/ })).toBeVisible();
  });
});

test.describe("Wishlist and cart page", () => {
  test("Wishlist count 1", async () => {
    await p.getByRole("button", { name: /Add to wishlist: Cèdre Nu/ }).first().click();
    await expect(p.getByRole("link", { name: /Wishlist, 1 item/ })).toBeVisible();
  });

  test("Wishlist page lists product", async () => {
    await p.goto("/en/wishlist", { waitUntil: "networkidle" });
    await expect(main()).toContainText("Cèdre Nu");
  });

  test("Cart page totals: $390 subtotal, free delivery", async () => {
    await p.goto("/en/cart", { waitUntil: "networkidle" });
    await expect(main()).toContainText("$390");
    await expect(main()).toContainText("Complimentary");
  });

  test("Checkout opens demo dialog", async () => {
    await p.getByRole("button", { name: "Checkout" }).click();
    await expect(p.getByRole("dialog", { name: /Checkout is not available/ })).toBeVisible();
    await p.getByRole("button", { name: "Understood" }).last().click();
  });
});

test.describe("Shop: filters, sorting, search", () => {
  test("Shop shows 14 fragrances", async () => {
    await p.goto("/en/shop", { waitUntil: "networkidle" });
    await expect(main()).toContainText("14 fragrances");
  });

  test("Family filter Amber -> URL + 3 results", async () => {
    await p.getByLabel("Amber").first().click({ force: true });
    await expect(p).toHaveURL(/family=amber/);
    await expect(main()).toContainText("3 fragrances");
  });

  test("Sort param in URL", async () => {
    await p.getByLabel("Sort by").selectOption("price-asc");
    await expect(p).toHaveURL(/sort=price-asc/);
  });

  test("Search 'oud' + amber narrows results", async () => {
    await p.getByRole("searchbox", { name: "Search fragrances" }).fill("oud");
    await expect(p).toHaveURL(/q=oud/);
    await expect(main()).toContainText(/[123] fragrance/);
  });

  test("Empty state shown", async () => {
    await p.goto("/en/shop?q=zzzz", { waitUntil: "networkidle" });
    await expect(main()).toContainText("Nothing matches yet");
  });

  test("Reset restores results", async () => {
    await p.getByRole("button", { name: "Reset filters" }).click();
    await expect(main()).toContainText("14 fragrances");
  });

  test("RU search 'ирис' finds results", async () => {
    await p.goto("/ru/shop?q=" + encodeURIComponent("ирис"), { waitUntil: "networkidle" });
    await expect(main()).toContainText(/\d+ аромат/);
    await expect(main()).not.toContainText("Ничего не найдено");
  });

  test("Search overlay finds Vétiver de Cendre", async () => {
    await p.goto("/en", { waitUntil: "networkidle" });
    await p.getByRole("button", { name: "Search" }).click();
    const box = p.getByRole("dialog").getByRole("searchbox");
    await expect(box).toBeFocused();
    await box.pressSequentially("vetiver");
    await expect(p.getByRole("dialog")).toContainText("Vétiver de Cendre");
  });

  test("Enter goes to /en/shop?q=vetiver", async () => {
    await p.keyboard.press("Enter");
    await expect(p).toHaveURL(/\/en\/shop\?q=vetiver/);
  });
});

test.describe("Language", () => {
  test("Locale switch -> /ru/product/velours-noir", async () => {
    await p.goto("/en/product/velours-noir", { waitUntil: "networkidle" });
    await p.getByRole("button", { name: /^ru\b.*Русский/ }).first().click();
    await expect(p).toHaveURL(/\/ru\/product\/velours-noir$/);
  });

  test("Russian content shown", async () => {
    await expect(main()).toContainText(/добавить в корзину/i);
  });

  test("Cart persists across locales", async () => {
    await expect(p.getByRole("button", { name: /Корзина, 2 товара/ })).toBeVisible();
  });
});

test.describe("Forms", () => {
  test("Contact: RU error summary for 5 fields", async () => {
    await p.goto("/ru/contact", { waitUntil: "networkidle" });
    await p.getByRole("button", { name: "Отправить" }).click();
    await expect(main()).toContainText("Исправьте 5 полей");
  });

  test("Contact success state", async () => {
    await p.getByRole("textbox", { name: "Имя и фамилия" }).fill("Анна Иванова");
    await p.getByRole("textbox", { name: "Электронная почта" }).fill("anna@example.com");
    await p.getByLabel("Тема").selectOption("advice");
    await p.getByRole("textbox", { name: "Сообщение", exact: true }).fill("Подскажите, пожалуйста, аромат на зиму.");
    await p.getByRole("checkbox").check();
    await p.getByRole("button", { name: "Отправить" }).click();
    await expect(main()).toContainText("Спасибо, Анна");
  });

  test("Newsletter invalid email error", async () => {
    await p.locator("footer input[type=email]").fill("bad");
    await p.locator("footer button[type=submit]").click();
    await expect(p.locator("footer")).toContainText("Введите корректный");
  });

  test("Newsletter success", async () => {
    await p.locator("footer input[type=email]").fill("a@b.co");
    await p.locator("footer button[type=submit]").click();
    await expect(p.locator("footer")).toContainText("Спасибо");
  });
});

test.describe("Mobile and links", () => {
  let m: Page;
  test.beforeAll(async () => {
    m = await ctx.newPage();
    await m.setViewportSize({ width: 390, height: 844 });
  });

  test("Mobile menu navigates to Collections", async () => {
    await m.goto("/en", { waitUntil: "networkidle" });
    await m.getByRole("button", { name: "Open menu" }).click();
    await m.getByRole("dialog").getByRole("link", { name: "Collections" }).click();
    await expect(m).toHaveURL(/\/en\/collections$/);
  });

  test("Mobile filter drawer opens", async () => {
    await m.goto("/en/shop", { waitUntil: "networkidle" });
    await m.getByRole("button", { name: /^Filters/ }).click();
    await expect(m.getByRole("dialog", { name: "Filters" })).toBeVisible();
  });

  test("Internal links OK", async ({ request }) => {
    test.setTimeout(120_000);
    const links = new Set<string>();
    for (const path of ["/en", "/ru", "/en/shop", "/en/about", "/ru/contact", "/en/collections"]) {
      await m.goto(path, { waitUntil: "load" });
      const hrefs = await m.$$eval("a[href^='/']", (as) => as.map((a) => a.getAttribute("href") ?? ""));
      hrefs.forEach((h) => links.add(h.split("#")[0]));
    }
    const bad: string[] = [];
    for (const l of links) {
      const r = await request.get(l, { maxRedirects: 0 });
      if (r.status() >= 400) bad.push(`${l} ${r.status()}`);
    }
    expect(links.size).toBeGreaterThan(30);
    expect(bad).toEqual([]);
  });

  test("No uncaught page errors or CSP violations", async () => {
    expect(errors).toEqual([]);
  });
});
