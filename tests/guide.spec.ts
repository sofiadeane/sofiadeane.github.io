// El recorrido del pez por las páginas internas de la única: specs/003-proyectos, CA18 y CA19.
import { expect, test } from "@playwright/test";
import { aboutPage } from "../src/data/about";
import { areas } from "../src/data/areas";
import { projectsPage } from "../src/data/projects";
import { skins } from "../src/data/skins";
import { coveredText, fishBox } from "./fish";

const root = skins.disruptive.path;
const projectPages = [projectsPage, ...areas].map(({ path }) => root + path);

test.use({ viewport: { width: 1280, height: 800 } });

for (const url of projectPages) {
  test(`CA18: en ${url}, después de cada tramo de agua el pez se esconde`, async ({ page }) => {
    await page.goto(url);
    await expect(page.getByRole("button", { name: "Pausar" })).toBeVisible();

    for (const water of await page.locator("[data-water]").all()) {
      // Se esconde detrás de las capturas. Si no hay, tiene que quedar fuera de la pantalla.
      const images = water.locator("xpath=following-sibling::*[1]").locator(".images");
      const hasImages = (await images.count()) > 0;

      // El pez nada a media ventana: esto lo lleva justo hasta donde termina el cruce.
      await water.evaluate((element, hasImages) => {
        const { top, height } = element.getBoundingClientRect();
        const end = top + height * (hasImages ? 1.5 : 2);
        scrollBy({ top: end - innerHeight / 2, behavior: "instant" });
      }, hasImages);
      await page.waitForTimeout(1800); // lo que tarda en llegar nadando

      const fish = await fishBox(page);
      if (hasImages) {
        const { x, width } = (await images.boundingBox())!;
        const center = (fish.left + fish.right) / 2;
        expect(center).toBeGreaterThan(x);
        expect(center).toBeLessThan(x + width);
      } else {
        expect(fish.left).toBe(Infinity); // no se dibuja ni un píxel
      }
    }
  });
}

for (const [width, height] of [
  [1024, 700],
  [1280, 720],
  [1920, 1080],
]) {
  test(`004-CA6: a ${width} px, en "Sobre mí" el pez está siempre a la vista`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(root + aboutPage.path);
    await expect(page.getByRole("button", { name: "Pausar" })).toBeVisible();

    const end = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    for (let share = 0; share <= 1; share += 0.125) {
      await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), end * share);
      await page.waitForTimeout(1500); // lo que tarda en llegar nadando

      await expect(async () => {
        const fish = await fishBox(page);
        expect(fish.left).toBeGreaterThan(0);
        expect(fish.right).toBeLessThan(width);
        expect(await coveredText(page, fish)).toBeLessThan(0.15);
      }, `a ${share} de la página`).toPass({ timeout: 5000 });
    }
  });
}

test('004-CA6: en un celular, en "Sobre mí" el pez cruza el agua y se esconde', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto(root + aboutPage.path);
  await expect(page.getByRole("button", { name: "Pausar" })).toBeVisible();
  for (const water of await page.locator("[data-water]").all()) {
    await water.evaluate((element) => {
      const { top, height } = element.getBoundingClientRect();
      scrollBy({ top: top + height * 2 - innerHeight / 2, behavior: "instant" });
    });
    await page.waitForTimeout(1800);
    expect((await fishBox(page)).left).toBe(Infinity); // no se dibuja ni un píxel
  }
});

test("CA19: los textos van delante del pez, sin un fondo propio", async ({ page }) => {
  for (const url of [...projectPages, root + aboutPage.path]) {
    await page.goto(url);
    const wrong = await page.evaluate(() => {
      const fish = Number(getComputedStyle(document.querySelector("[data-swimmer]")!).zIndex);
      const texts = "main :is(h2, h3, li, dt, dd, summary, figcaption, p:not(.area))";
      return [...document.querySelectorAll(texts)]
        .filter((text) => {
          let isInFront = false;
          for (let e: Element | null = text; e && e.tagName !== "MAIN"; e = e.parentElement) {
            const { backgroundColor, zIndex } = getComputedStyle(e);
            if (backgroundColor !== "rgba(0, 0, 0, 0)") return true;
            if (Number(zIndex) > fish) isInFront = true;
          }
          return !isInFront;
        })
        .map((text) => text.textContent);
    });
    expect(wrong).toEqual([]);
  }
});
