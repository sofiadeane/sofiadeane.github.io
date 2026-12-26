// Lo que tienen que cumplir las tres skins por igual.
// Los criterios están en specs/001-primera-pagina y specs/002-skins.
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { profile } from "../src/data/profile";
import { projectsPage } from "../src/data/projects";
import { skins, type SkinId } from "../src/data/skins";

const phone = { width: 360, height: 640 };
const desktop = { width: 1280, height: 720 };
const skinIds = Object.keys(skins) as SkinId[];

const contactLink = (page: Page, href: string) => page.locator(`a[href="${href}"]`);

for (const id of skinIds) {
  const { path, message } = skins[id];

  test.describe(`skin ${id}`, () => {
    test("001-CA2: en un celular, nombre, mensaje y enlaces se ven sin desplazarse", async ({
      page,
    }) => {
      await page.setViewportSize(phone);
      await page.goto(path);

      await expect(page.getByRole("heading", { name: profile.name })).toBeInViewport({ ratio: 1 });
      await expect(page.getByText(message)).toBeInViewport({ ratio: 1 });
      for (const link of profile.links) {
        await expect(contactLink(page, link.href)).toBeInViewport({ ratio: 1 });
      }
      const contentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(contentWidth).toBe(phone.width);
    });

    test("001-CA3: con Tab se llega a todos los enlaces y se ve el foco", async ({ page }) => {
      await page.goto(path);

      for (const link of await page.getByRole("link").all()) {
        await page.keyboard.press("Tab");
        await expect(link).toBeFocused();
        await expect(link).toHaveCSS("outline", /3px solid/);
      }
    });

    for (const viewport of [phone, desktop]) {
      test(`001-CA4: sin errores de accesibilidad a ${viewport.width} px`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto(path, { waitUntil: "networkidle" });

        // Mientras el texto entra es transparente: se revisa cuando terminó.
        await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations).toEqual([]);
      });
    }

    test("001-CA6: la vista previa lleva el nombre y el mensaje de la skin", async ({ page }) => {
      await page.goto(path);

      const preview = (property: string) => page.locator(`meta[property="og:${property}"]`);
      await expect(preview("title")).toHaveAttribute("content", profile.name);
      await expect(preview("description")).toHaveAttribute("content", message);
      await expect(preview("url")).toHaveAttribute(
        "content",
        `https://sofiadeane.github.io${path}`,
      );
    });

    for (const [width, height] of [
      [360, 640],
      [768, 1024],
      [1280, 720],
      [2560, 1440],
    ]) {
      test(`001-CA9: ocupa la pantalla entera en ${width} × ${height}`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        await page.goto(path);

        const content = await page.locator("body").boundingBox();
        expect(content?.width).toBe(width);
        expect(content?.height).toBeGreaterThanOrEqual(height);
      });
    }

    test("002-CA12: en un celular, el logo y el nombre van centrados", async ({ page }) => {
      await page.setViewportSize(phone);

      for (const url of [path, `${path}${projectsPage.path}`]) {
        await page.goto(url);
        await page.evaluate(async () => void (await document.fonts.ready)); // la letra cambia el ancho
        const logo = (await page.locator("header img").boundingBox())!;
        const name = (await page.locator("header").getByText(profile.name).boundingBox())!;
        const right = phone.width - (name.x + name.width);
        expect(Math.abs(logo.x - right)).toBeLessThanOrEqual(2);
      }
    });

    test("002-CA1: usa solo su logo y su ícono", async ({ page }) => {
      await page.goto(path);

      const logos = await page.locator('img[src^="/logos/"]').evaluateAll((images) => {
        return images.map((image) => image.getAttribute("src"));
      });
      expect(logos).toEqual([`/logos/${id}.svg`]);
      await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", `/icons/${id}.svg`);
    });
  });
}

test("002-CA1: cada skin tiene su letra", async ({ page }) => {
  const fonts = new Set<string>();
  for (const { path, message } of Object.values(skins)) {
    await page.goto(path);
    fonts.add(await page.getByText(message).evaluate((text) => getComputedStyle(text).fontFamily));
  }
  expect(fonts.size).toBe(skinIds.length);
});

test("002-CA7: la primera frase de la presentación se destaca del resto", async ({ page }) => {
  for (const { path } of Object.values(skins)) {
    await page.goto(path);

    const size = (text: string) =>
      page.getByText(text).evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    expect(await size(profile.intro.lead)).toBeGreaterThan(await size(profile.intro.detail));
  }
});

test("002-CA9: el resaltador va en la moderna y la única, no en la minimalista", async ({
  page,
}) => {
  for (const { path, highlight } of [skins.medium, skins.disruptive]) {
    await page.goto(path);
    await expect(page.locator("mark")).toHaveText([highlight, ...profile.intro.highlights]);
  }
  await page.goto(skins.sober.path);
  await expect(page.locator("mark")).toHaveCount(0);
});

test("002-CA10: en la minimalista el texto entra animado, salvo que se pidan menos animaciones", async ({
  page,
}) => {
  const animations = () => page.evaluate(() => document.getAnimations().length);

  await page.goto(skins.sober.path);
  expect(await animations()).toBeGreaterThan(0);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  expect(await animations()).toBe(0);
});

test("002-CA11: los botones de la moderna son cuadrados", async ({ page }) => {
  for (const viewport of [phone, desktop]) {
    await page.setViewportSize(viewport);
    await page.goto(skins.medium.path);

    for (const button of await page.locator("li a").all()) {
      const box = (await button.boundingBox())!;
      expect(Math.abs(box.width - box.height)).toBeLessThan(1);
      const textFits = await button.evaluate((a) => a.scrollHeight <= a.clientHeight);
      expect(textFits).toBe(true);
    }
  }
});

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("001-CA5 y 002-CA8: desde la entrada se abre cada skin, completa", async ({ page }) => {
    for (const { path, promise, message } of Object.values(skins)) {
      await page.goto("/");
      await page.getByRole("link", { name: promise }).click();
      await expect(page).toHaveURL(path);
      await expect(page.getByText(message)).toBeVisible();
      await expect(page.getByText(profile.intro.lead)).toBeVisible();
      await expect(page.getByText(profile.intro.detail)).toBeVisible();
      await expect(page.locator('img[src^="/logos/"]')).toBeVisible();
    }
  });

  test("002-CA2: los botones de públicos cambian la skin sin perder el lugar", async ({ page }) => {
    await page.goto(skins.sober.path);

    for (const id of ["medium", "disruptive", "sober"] as const) {
      const button = page.getByRole("link", { name: skins[id].audience });
      await button.click();
      await expect(page).toHaveURL(`${skins[id].path}#publicos`);
      await expect(button).toHaveAttribute("aria-current", "page");
      await expect(button).toBeInViewport({ ratio: 1 });
    }
  });
});
