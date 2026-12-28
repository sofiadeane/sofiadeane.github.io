// El menú en todas las páginas de las tres skins. Los criterios están en specs/006-menu.
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { sections } from "../src/data/sections";
import { skins, type SkinId } from "../src/data/skins";
import { removeLeftovers } from "./leftovers";

const phone = { width: 360, height: 640 };
const desktop = { width: 1280, height: 720 };
const pages = sections.filter(({ path }) => !path.startsWith("#"));

// Además de las secciones, el menú tiene la varita.
const menuOf = (page: Page) => page.getByRole("navigation", { name: "Secciones" });
const wandOf = (page: Page) => menuOf(page).getByRole("link", { name: "Estilo" });
const toggleOf = (page: Page) => menuOf(page).locator("summary:visible");
const boxOf = async (element: Locator) => (await element.boundingBox())!;

for (const [id, skin] of Object.entries(skins) as [SkinId, (typeof skins)[SkinId]][]) {
  const urls = pages.map(({ path }) => skin.path + path);

  test.describe(`menú en la skin ${id}`, () => {
    for (const start of pages) {
      test(`CA1 y CA2: desde ${start.name} lleva a cada sección y marca en cuál está`, async ({
        page,
      }) => {
        await page.setViewportSize(desktop);
        for (const { name, path } of pages) {
          await page.goto(skin.path + start.path);
          await menuOf(page).getByRole("link", { name }).click();
          await expect(page).toHaveURL(skin.path + path);
          await expect(menuOf(page).locator("[aria-current]:visible")).toHaveText(name);
        }
        await menuOf(page).getByRole("link", { name: "Contacto" }).click();
        await expect(page.locator("#contacto")).toBeInViewport();
      });
    }

    for (const [width, height] of [
      [1024, 600],
      [1200, 800],
      [1280, 720],
      [2560, 1440],
    ]) {
      test(`CA3: en ${width} × ${height} arranca abierto y no tapa nada`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        for (const url of urls) {
          await page.goto(url);
          await removeLeftovers(page);
          const list = await boxOf(menuOf(page).locator("ul:visible"));
          expect(list.y).toBeGreaterThanOrEqual(0);

          // La barra está fija y la página se desliza: nada puede entrar en su franja.
          const covered = await page.evaluate((left) => {
            const content = "h1, h2, h3, p, dt, dd, summary, figcaption, img, button, li a, .more";
            return [...document.querySelectorAll(content)]
              .filter((element) => !element.closest(".menu"))
              .filter((element) => {
                // El espacio en blanco de un título sí puede quedar debajo; el de un botón, no.
                const isButton = element.matches("a, button, summary");
                const blank = isButton ? 0 : parseFloat(getComputedStyle(element).paddingRight);
                return element.getBoundingClientRect().right - blank > left;
              })
              .map((element) => element.outerHTML.slice(0, 80));
          }, list.x);
          expect(covered).toEqual([]);
        }
      });
    }

    for (const [width, height] of [
      [360, 640],
      [640, 360],
      [768, 1024],
    ]) {
      test(`CA4: en ${width} × ${height} arranca plegado y se abre entero`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        await page.goto(skin.path);
        const links = menuOf(page).getByRole("link");
        await expect(links).toHaveCount(0);

        await toggleOf(page).click();
        await expect(links).toHaveCount(sections.length + 1);
        await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
        await expect(menuOf(page).locator("ul:visible")).toBeInViewport({ ratio: 1 });
        for (const link of await links.all()) {
          expect((await boxOf(link)).height).toBeGreaterThanOrEqual(44);
        }
      });
    }

    test("CA5: plegado es un botón redondo en la esquina", async ({ page }) => {
      await page.setViewportSize(desktop);
      await page.goto(skin.path);
      await toggleOf(page).click();
      await page.mouse.move(0, 0); // en la moderna, con el mouse encima está hundido

      await expect(menuOf(page).getByRole("link")).toHaveCount(0);
      await expect(toggleOf(page)).toHaveCSS("border-radius", "50%");
      const button = await boxOf(toggleOf(page));
      expect(button.width).toBe(button.height);
      expect(button.x + button.width).toBe(desktop.width - 20);
      expect(button.y + button.height).toBe(desktop.height - 20);
    });

    test("CA10: plegar y desplegar no mueve la página", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      const layout = () =>
        page.evaluate(() => [
          scrollY,
          document.documentElement.scrollHeight,
          ...[...document.querySelectorAll("h1, h2, h3, img, p")]
            .filter((element) => !element.closest(".menu"))
            .map((element) => element.getBoundingClientRect().top),
        ]);

      for (const viewport of [phone, desktop]) {
        await page.setViewportSize(viewport);
        for (const url of urls) {
          await page.goto(url);
          // Una captura que termina de cargar también corre un poco la página.
          await page.evaluate(() =>
            Promise.all(
              [...document.images].map((image) => {
                image.loading = "eager";
                return image.decode();
              }),
            ),
          );
          for (const part of [0, 0.5, 1]) {
            await page.evaluate((part) => scrollTo(0, document.body.scrollHeight * part), part);
            const before = await layout();
            for (let i = 0; i < 2; i++) {
              await toggleOf(page).click();
              const moves = (await layout()).map((top, i) => Math.abs(top - before[i]));
              expect(Math.max(...moves)).toBeLessThan(0.5); // menos no se ve
            }
          }
        }
      }
    });

    test("CA11: la varita pasa por las tres skins, en la misma página", async ({ page }) => {
      for (const viewport of [phone, desktop]) {
        await page.setViewportSize(viewport);
        for (const { path } of pages) {
          await page.goto(skin.path + path);
          if (viewport === phone) await toggleOf(page).click();

          const seen = [];
          for (let i = 0; i < 3; i++) {
            await wandOf(page).click(); // sin volver a desplegar el menú
            await expect(page).not.toHaveURL(seen.at(-1) ?? skin.path + path);
            seen.push(new URL(page.url()).pathname);
          }
          expect(new Set(seen).size).toBe(3);
          expect(seen.at(-1)).toBe(skin.path + path);
          expect(seen.every((url) => url.endsWith(path))).toBe(true);
        }
      }
    });

    test("CA12: la varita sigue en la sección que se estaba leyendo", async ({ page }) => {
      await page.setViewportSize(desktop);
      await page.goto(`${skin.path}proyectos/#donatrack`);
      for (let i = 0; i < 3; i++) {
        const before = page.url();
        await wandOf(page).click();
        await expect(page).not.toHaveURL(before);
        await expect(page).toHaveURL(/#donatrack$/);
        await expect(page.getByRole("heading", { name: "DonaTrack" })).toBeInViewport();
      }
    });

    test("CA7: en un celular, Contacto lleva al final y pliega el menú", async ({ page }) => {
      await page.setViewportSize(phone);
      await page.goto(skin.path);
      await toggleOf(page).click();
      await menuOf(page).getByRole("link", { name: "Contacto" }).click();

      await expect(page.locator("#contacto")).toBeInViewport();
      await expect(menuOf(page).getByRole("link")).toHaveCount(0);
    });

    for (const viewport of [phone, desktop]) {
      test(`CA9: a ${viewport.width} px, plegado no tapa enlaces al final`, async ({ page }) => {
        await page.setViewportSize(viewport);
        for (const url of urls) {
          await page.goto(url);
          if (viewport === desktop) await toggleOf(page).click();
          await page.evaluate(() => scrollTo({ top: document.body.scrollHeight }));

          const button = await boxOf(toggleOf(page));
          for (const link of await page.locator("section:last-of-type a").all()) {
            const { x, y, width, height } = await boxOf(link);
            const isBeside = x + width <= button.x || y + height <= button.y;
            expect(isBeside).toBe(true);
          }
        }
      });
    }

    test("001-CA4: abierto en un celular no tiene errores de accesibilidad", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize(phone);
      await page.goto(skin.path);
      await toggleOf(page).click();

      const { violations } = await new AxeBuilder({ page }).include(".menu").analyze();
      expect(violations).toEqual([]);
    });
  });
}

