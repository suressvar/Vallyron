import { test, expect } from "@playwright/test";
import { createServer } from "node:http";
import { once } from "node:events";
import axe from "axe-core";
import { pages } from "../src/config/site";
import { menu } from "../src/content/navigation";

declare global {
  interface Window {
    axe: typeof axe;
  }
}
test("routes, navigation targets, metadata, accessibility and layout", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const targets = new Set<string>(),
    links = new Set<string>(),
    titles = new Set<string>();
  for (const route of Object.keys(pages)) {
    expect((await page.goto(route))?.status()).toBe(200);
    await page.reload();
    titles.add(await page.title());
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /.+/,
    );
    targets.add(route);
    for (const id of await page
      .locator("[id]")
      .evaluateAll((nodes) => nodes.map((n) => n.id)))
      targets.add(route + "#" + id);
    for (const href of await page
      .locator("a")
      .evaluateAll((nodes) =>
        nodes.map(
          (a) =>
            (a as HTMLAnchorElement).pathname + (a as HTMLAnchorElement).hash,
        ),
      ))
      links.add(href);
    for (const width of [320, 375, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      expect
        .soft(
          await page.evaluate(() => document.documentElement.scrollWidth),
          route + " " + width,
        )
        .toBeLessThanOrEqual(width);
      if (width === 320 || width === 1440) {
        await page.addScriptTag({ content: axe.source });
        const failures = await page.evaluate(async () =>
          (await window.axe.run()).violations.map((v) => [
            v.id,
            v.nodes.map((n) => n.target),
          ]),
        );
        expect.soft(failures, route + " " + width).toEqual([]);
      }
    }
  }
  expect([...links].filter((link) => !targets.has(link))).toEqual([]);
  expect(titles.size).toBe(Object.keys(pages).length);
  expect(errors).toEqual([]);
  for (const removed of [
    "/missing-page",
    "/services",
    "/services/software",
    "/services/hardware",
    "/products",

    "/products/our-own-products",
    "/products/built-with-clients",
    "/company/about",
    "/research",
  ]) {
    expect((await page.goto(removed))?.status()).toBe(404);
  }
});

test("desktop hover switches groups and keeps submenu links reachable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 720 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary" });
  const services = nav.getByRole("button", { name: "Services" });
  const products = nav.getByRole("button", { name: "Products" });
  const software = nav.getByRole("link", { name: "Software Engineering" });
  const embedded = nav.getByRole("link", { name: "Embedded Systems" });
  const ourProducts = nav.getByRole("link", { name: "Our Products" });
  const hero = page.getByRole("heading", { level: 1 });
  const menuCenter = await nav.evaluate((element) => {
    const { x, width } = element.getBoundingClientRect();
    return x + width / 2;
  });
  expect(menuCenter).toBeCloseTo(512, 0);
  const heroTop = await hero.evaluate(
    (element) => element.getBoundingClientRect().top,
  );

  await services.hover();
  await expect(services).toHaveAttribute("aria-expanded", "true");
  const photo = nav.locator("#Services img");
  await expect(photo).toBeVisible();
  await expect(photo).toHaveJSProperty("complete", true);
  expect(
    await photo.evaluate((image: HTMLImageElement) => image.naturalWidth),
  ).toBeGreaterThan(0);
  const softwareBounds = (await software.boundingBox())!;
  const embeddedBounds = (await embedded.boundingBox())!;
  expect(embeddedBounds.x).toBe(softwareBounds.x);
  expect((await photo.boundingBox())!.x).toBeGreaterThan(
    softwareBounds.x + softwareBounds.width,
  );
  await software.hover();
  await expect(software).toBeVisible();
  expect(
    await hero.evaluate((element) => element.getBoundingClientRect().top),
  ).toBe(heroTop);

  await products.hover();
  await expect(services).toHaveAttribute("aria-expanded", "false");
  await expect(ourProducts).toBeVisible();
  await page.mouse.move(10, 600);
  await expect(products).toHaveAttribute("aria-expanded", "false");

  await services.hover();
  await page.keyboard.press("Escape");
  await expect(services).toHaveAttribute("aria-expanded", "false");

  await products.click();
  await expect(products).toHaveAttribute("aria-expanded", "true");
  await ourProducts.click();
  await expect(page).toHaveURL(/\/products\/our-products$/);
});

