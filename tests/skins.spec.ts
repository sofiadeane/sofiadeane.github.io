// Lo que tienen que cumplir las tres skins por igual.
// Los criterios están en specs/001-primera-pagina y specs/002-skins.
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { profile } from "../src/data/profile";
import { projectsPage } from "../src/data/projects";
import { skins, type SkinId } from "../src/data/skins";

const phone = { width: 360, height: 640 };
const desktop = { width: 1280, height: 720 };
const bigScreen = { width: 1920, height: 1000 };
const skinIds = Object.keys(skins) as SkinId[];

/** El de la primera pantalla: el contacto del final repite los enlaces. */
const contactLink = (page: Page, href: string) => page.locator(`a[href="${href}"]`).first();

for (const id of skinIds) {
  const { path } = skins[id];

  test.describe(`skin ${id}`, () => {
    test("001-CA2: en un celular, nombre, mensaje y enlaces se ven sin desplazarse", async ({
      page,
    }) => {
      await page.setViewportSize(phone);
      await page.goto(path);

      await expect(page.getByRole("heading", { name: profile.name })).toBeInViewport({ ratio: 1 });
      await expect(page.getByText(profile.message)).toBeInViewport({ ratio: 1 });
      await expect(page.getByText(profile.headline)).toBeInViewport({ ratio: 1 });
      await expect(page.locator("main .badge")).toBeInViewport({ ratio: 1 });
      for (const link of profile.links) {
        await expect(contactLink(page, link.href)).toBeInViewport({ ratio: 1 });
      }
      const contentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(contentWidth).toBe(phone.width);
    });

    test("001-CA3: con Tab se llega a todo y se ve el foco", async ({ page }) => {
      await page.goto(path);

      for (const link of await page.locator("a:visible, summary:visible").all()) {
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

    test("001-CA6: la vista previa lleva el nombre, el titular y lo que busca", async ({
      page,
    }) => {
      await page.goto(path);

      const preview = (property: string) => page.locator(`meta[property="og:${property}"]`);
      await expect(preview("title")).toHaveAttribute("content", profile.name);
      await expect(preview("description")).toHaveAttribute(
        "content",
        `${profile.headline}. ${profile.availability}.`,
      );
      await expect(preview("url")).toHaveAttribute(
        "content",
        `https://sofiadeane.github.io${path}`,
      );
    });

    for (const [width, height] of [
      [320, 640],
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
        const contentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(contentWidth).toBe(width); // nada se sale por el costado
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
  for (const { path } of Object.values(skins)) {
    await page.goto(path);
    fonts.add(
      await page.getByText(profile.message).evaluate((text) => getComputedStyle(text).fontFamily),
    );
  }
  expect(fonts.size).toBe(skinIds.length);
});

test("002-CA7: la primera frase de la presentación se destaca del resto", async ({ page }) => {
  for (const { path } of [skins.sober, skins.disruptive]) {
    await page.goto(path);

    const size = (text: string) =>
      page.getByText(text).evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    expect(await size(profile.intro.lead)).toBeGreaterThan(await size(profile.intro.detail));
  }
});

test("002-CA9: el resaltador va en la moderna y la única, no en la minimalista", async ({
  page,
}) => {
  await page.goto(skins.medium.path);
  await expect(page.locator("mark")).toHaveText([profile.highlight]);
  await page.goto(skins.disruptive.path);
  await expect(page.locator("mark")).toHaveText([profile.highlight, ...profile.intro.highlights]);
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

for (const id of ["sober", "disruptive"] as const) {
  test(`002-CA14: en la skin ${id}, si los botones no entran en una fila, el último ocupa el resto`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 700, height: 800 });
    await page.goto(skins[id].path);

    const buttons = page.locator(".audience a");
    const [first, , last] = await Promise.all([0, 1, 2].map((i) => buttons.nth(i).boundingBox()));
    const list = (await page.locator(".audience ul").boundingBox())!;
    expect(last!.y).toBeGreaterThan(first!.y);
    expect(last!.width).toBeCloseTo(list.width, 0);
  });
}

test("002-CA11: los botones de la moderna son cuadrados", async ({ page }) => {
  for (const viewport of [phone, desktop]) {
    await page.setViewportSize(viewport);
    await page.goto(skins.medium.path);

    for (const button of await page.locator("li:not(.menu li) > a").all()) {
      const box = (await button.boundingBox())!;
      expect(Math.abs(box.width - box.height)).toBeLessThan(1);
      const textFits = await button.evaluate((a) => a.scrollHeight <= a.clientHeight);
      expect(textFits).toBe(true);
    }
  }
});

test("002-CA15: en la moderna, los botones se hunden sin cambiar de color", async ({ page }) => {
  await page.setViewportSize(desktop);
  const look = (button: Locator) =>
    button.evaluate((element) => {
      const { backgroundColor, color } = getComputedStyle(element);
      return { backgroundColor, color };
    });

  for (const path of ["", projectsPage.path]) {
    await page.goto(skins.medium.path + path);
    const buttons = page.locator(":is(li:not(.menu li, .contributions li) > a, .more):visible");
    expect(await buttons.count()).toBeGreaterThan(6);
    for (const button of await buttons.all()) {
      const before = await look(button);
      await button.hover();
      await expect(button).toHaveCSS("transform", /matrix\(1, 0, 0, 1, [4-8]/);
      expect(await look(button)).toEqual(before);
    }
  }
});

test("002-CA16: el texto de los públicos ocupa todo el ancho", async ({ page }) => {
  await page.setViewportSize(desktop);
  for (const { path } of Object.values(skins)) {
    await page.goto(path);
    const widthOf = async (part: string) =>
      (await page.locator(`.audience ${part}`).boundingBox())!.width;
    expect(await widthOf("p")).toBe(await widthOf("ul"));
  }
});

for (const language of ["", "/en"]) {
  test(`002-CA26: "Busco empleo" es una estrella que lleva al contacto (${language || "es"})`, async ({
    page,
  }) => {
    for (const { path } of Object.values(skins)) {
      for (const viewport of [phone, { width: 768, height: 1024 }, desktop, bigScreen]) {
        await page.setViewportSize(viewport);
        await page.goto(language + path);
        const badge = page.locator("main .badge");
        await expect(badge).toBeInViewport({ ratio: 1 });
        // En la minimalista, las palabras entran desde abajo: se mide cuando terminaron.
        await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));

        // Es redonda: no la toca ningún renglón de los demás textos de la primera pantalla.
        const star = (await badge.boundingBox())!;
        const covered = await badge.evaluate((badge) => {
          const { x, y, width, height } = badge.getBoundingClientRect();
          const radius = (badge as HTMLElement).offsetWidth / 2;
          const others = "header :is(h1, a), .menu :is(a, summary), .message, .headline p";
          return [...document.querySelectorAll(others)]
            .filter((other) => other.checkVisibility({ visibilityProperty: true })) // el menú plegado no
            .filter((other) => {
              const text = document.createRange();
              text.selectNodeContents(other);
              return [...text.getClientRects()].some((line) => {
                const nearX = Math.max(line.left, Math.min(x + width / 2, line.right));
                const nearY = Math.max(line.top, Math.min(y + height / 2, line.bottom));
                return Math.hypot(nearX - x - width / 2, nearY - y - height / 2) < radius;
              });
            })
            .map((other) => other.textContent);
        });
        expect(covered, `${path} a ${viewport.width} px`).toEqual([]);

        if (viewport !== desktop) continue;
        expect(star.x + star.width).toBeGreaterThan(desktop.width - 40);
        expect(star.y).toBeLessThan(40);
        await badge.click();
        await expect(page.locator("#contacto")).toBeInViewport();
      }
    }
  });
}

test("002-CA27: la primera pantalla de la moderna no repite la presentación", async ({ page }) => {
  await page.goto(skins.medium.path);
  await expect(page.getByText(profile.intro.lead)).toHaveCount(0);
  await expect(page.getByText(profile.intro.detail)).toHaveCount(0);
});

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("001-CA5: la entrada y cada skin se leen completas", async ({ page }) => {
    for (const path of ["/", ...Object.values(skins).map((skin) => skin.path)]) {
      await page.goto(path);
      await expect(page.locator("[data-wand-hint]")).toBeHidden();
      await expect(page.getByText(profile.message)).toBeVisible();
      if (path !== skins.medium.path) {
        await expect(page.getByText(profile.intro.lead)).toBeVisible();
        await expect(page.getByText(profile.intro.detail)).toBeVisible();
      }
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
