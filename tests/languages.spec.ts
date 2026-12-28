// La versión en inglés. Los criterios están en specs/008-ingles.
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { aboutPage } from "../src/data/about";
import { areas } from "../src/data/areas";
import { changes } from "../src/data/dashboard";
import { english, sameInEnglish } from "../src/data/english";
import { speak } from "../src/data/languages";
import { details } from "../src/data/details";
import { detailPath, projectsPage } from "../src/data/projects";
import { skins } from "../src/data/skins";
import { removeLeftovers } from "./leftovers";

const site = "https://sofiadeane.github.io";
const phone = { width: 360, height: 640 };
const desktop = { width: 1280, height: 720 };
const paths = [
  "",
  projectsPage.path,
  ...areas.map(({ path }) => path),
  "dashboard/",
  aboutPage.path,
  ...Object.keys(details).map(detailPath),
];

const switchTo = (page: Page, name: string) =>
  page.getByRole("link", { name, exact: true }).click();

/** Todo lo que la página le dice a alguien, también lo que no se ve. */
const textsOf = (page: Page) =>
  page.evaluate(() => {
    const texts = [document.title];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const { parentElement, textContent } = walker.currentNode;
      if (!parentElement!.closest("script, style, [lang]:not(html), [translate=no]"))
        texts.push(textContent!);
    }
    for (const element of document.querySelectorAll(
      "[alt], [aria-label], [property='og:title'], [property='og:description']",
    )) {
      for (const name of ["alt", "aria-label", "content"]) {
        texts.push(element.getAttribute(name) ?? "");
      }
    }
    return texts.map((text) => text.replace(/\s+/g, " ").trim()).filter(Boolean);
  });

/** Lo que queda en español a propósito: nombres propios y lo que se lee en las capturas. */
const spanishOnPurpose = [
  ...sameInEnglish,
  "Red por la Infancia",
  "Necesito ayuda",
  "Quiero Colaborar",
  "Yo soy…",
  "Tu código puede cambiar algo",
];
const spanishWords =
  /(^|[^\p{L}])(de|del|la|las|el|los|que|en|y|un|una|con|para|por|qué)(?!\p{L})/iu;

test.describe("la entrada", () => {
  test("CA5: cambia de idioma y lleva a las skins en ese idioma", async ({ page }) => {
    await page.goto("/");
    await switchTo(page, "English");
    await expect(page).toHaveURL("/en/");
    for (const { path } of Object.values(skins)) {
      await expect(page.locator(`.audience a[href="/en${path}#publicos"]`)).toBeVisible();
    }
    await switchTo(page, "Español");
    await expect(page).toHaveURL("/");
  });

  for (const viewport of [phone, { width: 844, height: 390 }, desktop]) {
    test(`CA8: en inglés entra en ${viewport.width} px`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto("/en/");
      const width = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(width).toBe(viewport.width);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations).toEqual([]);
    });
  }
});