for (const width of [320, 1440])
  test("keyboard and history " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 720 });
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.locator(".skip")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
    const faq = page.locator("#faq");
    const questions = faq.locator("summary");
    await expect(faq.locator("details").first()).toHaveAttribute("open", "");
    await questions.nth(1).press("Enter");
    await expect(faq.locator("details[open]")).toHaveCount(1);
    await expect(faq.locator("details").nth(1)).toHaveAttribute("open", "");
    if (width === 320)
      await page.getByRole("button", { name: "Menu" }).press("Enter");
    await expect(
      page.getByRole("navigation", { name: "Primary" }).getByRole("button"),
    ).toHaveText(["Products", "Services", "Solutions", "Company"]);
    const button = page.getByRole("button", { name: "Services" });
    await button.press("Enter");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Escape");
    await expect(button).toBeFocused();
    await button.press("Enter");
    await expect(page.locator("header").getByText("All Services")).toHaveCount(
      0,
    );
    await page
      .locator("header")
      .getByText("Software Engineering", { exact: true })
      .click();
    await expect(page).toHaveURL(/\/services\/software-engineering$/);
    if (width === 320)
      await page.getByRole("button", { name: "Menu" }).press("Enter");
    await expect(button).toHaveAttribute("data-active", "true");
    await page.goBack();
    await expect(page).toHaveURL(/\/#main$/);
    await page.goForward();
    await expect(page).toHaveURL(/\/services\/software-engineering$/);
  });

test("local webhook, validation, retry and consent", async ({
  page,
  request,
}) => {
  let count = 0;
  const server = createServer(async (req, res) => {
    let body = "";
    for await (const chunk of req) body += chunk;
    const valid =
      req.headers.authorization === "Bearer local-test" &&
      JSON.parse(body).topic === "Software";
    if (valid && ++count === 2) {
      res.writeHead(201, { "Content-Type": "application/json" }).end(
        JSON.stringify({
          sent: true,
          receipt: "local-receipt",
          idempotencyKey: req.headers["idempotency-key"],
        }),
      );
    } else res.writeHead(500).end();
  });
  server.listen(3211, "127.0.0.1");
  await once(server, "listening");
  try {
    expect((await request.post("/api/enquiries", { data: {} })).status()).toBe(
      422,
    );
    expect((await request.post("/api/incubation", { data: {} })).status()).toBe(
      422,
    );
    await page.goto("/company/contact?topic=software");
    await expect(page.locator("#requirement")).toHaveValue("Software");
    const submit = page.locator("button[type=submit]");
    await submit.click();
    await expect(page.locator("#name")).toBeFocused();
    await page.locator("#name").fill("Local Test");
    await page.locator("#email").fill("qa@example.invalid");
    await page.locator("#description").fill("Local only");
    await page.locator("#consent").check();
    await submit.click();
    await expect(page.getByRole("status")).toContainText("could not");
    await submit.click();
    await expect(page.getByRole("status")).toContainText("has been sent");
    expect(count).toBe(2);
    await page.goto("/products/incubation");
    await page.locator("#idea-name").fill("Incubation Test");
    await page.locator("#idea-email").fill("idea@example.invalid");
    await page.locator("#idea-description").fill("Local incubation idea");
    await page.locator("#idea-consent").check();
    await page.locator("button[type=submit]").click();
    await expect(page.getByRole("status")).toContainText("could not be sent");
  } finally {
    server.close();
  }
});

test("local initial paint and layout shift sample", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const route of [
    "/",
    "/services/software-engineering",
    "/company/contact",
  ]) {
    await page.goto(route);
    const metrics = await page.evaluate(async () => {
      let lcp = 0,
        shift = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) lcp = entry.startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries())
          shift += (entry as PerformanceEntry & { value: number }).value;
      }).observe({ type: "layout-shift", buffered: true });
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return { lcp, shift };
    });
    console.log(route, metrics);
    expect(metrics.lcp).toBeGreaterThan(0);
  }
});

