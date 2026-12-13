import { expect, test } from "@playwright/test";

test("first visit, waiting for Start and docking", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("request", (req) => {
    if (new URL(req.url()).hostname !== "127.0.0.1") errors.push(req.url());
  });

  const captures = new Map<string, Buffer>();
  const capture = async (label: string) => {
    const name = `${info.project.name}-${label}.png`;
    captures.set(name, await page.screenshot({ path: info.outputPath(name) }));
  };
  // Hold the JS chunks to see the actual first frame before hydration.
  let load!: () => void;
  const chunks = new Promise<void>((resolve) => {
    load = resolve;
  });
  await page.route("**/*.js*", async (route) => {
    await chunks;
    await route.continue();
  });
  await page.goto("/", { waitUntil: "commit" });
  const intro = page.getByRole("dialog");
  await expect(intro).toBeVisible();
  await expect(intro).toContainText("0 of 34");
  await capture("01-listening");
  load();
  await expect(intro).toHaveAttribute("data-mode", "playing");

  // Sample the overlapping visual phases. Exact tile timing varies by frame.
  const begin = Date.now();
  for (const [ms, name] of [
    [470, "02-arrival"],
    [1580, "03-scan"],
    [3360, "04-loading"],
  ] as const) {
    await page.waitForTimeout(Math.max(0, begin + ms - Date.now()));
    await capture(name);
  }
  await expect(intro).toContainText("34 of 34", { timeout: 9000 });
  await page.waitForTimeout(650);
  await expect(intro).toContainText("listening");
  await capture("05-attached");
  const listeningBox = await intro.locator(".terminal").boundingBox();

  const start = intro.getByRole("button", { name: "Start your Relay" });
  if (info.project.name === "mobile") await start.tap();
  else await start.click();
  await page.mouse.move(1, 1);
  await expect(intro).toContainText("releasing devices");
  await page.waitForTimeout(360);
  await capture("06-release");
  await page.waitForFunction(
    () => document.querySelector("dialog")?.dataset.mode === "docking",
  );
  await page.waitForTimeout(200);
  const movingBox = await intro.locator(".terminal").boundingBox();
  expect(movingBox!.x).not.toBeCloseTo(listeningBox!.x, 0);
  await capture("07-dock");
  await expect(intro).toHaveCount(0);
  await expect(page.locator("h1")).toBeFocused();
  await expect(page.locator(".terminal")).toHaveCount(1);
  await capture("08-home");
  await page.reload();
  const replay = page.getByRole("button", { name: "Replay demo" });
  await expect(replay).toBeVisible();
  await expect(intro).toHaveCount(0);
  await replay.click();
  await expect(intro).toContainText("0 of 34");
  await page.getByRole("button", { name: "Skip intro" }).click();
  await expect(replay).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await expect(page.locator("dialog")).toHaveCount(0);
  await expect(replay).toHaveCount(0);
  await capture("09-reduced");
  expect(errors).toEqual([]);

  // Allow moving gradients, font rasterization, revised preview copy and
  // the wrapped phone status. Keep all nine frames available for review.
  for (const [name, image] of captures) {
    if (/-(01|05|08|09)-/.test(name)) {
      expect.soft(image).toMatchSnapshot(name, { maxDiffPixelRatio: 0.03 });
    }
  }
});

test("keyboard, unavailable storage, early Start and resize", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "sessionStorage", {
      get() {
        throw new Error("Storage disabled");
      },
    });
  });
  await page.goto("/");
  const dialog = page.locator("dialog[open]");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Skip intro" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("h1")).toBeFocused();
  const replay = page.getByRole("button", { name: "Replay demo" });
  await replay.press("Enter");
  const start = page.getByRole("button", { name: "Start your Relay" });
  await start.dblclick();
  await page.waitForFunction(
    () => document.querySelector("dialog")?.dataset.mode === "docking",
  );
  await page.setViewportSize({ width: 360, height: 780 });
  await expect(dialog).toHaveCount(0);
  await expect(page.locator(".terminal")).toHaveCount(1);
  const status = page.getByText(/session live — your app/);
  await expect(status).toBeVisible();
  expect(await status.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true,
  );
  await replay.click();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(dialog).toHaveCount(0);
  await expect(replay).toHaveCount(0);
  await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
});

test("links, menu and example panels stay on the homepage", async ({
  page,
  isMobile,
}) => {
  await page.goto("/#product");
  await expect(page.getByRole("button", { name: "Replay demo" })).toBeVisible();
  const missing = await page
    .locator("a")
    .evaluateAll((links) =>
      links
        .map((link) => link.getAttribute("href")!)
        .filter(
          (ref) =>
            !ref.startsWith("https://github.com/ptekspy/relay-v2") &&
            (!ref.startsWith("#") || !document.getElementById(ref.slice(1))),
        ),
    );
  expect(missing).toEqual([]);
  if (isMobile) await page.getByRole("button", { name: "Menu" }).click();
  await page.locator("header").getByRole("link", { name: "Download" }).click();
  await expect(page).toHaveURL(/#download$/);
  const production = page.getByRole("tab", { name: "Production" }).first();
  await production.click();
  await expect(page.locator("#download")).toContainText("pnpm start");
  await page.getByRole("tab", { name: /Devices/ }).press("ArrowRight");
  await expect(page.getByRole("tabpanel", { name: /Console/ })).toBeVisible();
  await page.getByRole("tab", { name: /Network/ }).click();
  await expect(page.getByText("/api/user")).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("the static page works without scripts", async ({
  browser,
  baseURL,
  viewport,
  isMobile,
}) => {
  const page = await browser.newPage({
    viewport,
    isMobile,
    javaScriptEnabled: false,
  });
  await page.goto(baseURL!);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByText(/session live — your app/)).toBeVisible();
  await page.close();
});
