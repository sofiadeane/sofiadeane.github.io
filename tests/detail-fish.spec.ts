// El recorrido del pez en el detalle de un proyecto: specs/009-detalle, CA14.
import { expect, test } from "@playwright/test";
import { detailPath, projects } from "../src/data/projects";
import { skins } from "../src/data/skins";
import { coveredText, fishBox } from "./fish";

const ARRIVES = 1500; // lo que tarda en llegar nadando

const cases: [project: string, width: number, height: number][] = [
  ...projects.map(({ id }): [string, number, number] => [id, 1690, 900]),
  ["dashboard", 1280, 720],
  ["donatrack", 1440, 900],
  ["am2", 1024, 700],
];

for (const [project, width, height] of cases) {
  test.describe(`${project} a ${width} px`, () => {
    test.use({ viewport: { width, height } });

    test.beforeEach(async ({ page }) => {
      await page.goto(skins.disruptive.path + detailPath(project));
      await expect(page.getByRole("button", { name: "Pausar" })).toBeVisible();
      await page.locator("#diagramas summary:visible").click(); // las palabras, a la vista
    });

    test("CA14: el pez no tapa los textos y se va mientras se mira el diagrama", async ({
      page,
    }) => {
      const middleOf = (selector: string) =>
        page.locator(selector).evaluateAll((elements) => {
          const element = elements.find((each) => each.checkVisibility())!;
          const { top, height } = element.getBoundingClientRect();
          return top + scrollY + height / 2;
        });
      const readAt = async (middle: number) => {
        await page.evaluate(
          (middle) => scrollTo({ top: middle - innerHeight / 2, behavior: "instant" }),
          middle,
        );
        await page.waitForTimeout(ARRIVES);
      };

      await readAt(await middleOf("#diagramas [data-stop]"));
      expect((await fishBox(page)).left).toBe(Infinity); // no se dibuja ni un píxel

      // Debajo del diagrama cruza de derecha a izquierda, sin volver nunca para atrás.
      const start = await page
        .locator("#diagramas :is(li, .source):visible")
        .last()
        .evaluate((element) => element.getBoundingClientRect().bottom + scrollY);
      const end = await middleOf("#mas h2");
      let seen = 0;
      let last = width;
      for (let share = 0; share <= 1; share += 0.125) {
        await readAt(start + (end - start) * share);
        const fish = await fishBox(page);
        if (fish.left === Infinity) continue;
        seen++;
        expect(await coveredText(page, fish), `a ${share} del cruce`).toBeLessThan(0.1);
        const center = (fish.left + fish.right) / 2;
        expect(center, `a ${share} del cruce`).toBeLessThan(last + 5);
        last = center;
      }
      expect(seen).toBeGreaterThan(4);
      expect(last).toBeLessThan(width / 2);

      // Mientras se lee lo demás, está afuera.
      for (const fold of await page.locator("#mas .rest > details > summary").all()) {
        await fold.click();
      }
      await readAt(await middleOf("#mas .rest"));
      expect((await fishBox(page)).left).toBe(Infinity);
    });

    test("CA14: el pez termina en su nido", async ({ page }) => {
      const nest = page.locator("[data-nest]");
      await nest.evaluate((element) => element.scrollIntoView({ block: "center" }));
      await expect(async () => {
        const place = (await nest.boundingBox())!;
        const fish = await fishBox(page);
        const slack = place.height * 0.2;
        expect(fish.left).toBeGreaterThan(place.x - slack);
        expect(fish.right).toBeLessThan(place.x + place.width + slack);
        expect(fish.top).toBeGreaterThan(place.y - slack);
        expect(fish.bottom).toBeLessThan(place.y + place.height + slack);
      }).toPass({ timeout: 8000 });
    });
  });
}

test.describe("al cambiar de paso", () => {
  test.use({ viewport: { width: 1690, height: 900 } });

  test("CA14: el camino se rehace", async ({ page }) => {
    await page.goto(skins.disruptive.path + detailPath("utn-ba-helper"));
    await expect(page.getByRole("button", { name: "Pausar" })).toBeVisible();

    const tabs = page.locator("#recorrido").getByRole("tab");
    await tabs.last().click(); // es más corto: todo lo de abajo sube

    await page.locator("#recorrido").evaluate((element) => {
      const bottom = element.getBoundingClientRect().bottom + scrollY;
      scrollTo({ top: bottom - innerHeight * 0.7, behavior: "instant" });
    });
    await page.waitForTimeout(ARRIVES * 2);
    const fish = await fishBox(page);
    expect(fish.left).toBeLessThan(Infinity); // se lo ve

    // Al cambiar el tamaño de la ventana se rehace siempre: tiene que quedar donde estaba.
    await page.evaluate(() => dispatchEvent(new Event("resize")));
    await page.waitForTimeout(ARRIVES * 2);
    const again = await fishBox(page);
    expect(Math.abs(fish.top - again.top)).toBeLessThan(30);
    expect(Math.abs(fish.left - again.left)).toBeLessThan(30);
  });
});