test("receipt contract, idempotency and API rejection", async ({ request }) => {
  const { randomUUID } = await import("node:crypto");
  const seen = new Set<string>();
  let calls = 0;
  let mode = "negative";
  const server = createServer(async (req, res) => {
    for await (const chunk of req) void chunk;
    calls++;
    const key = String(req.headers["idempotency-key"]);
    expect(req.headers.authorization).toBe("Bearer local-test");
    if (mode === "negative") {
      res
        .writeHead(200, { "Content-Type": "application/json" })
        .end(JSON.stringify({ sent: false }));
    } else if (mode === "queued") {
      res.writeHead(202).end();
    } else if (mode === "empty") {
      res.writeHead(204).end();
    } else if (mode === "disconnect") {
      seen.add(key);
      res.destroy();
    } else {
      seen.add(key);
      res.writeHead(201, { "Content-Type": "application/json" }).end(
        JSON.stringify({
          sent: true,
          receipt: "local-" + key,
          idempotencyKey: key,
        }),
      );
    }
  });
  server.listen(3211, "127.0.0.1");
  await once(server, "listening");
  const data = {
    name: "Synthetic Test",
    email: "qa@example.invalid",
    description: "Synthetic only",
    requirement: "Software",
    consent: true,
    topic: "software",
  };
  const idea = {
    name: "Synthetic Idea",
    email: "idea@example.invalid",
    description: "Synthetic only",
    consent: true,
    stage: "Prototype",
  };
  const key = randomUUID();
  const send = (path: string, payload: object, id = key) =>
    request.post(path, { data: payload, headers: { "Idempotency-Key": id } });
  try {
    expect(
      (
        await request.post("/api/enquiries", {
          data: Buffer.from("{"),
          headers: { "Content-Type": "application/json" },
        })
      ).status(),
    ).toBe(400);
    expect(
      (
        await request.post("/api/enquiries", {
          data: "x",
          headers: { "Content-Type": "text/plain" },
        })
      ).status(),
    ).toBe(415);
    expect(
      (
        await request.post("/api/enquiries", {
          data: { ...data, description: "x".repeat(33000) },
        })
      ).status(),
    ).toBe(413);
    expect(
      (
        await request.post("/api/enquiries", {
          data,
          headers: { "Sec-Fetch-Site": "cross-site" },
        })
      ).status(),
    ).toBe(403);
    expect(
      (await send("/api/incubation", { ...idea, consent: "true" })).status(),
    ).toBe(422);
    expect(
      (await send("/api/incubation", { ...idea, stage: "invalid" })).status(),
    ).toBe(422);
    expect((await request.post("/api/enquiries", { data })).status()).toBe(400);
    expect((await send("/api/enquiries", data)).status()).toBe(502);
    mode = "queued";
    const pending = await send("/api/enquiries", data);
    expect(pending.status()).toBe(202);
    expect(await pending.json()).toMatchObject({ sent: false, pending: true });
    mode = "empty";
    expect((await send("/api/enquiries", data)).status()).toBe(502);
    mode = "disconnect";
    expect((await send("/api/enquiries", data)).status()).toBe(502);
    mode = "confirmed";
    const confirmed = await send("/api/enquiries", data);
    expect(await confirmed.json()).toEqual({ sent: true });
    expect(seen.size).toBe(1);
    const before = calls;
    expect(await (await send("/api/enquiries", data)).json()).toEqual({
      sent: true,
    });
    expect(calls).toBe(before);
    expect(
      (
        await send("/api/enquiries", { ...data, description: "different" })
      ).status(),
    ).toBe(409);
    expect(
      await (await send("/api/incubation", idea, randomUUID())).json(),
    ).toEqual({ sent: true });
    expect(seen.size).toBe(2);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test("visibility, service CTAs, story filters, no-JS navigation and indexing", async ({
  page,
  browser,
  request,
}) => {
  for (const [route, topic] of [
    ["software-engineering", "software"],
    ["artificial-intelligence", "ai"],
    ["hardware-engineering", "hardware"],
    ["embedded-systems", "embedded"],
  ]) {
    await page.goto("/services/" + route);
    await expect(
      page.locator("main").getByRole("link", { name: "Let's Build" }),
    ).toHaveAttribute("href", "/company/contact?topic=" + topic);
  }
  for (const topic of ["railway", "estate"]) {
    await page.goto("/company/contact?topic=" + topic);
    await expect(page.locator("main h3")).toHaveCount(0);
    await expect(page.locator("#requirement")).toHaveValue("");
  }
  await expect(
    page.locator("#requirement option").filter({ hasText: "Education" }),
  ).toHaveCount(0);
  await page.goto("/company/stories");
  const filters = page.getByRole("group", { name: "Story categories" });
  await expect(
    filters.getByRole("button", { name: "Engineering" }),
  ).toHaveCount(0);
  await filters.getByRole("button", { name: "Company" }).click();
  await expect(page.locator("main dt")).toHaveCount(1);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(18);
  expect(sitemap).not.toContain("/our-work");
  expect(sitemap).toContain("/products/our-products");
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Disallow: /",
  );
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 720 },
  });
  try {
    const fallback = await context.newPage();
    await fallback.goto("http://127.0.0.1:3212/");
    const nav = fallback.getByRole("navigation", { name: "Site navigation" });
    await nav.getByText("Solutions", { exact: true }).click();
    await expect(
      nav.getByRole("link", { name: "Enterprise Solutions" }),
    ).toBeVisible();
    await nav.getByRole("link", { name: "Enterprise Solutions" }).click();
    await expect(fallback).toHaveURL(/enterprise-solutions$/);
  } finally {
    await context.close();
  }
});