test("CA8: en la única, el botón de pausa queda a la izquierda del menú", async ({ page }) => {
  for (const viewport of [phone, { width: 640, height: 360 }, desktop]) {
    await page.setViewportSize(viewport);
    for (const { path } of pages) {
      await page.goto(skins.disruptive.path + path);
      const pause = page.getByRole("button", { name: "Pausar" });
      await expect(pause).toBeVisible();

      for (const isOpen of [viewport === desktop, viewport !== desktop]) {
        const menu = isOpen ? menuOf(page).locator("ul:visible") : toggleOf(page);
        const { x, width } = await boxOf(pause);
        expect(x + width).toBeLessThan((await boxOf(menu)).x);
        await toggleOf(page).click();
      }
    }
  }
});

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`CA13: con animaciones en ${reducedMotion}, la skin nueva entra como corresponde`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion });
    await page.addInitScript(() => {
      addEventListener("pagereveal", async ({ viewTransition }) => {
        await viewTransition?.ready;
        const names = document.getAnimations().map((a) => (a as CSSAnimation).animationName);
        Object.assign(window, { isExpanding: names.includes("expand") });
      });
    });
    const isExpanding = () =>
      page.evaluate(() => (window as { isExpanding?: boolean }).isExpanding);

    await page.goto(skins.sober.path);
    await wandOf(page).click();
    await expect(page).toHaveURL(skins.medium.path);
    await expect.poll(isExpanding).toBe(reducedMotion === "no-preference");

    // Dentro de una misma skin no hay círculo.
    await menuOf(page).getByRole("link", { name: "Proyectos" }).click();
    await expect.poll(isExpanding).toBe(false);
  });
}

// Los filtros del dashboard también quedan fijos, y en la moderna ocupan todo el ancho.
for (const { path } of Object.values(skins)) {
  for (const viewport of [phone, desktop]) {
    test(`CA14: en ${path} a ${viewport.width} px, los filtros no tapan el menú`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.goto(`${path}dashboard/`);
      if (viewport === phone) await toggleOf(page).click();

      const links = menuOf(page).locator("a:visible");
      for (const scroll of [0, 60, 120, 400]) {
        await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), scroll);
        const covered = await links.evaluateAll((all) =>
          all
            .filter((link) => {
              const { x, y, width, height } = link.getBoundingClientRect();
              const onTop = document.elementFromPoint(x + width / 2, y + height / 2);
              return !link.contains(onTop);
            })
            .map((link) => link.textContent),
        );
        expect(covered, `con la página bajada ${scroll} px`).toEqual([]);
      }
    });
  }
}

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("CA6: se abre, se pliega y lleva a cada sección", async ({ page }) => {
    for (const { path } of Object.values(skins)) {
      await page.setViewportSize(phone);
      await page.goto(path);
      const links = menuOf(page).getByRole("link");
      await toggleOf(page).click();
      await expect(links).toHaveCount(sections.length + 1);
      await toggleOf(page).click();
      await expect(links).toHaveCount(0);

      await toggleOf(page).click();
      await links.filter({ hasText: "Proyectos" }).click();
      await expect(page).toHaveURL(`${path}proyectos/`);

      await toggleOf(page).click();
      await wandOf(page).click();
      await expect(page).toHaveURL(/proyectos\/$/);
      await expect(page).not.toHaveURL(`${path}proyectos/`);
    }
  });
});
