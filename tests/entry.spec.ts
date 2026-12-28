// La entrada, la pista de la varita y la medición de visitas.
// Los criterios están en specs/002-skins.
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { profile } from "../src/data/profile";
import { skins, type SkinId } from "../src/data/skins";

const phone = { width: 360, height: 640 };
const desktop = { width: 1280, height: 720 };
const hintOf = (page: Page) => page.locator("[data-wand-hint]");

test("CA8: la entrada abre directo en la única", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL("/");
  await expect(page.locator("html")).toHaveAttribute("data-skin", "disruptive");
  await expect(page.getByRole("heading", { name: profile.name })).toBeInViewport({ ratio: 1 });
  await expect(page.getByText(skins.disruptive.message)).toBeInViewport({ ratio: 1 });
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    "https://sofiadeane.github.io/",
  );
});

test("CA8: el pez también nada en la entrada", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/is-alive/, { timeout: 20_000 });
});

test.describe("la pista de la varita", () => {
  test.use({ storageState: { cookies: [], origins: [] } }); // como quien llega por primera vez

  for (const id of Object.keys(skins) as SkinId[]) {
    for (const viewport of [phone, desktop]) {
      test(`CA17: en la skin ${id} a ${viewport.width} px se ve, y no tapa el menú`, async ({
        page,
      }) => {
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.setViewportSize(viewport);
        await page.goto(skins[id].path);

        await expect(hintOf(page)).toBeInViewport({ ratio: 1 });
        const hint = (await hintOf(page).boundingBox())!;
        const menu = (await page.locator(".menu :is(ul, summary):visible").first().boundingBox())!;
        expect(hint.x + hint.width <= menu.x || hint.y + hint.height <= menu.y).toBe(true);

        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations).toEqual([]);
      });
    }
  }

  test("CA18: se va con un clic en cualquier lado y no vuelve", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("heading", { name: profile.name }).click();
    await expect(hintOf(page)).toBeHidden();
    await page.goto(skins.sober.path);
    await expect(hintOf(page)).toBeHidden();
  });

  test("CA18: se va con Escape", async ({ page }) => {
    await page.goto("/");
    await expect(hintOf(page)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(hintOf(page)).toBeHidden();
  });

  test("CA18: se va al bajar más de una pantalla", async ({ page }) => {
    await page.goto("/");
    await page.mouse.wheel(0, 100);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(100);
    await expect(hintOf(page)).toBeVisible();
    await page.mouse.wheel(0, 1500);
    await expect(hintOf(page)).toBeHidden();
  });

  test("CA18: no frena lo que se toca detrás", async ({ page }) => {
    await page.setViewportSize(desktop);
    await page.goto("/");
    await page.getByRole("navigation").getByRole("link", { name: "Proyectos" }).click();
    await expect(page).toHaveURL(`${skins.disruptive.path}proyectos/`);
    await expect(hintOf(page)).toBeHidden();
  });
});

test("CA19: las visitas se cuentan solo en la web publicada", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto("/", { waitUntil: "networkidle" });
  expect(requests.filter((url) => url.includes("googletagmanager"))).toEqual([]);

  // La misma página, servida como si fuera la publicada. La etiqueta no sale a internet.
  const html = await (await page.request.get("/")).text();
  await page.route("https://sofiadeane.github.io/**", (route) =>
    route.request().resourceType() === "document"
      ? route.fulfill({ contentType: "text/html", body: html })
      : route.abort(),
  );
  await page.route("https://www.googletagmanager.com/**", (route) => route.abort());
  await page.goto("https://sofiadeane.github.io/");
  await expect
    .poll(() => requests)
    .toContain("https://www.googletagmanager.com/gtm.js?id=GTM-N6J68SPP");
});

for (const [language, home] of Object.entries({ es: "/", en: "/en/" })) {
  test(`CA20: al compartir la web en ${language} se ve una imagen`, async ({ page }) => {
    await page.goto(home);
    const image = `/share/${language}.png`;
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      `https://sofiadeane.github.io${image}`,
    );
    const size = await page.evaluate(async (src) => {
      const picture = new Image();
      picture.src = src;
      await picture.decode();
      return [picture.naturalWidth, picture.naturalHeight];
    }, image);
    expect(size).toEqual([1200, 630]); // la medida que piden las redes
  });
}

for (const viewport of [phone, desktop]) {
  test(`CA21: a ${viewport.width} px, una dirección que no existe lleva a algún lado`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    const response = await page.goto("/no-existe/");
    expect(response!.status()).toBe(404);

    const links = page.getByRole("link");
    const targets = await links.evaluateAll((all) => all.map((a) => a.getAttribute("href")));
    expect(targets).toEqual(["/", "/unica/proyectos/", "/en/", "/en/unica/proyectos/"]);
    for (const target of targets) expect((await page.request.get(target!)).ok()).toBe(true);

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  });
}