test("rate limiting isolates enquiry and incubation", async ({ request }) => {
  let status = 0;
  for (let n = 0; n < 35; n++) {
    const response = await request.post("/api/enquiries", { data: {} });
    status = response.status();
    if (status === 429) {
      expect(Number(response.headers()["retry-after"])).toBeGreaterThan(0);
      break;
    }
  }
  expect(status).toBe(429);
  expect((await request.post("/api/incubation", { data: {} })).status()).toBe(
    422,
  );
});

test("unconfigured forms fail closed", async ({ page, request }) => {
  const { spawn } = await import("node:child_process");
  const child = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "-H",
      "127.0.0.1",
      "-p",
      "3213",
    ],
    {
      stdio: "inherit",
      env: {
        ...process.env,
        ENQUIRY_WEBHOOK_URL: "",
        ENQUIRY_WEBHOOK_TOKEN: "",
        SUBMISSION_DB_PATH: "",
        ENABLE_SUBMISSIONS: "false",
        ENABLE_LOCAL_SUBMISSIONS: "false",
      },
    },
  );
  const base = "http://127.0.0.1:3213";
  try {
    await expect
      .poll(
        async () => {
          try {
            return (await request.get(base + "/")).status();
          } catch {
            return 0;
          }
        },
        { timeout: 20000 },
      )
      .toBe(200);
    for (const route of ["/company/contact", "/products/incubation"]) {
      await page.goto(base + route);
      await expect(page.locator("button[type=submit]")).toBeDisabled();
    }
    const data = {
      name: "Synthetic",
      email: "qa@example.invalid",
      description: "Local only",
      consent: true,
      requirement: "Software",
    };
    for (const path of ["/api/enquiries", "/api/incubation"]) {
      expect((await request.post(base + path, { data })).status()).toBe(503);
    }
  } finally {
    child.kill();
  }
});

test("footer includes every active navigation destination and reflows", async ({
  page,
}) => {
  await page.goto("/");
  const footer = page.getByRole("navigation", { name: "Footer" });
  for (const group of menu) {
    await expect(
      footer.getByRole("heading", { name: group.label, exact: true }),
    ).toBeVisible();
    for (const [label, href] of group.items ?? []) {
      await expect(
        footer.getByRole("link", { name: label, exact: true }),
      ).toHaveAttribute("href", href);
    }
  }
  for (const width of [320, 375, 768, 1024, 1200, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await footer.evaluate((node) => ({
      client: node.clientWidth,
      scroll: node.scrollWidth,
    }));
    expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client);
  }
  await footer
    .getByRole("link", { name: "Enterprise Solutions", exact: true })
    .click();
  await expect(page).toHaveURL(/\/solutions\/enterprise-solutions$/);
});

