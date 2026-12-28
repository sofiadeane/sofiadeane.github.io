// "Sobre mí" y el contacto en las tres skins. Los criterios están en specs/004-sobre-mi.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { aboutPage, lead, stages, story, studies } from "../src/data/about";
import { profile } from "../src/data/profile";
import { projectsPage } from "../src/data/projects";
import { skins, type SkinId } from "../src/data/skins";
import { fishBox } from "./fish";

const skinIds = Object.keys(skins) as SkinId[];
const pathOf = (id: SkinId) => `${skins[id].path}${aboutPage.path}`;

for (const id of skinIds) {
  const path = pathOf(id);

  test.describe(`sobre mí en la skin ${id}`, () => {
    test("CA1: se llega desde la portada, en la misma skin", async ({ page }) => {
      await page.goto(skins[id].path);
      await page.getByRole("link", { name: "Más sobre mí" }).click();

      await expect(page).toHaveURL(path);
      await expect(page.locator("html")).toHaveAttribute("data-skin", id);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(aboutPage.title);
    });

    test("CA2: cada etapa dice desde y hasta cuándo, dónde y qué hizo", async ({ page }) => {
      await page.goto(path);
      for (const text of [lead, ...story]) await expect(page.getByText(text)).toBeVisible();

      const steps = page.locator(".timeline > li");
      await expect(steps).toHaveCount(stages.length);
      for (const [i, { from, to, role, place, what }] of stages.entries()) {
        await expect(steps.nth(i).getByRole("heading")).toHaveText(role);
        for (const text of [`${from} – ${to}`, place, what]) {
          await expect(steps.nth(i)).toContainText(text);
        }
      }
      for (const { name } of studies) {
        await expect(page.getByRole("heading", { name })).toBeVisible();
      }
    });

    test("CA7: las fechas son más chicas que el puesto", async ({ page }) => {
      await page.goto(path);
      const sizeOf = (text: string) =>
        page
          .locator(".timeline > li")
          .first()
          .locator(text)
          .evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
      expect(await sizeOf(".years")).toBeLessThan(await sizeOf("h3"));
    });

    test("CA4: toda página termina con el contacto, con el correo primero", async ({ page }) => {
      for (const url of [skins[id].path, `${skins[id].path}${projectsPage.path}`, path]) {
        await page.goto(url);
        const contact = page.locator("section").last();
        await expect(contact.getByRole("heading")).toHaveText("¿Hablamos?");

        const links = contact.getByRole("link");
        await expect(links).toHaveText([/^Correo/, /^LinkedIn/, /^GitHub/]);
        for (const { label, href } of profile.links) {
          await expect(links.filter({ hasText: label })).toHaveAttribute("href", href);
        }
      }
    });

    test("CA5: los botones de públicos abren esta página en la otra skin", async ({ page }) => {
      await page.goto(path);
      for (const other of skinIds) {
        await expect(page.getByRole("link", { name: skins[other].audience })).toHaveAttribute(
          "href",
          `${pathOf(other)}#publicos`,
        );
      }
    });

    for (const width of [360, 768, 1280, 2560]) {
      test(`001-CA9: a ${width} px se lee sin desplazarse hacia los costados`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path);

        const cut = await page.evaluate(() =>
          [...document.querySelectorAll("h1, h2, h3, p, li, span, a")]
            .filter((element) => {
              const { left, right } = element.getBoundingClientRect();
              return left < 0 || right > innerWidth;
            })
            .map((element) => element.textContent),
        );
        expect(cut).toEqual([]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      });
    }

    for (const width of [360, 1280]) {
      test(`001-CA4: sin errores de accesibilidad a ${width} px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path, { waitUntil: "networkidle" });

        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations).toEqual([]);
      });
    }

    test("001-CA3: con Tab se llega a todo y se ve el foco", async ({ page }) => {
      await page.goto(path);
      // El botón de pausa aparece cuando el pez está listo.
      if (id === "disruptive") {
        await expect(page.getByRole("button", { name: "Pausar" })).toBeVisible();
      }

      for (const link of await page.locator("a:visible, summary:visible, button:visible").all()) {
        await page.keyboard.press("Tab");
        await expect(link).toBeFocused();
        await expect(link).toHaveCSS("outline", /3px solid/);
      }
    });
  });
}

test("CA3: el recorrido va de lo más reciente a lo más viejo", () => {
  const years = stages.map(({ from }) => Number(from));
  expect(years).toEqual(years.toSorted((a, b) => b - a));
});

test("002-CA6: la minimalista y la moderna no descargan JavaScript", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto(pathOf("sober"), { waitUntil: "networkidle" });
  await page.goto(pathOf("medium"), { waitUntil: "networkidle" });

  expect(requests.filter((url) => url.endsWith(".js"))).toEqual([]);
});

for (const width of [375, 1280]) {
  test(`CA6: a ${width} px el pez termina en su lugar y se puede pausar`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(pathOf("disruptive"));
    const pause = page.getByRole("button", { name: "Pausar" });
    await expect(pause).toBeVisible();
    await page.locator("[data-nest]").scrollIntoViewIfNeeded();
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2500); // lo que tarda en llegar nadando
    await pause.click();
    await page.locator("[data-nest]").evaluate((nest) => nest.scrollIntoView({ block: "center" }));

    const nest = (await page.locator("[data-nest]").boundingBox())!;
    const fish = await fishBox(page);
    const slack = nest.height * 0.2;
    expect(fish.left).toBeGreaterThan(nest.x - slack);
    expect(fish.right).toBeLessThan(nest.x + nest.width + slack);
    expect(fish.top).toBeGreaterThan(nest.y - slack);
    expect(fish.bottom).toBeLessThan(nest.y + nest.height + slack);
  });
}