for (const [id, skin] of Object.entries(skins)) {
  test.describe(`en inglés, la skin ${id}`, () => {
    test("CA1 y CA4: no queda nada en español y los enlaces siguen en inglés", async ({ page }) => {
      for (const path of paths) {
        await page.goto(`/en${skin.path}${path}`);

        const texts = await textsOf(page);
        expect(texts.filter((text) => text in english)).toEqual([]);
        const leftovers = texts
          .map((text) => spanishOnPurpose.reduce((rest, name) => rest.replaceAll(name, ""), text))
          .filter((text) => spanishWords.test(text));
        expect(leftovers).toEqual([]);

        const links = await page
          .locator('a[href^="/"]:not([hreflang])')
          .evaluateAll((all) => all.map((link) => link.getAttribute("href")));
        expect(links.length).toBeGreaterThan(5);
        expect(links.filter((href) => !href!.startsWith("/en/"))).toEqual([]);
      }
    });

    test("CA2: el encabezado abre la misma página en el otro idioma", async ({ page }) => {
      await page.setViewportSize(desktop);
      for (const path of paths) {
        await page.goto(skin.path + path);
        await switchTo(page, "English");
        await expect(page).toHaveURL(`/en${skin.path}${path}`);
        await switchTo(page, "Español");
        await expect(page).toHaveURL(skin.path + path);
      }
    });

    for (const viewport of [phone, desktop]) {
      test(`CA3: a ${viewport.width} px el idioma se ve al abrir la página`, async ({ page }) => {
        await page.setViewportSize(viewport);
        for (const path of paths) {
          await page.goto(skin.path + path);
          const link = page.getByRole("link", { name: "English", exact: true });
          await expect(link).toHaveCount(1);
          await expect(link).toBeInViewport({ ratio: 1 });
          expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
        }
      });
    }

    test("CA9: el dashboard sigue en inglés al filtrar", async ({ page }) => {
      await page.setViewportSize(desktop);
      await page.goto(`/en${skin.path}`);
      await page.getByRole("navigation").getByRole("link", { name: "Dashboard" }).click();
      await expect(page).toHaveURL(`/en${skin.path}dashboard/`);

      const filter = (name: string) => page.getByRole("combobox", { name });
      await filter("Project").selectOption("donatrack");
      await filter("Type of change").selectOption("fixed");
      await expect(page.locator("#dias")).toContainText("Busiest day:");
      await filter("Technology").selectOption("c");
      await expect(page.locator("#dias")).toContainText("No commits match these filters.");
      const texts = await textsOf(page);
      expect(texts.filter((text) => text in english)).toEqual([]);
    });

    test("CA6: cada página dice su idioma y dónde está la otra", async ({ page }) => {
      for (const path of paths) {
        for (const [prefix, lang] of [
          ["", "es-AR"],
          ["/en", "en-US"],
        ]) {
          await page.goto(prefix + skin.path + path);
          await expect(page.locator("html")).toHaveAttribute("lang", lang);
          const main = path ? skins.disruptive.path + path : "/";
          const head = (selector: string) => page.locator(`head link${selector}`);
          await expect(head('[rel="canonical"]')).toHaveAttribute("href", site + prefix + main);
          await expect(head('[hreflang="es"]')).toHaveAttribute("href", site + main);
          await expect(head('[hreflang="en"]')).toHaveAttribute("href", `${site}/en${main}`);
        }
      }
    });

    for (const viewport of [phone, desktop]) {
      test(`CA8: entra en ${viewport.width} px y es accesible`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.setViewportSize(viewport);
        for (const path of paths) {
          await page.goto(`/en${skin.path}${path}`);
          await removeLeftovers(page);
          const width = await page.evaluate(() => document.documentElement.scrollWidth);
          expect(width).toBe(viewport.width);
          const { violations } = await new AxeBuilder({ page }).analyze();
          expect(violations).toEqual([]);
        }
      });
    }
  });
}

test("CA1: en la única, el botón de pausa habla inglés", async ({ page }) => {
  await page.goto(`/en${skins.disruptive.path}`);
  const pause = page.getByRole("button", { name: "Pause" });
  await expect(pause.locator("path:visible")).toHaveClass("pause"); // un solo dibujo
  await pause.click();
  const resume = page.getByRole("button", { name: "Resume" });
  await expect(resume.locator("path:visible")).toHaveClass("play");
});

test("CA7: si falta una traducción, avisa cuál", () => {
  expect(() => speak("en").t("Un texto nuevo")).toThrow("Un texto nuevo");
  expect(speak("es").t("Un texto nuevo")).toBe("Un texto nuevo");
});

test("CA10: un cambio sin traducir queda en español y lo avisa", async ({ page }) => {
  expect(speak("en").langOf("Un commit nuevo")).toBe("es");
  expect(speak("es").langOf("Un commit nuevo")).toBeUndefined();

  // En las dos listas de cambios: la del dashboard y la del detalle de cada proyecto.
  const pending = changes.filter(({ text }) => !(text in english)).map(({ text }) => text);
  for (const path of ["dashboard/", ...Object.keys(details).map(detailPath)]) {
    await page.goto(`/en${skins.sober.path}${path}`);
    const unmarked = await page
      .locator("main a:not([lang])")
      .evaluateAll((links) => links.map((link) => link.textContent!.trim()));
    expect(unmarked.filter((text) => pending.includes(text))).toEqual([]);
  }
});

test("los cambios clasificados del dashboard tienen su texto en inglés", () => {
  const texts = changes
    .filter(({ type }) => type !== "unclassified")
    .flatMap(({ text, note }) => (note ? [text, note] : [text]));
  expect(texts.length).toBeGreaterThan(200);
  expect(texts.filter((text) => !(text in english) && !sameInEnglish.includes(text))).toEqual([]);
});