test("client projects is the only public portfolio destination", async ({
  page,
  request,
}) => {
  const portfolio = "/products/client-projects";
  const legacy = await request.get("/our-work", { maxRedirects: 0 });
  expect(legacy.status()).toBe(308);
  expect(legacy.headers()["location"]).toBe(portfolio);
  for (const path of [
    "/",
    "/services/software-engineering",
    "/services/artificial-intelligence",
    "/services/hardware-engineering",
    "/services/embedded-systems",
    "/company/stories",
  ]) {
    await page.goto(path);
    await expect(
      page
        .getByRole("navigation", { name: "Footer" })
        .getByRole("link", { name: "Our Work", exact: true }),
    ).toHaveCount(0);
    await expect(
      page
        .locator("main")
        .getByRole("link", { name: "Explore Client Projects" })
        .first(),
    ).toHaveAttribute("href", portfolio);
    await expect(
      page.getByRole("link", { name: /^(See|Explore) Our Work$/ }),
    ).toHaveCount(0);
  }
  await page.goto("/company/stories");
  await page
    .getByRole("link", { name: "Read the Case Study", exact: true })
    .click();
  await expect(page).toHaveURL(/\/products\/client-projects#ranga-farms$/);
  await expect(page.locator("#ranga-farms")).toBeVisible();
  await expect(page.locator("main dt")).toHaveCount(7);
  await page.goto("/our-work#ranga-farms");
  await expect(page).toHaveURL(/\/products\/client-projects#ranga-farms$/);
});

test("homepage follows the requested seven-section order", async ({ page }) => {
  await page.goto("/");
  const ids = await page
    .locator("main > [id]")
    .evaluateAll((nodes) => nodes.map((node) => node.id));
  expect(ids).toEqual([
    "hero",
    "who-we-are",
    "what-we-build",
    "our-journey",
    "how-we-work",
    "faq",
    "cta",
  ]);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    const heights = await page
      .locator("main > section")
      .evaluateAll((sections) =>
        sections.map((section) => section.getBoundingClientRect().height),
      );
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(844);
  }
  await expect(page.locator("#our-journey")).toContainText("Our Journey");
  await expect(page.locator("#our-journey dt")).toHaveCount(0);
  await expect(
    page.locator("#our-journey").getByRole("list", { name: "Client logos" }),
  ).toBeVisible();
  await expect(
    page.getByRole("list", { name: "Client logos" }).getByRole("listitem"),
  ).toHaveCount(7);
  await expect(page.getByText("Featured Work", { exact: true })).toHaveCount(0);
  await expect(
    page.locator("#cta").getByRole("link", { name: "Let's Build" }),
  ).toHaveAttribute("href", "/company/contact");
  const footer = page.getByRole("navigation", { name: "Footer" });
  for (const [name, id] of [
    ["Our Journey", "our-journey"],
    ["FAQ", "faq"],
  ]) {
    await expect(
      footer.getByRole("link", { name, exact: true }),
    ).toHaveAttribute("href", "/#" + id);
  }
});

test("service carousel supports buttons, keyboard and narrow screens", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#what-we-build");
  const section = page.locator("#what-we-build");
  const track = section.getByRole("list", { name: "Services" });
  const next = section.getByRole("button", { name: "Next service" });
  const previous = section.getByRole("button", { name: "Previous service" });

  await expect(track.getByRole("listitem")).toHaveCount(4);
  await expect(previous).toHaveAttribute("aria-disabled", "true");
  await next.click();
  await expect(
    section.getByRole("button", { name: "Go to position 2 of 3" }),
  ).toHaveAttribute("aria-current", "true");
  await track.press("ArrowRight");
  await expect(next).toHaveAttribute("aria-disabled", "true");

  await page.setViewportSize({ width: 390, height: 844 });
  const first = section.getByRole("button", { name: "Go to position 1 of 4" });
  await first.click();
  await expect(first).toHaveAttribute("aria-current", "true");
  await section.getByRole("button", { name: "Go to position 4 of 4" }).click();
  await expect(next).toHaveAttribute("aria-disabled", "true");
  await track.getByRole("link", { name: "Explore Embedded Systems" }).click();
  await expect(page).toHaveURL(/\/services\/embedded-systems$/);
});

test("vertical scrolling pins the service heading, aligns each view and releases the page", async ({
  page,
}) => {
  for (const [width, height] of [
    [1620, 748],
    [1440, 900],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/#what-we-build");

    const carousel = page.locator("#what-we-build [data-scroll-driven='true']");
    const track = carousel.getByRole("list", { name: "Services" });
    const heading = carousel.getByRole("heading", { level: 2 });
    const next = carousel.getByRole("button", { name: "Next service" });
    const { travel, start } = await carousel.evaluate((root) => ({
      travel: Number.parseFloat(
        getComputedStyle(root).getPropertyValue("--scroll-distance"),
      ),
      start: window.scrollY + root.getBoundingClientRect().top - 16,
    }));
    const first = track.getByRole("listitem").first();
    const step = await first.evaluate(
      (card) =>
        card.nextElementSibling!.getBoundingClientRect().left -
        card.getBoundingClientRect().left,
    );

    await page.evaluate((top) => window.scrollTo(0, top), Math.ceil(start));
    const headingTop = await heading.evaluate((element) =>
      Math.round(element.getBoundingClientRect().top),
    );
    await expect(heading).toBeInViewport({ ratio: 1 });
    await expect(next).toBeInViewport({ ratio: 1 });
    await page.mouse.move(12, 180);
    await page.mouse.wheel(0, Math.round(travel * 0.35));
    await expect
      .poll(() =>
        track.evaluate(
          (element, target) => Math.abs(element.scrollLeft - target),
          step,
        ),
      )
      .toBeLessThanOrEqual(1);
    await expect
      .poll(() =>
        heading.evaluate((element) =>
          Math.round(element.getBoundingClientRect().top),
        ),
      )
      .toBe(headingTop);
    await expect(next).toBeInViewport({ ratio: 1 });

    await page.mouse.wheel(0, travel + 200);
    await expect
      .poll(() =>
        track.evaluate(
          (element) =>
            element.scrollWidth - element.clientWidth - element.scrollLeft,
        ),
      )
      .toBeLessThanOrEqual(1);
    await expect
      .poll(() =>
        page
          .locator("#our-journey")
          .evaluate((element) => element.getBoundingClientRect().top),
      )
      .toBeLessThan(height);
    await expect
      .poll(() =>
        track.evaluate((element) => element.getBoundingClientRect().top),
      )
      .toBeLessThan(0);

    await page.evaluate((top) => window.scrollTo(0, top), Math.floor(start));
    await expect
      .poll(() => track.evaluate((element) => element.scrollLeft))
      .toBeLessThanOrEqual(1);
  }
});

test("work process opens one stage at a time without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    for (const width of [1440, 390]) {
      const page = await context.newPage();
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/#how-we-work");
      const process = page.locator("#how-we-work");
      await expect(process.locator("summary")).toHaveCount(5);
      await expect(process.locator("details[open]")).toContainText(
        "Discovery focus",
      );

      for (const [title, focus] of [
        ["Scope", "Written scope"],
        ["Design", "Design review"],
        ["Build and Test", "Build review"],
        ["Deliver", "Handover"],
      ]) {
        const summary = process.locator("summary").filter({ hasText: title });
        await summary.press("Enter");
        await expect(summary).toBeFocused();
        await expect(process.locator("details[open]")).toHaveCount(1);
        await expect(process.locator("details[open]")).toContainText(focus);
      }
    }
  } finally {
    await context.close();
  }
});

test("Our Products is accessible without publishing unapproved demos", async ({
  page,
}) => {
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const header = page.getByRole("navigation", { name: "Primary" });
    if (width === 320) await page.getByRole("button", { name: "Menu" }).click();
    await header.getByRole("button", { name: "Products", exact: true }).click();
    await expect(
      header.getByRole("link", { name: "Our Products", exact: true }),
    ).toHaveAttribute("href", "/products/our-products");
    await header
      .getByRole("link", { name: "Our Products", exact: true })
      .click();
    await expect(page).toHaveURL(/\/products\/our-products$/);
    await expect(page.locator("main")).toContainText(
      "No products are currently listed for public access.",
    );
    await expect(
      page.getByRole("link", { name: "Ask for a Demo" }),
    ).toHaveCount(0);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    await expect(
      page
        .getByRole("navigation", { name: "Footer" })
        .getByRole("link", { name: "Our Products", exact: true }),
    ).toBeVisible();
  }
});
