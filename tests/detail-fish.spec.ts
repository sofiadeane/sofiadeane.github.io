// El recorrido del pez en el detalle de un proyecto: specs/009-detalle, CA14.
import { expect, test } from "@playwright/test";
import { detailPath } from "../src/data/projects";
import { skins } from "../src/data/skins";
import { coveredText, fishBox } from "./fish";

const ARRIVES = 1500; // lo que tarda en llegar nadando

for (const [project, width, height] of [
  ["dashboard", 1280, 720],
  ["dashboard", 1690, 900],
  ["donatrack", 1440, 900],
  ["am2", 1024, 700],
] as const) {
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

      const start = await middleOf("#diagramas summary");
      const end = await middleOf("[data-nest]");
      let seen = 0;
      for (let share = 0; share <= 1; share += 0.1) {
        await readAt(start + (end - start) * share);
        const fish = await fishBox(page);
        if (fish.left === Infinity) continue;
        seen++;
        expect(await coveredText(page, fish), `a ${share} del camino`).toBeLessThan(0.1);
      }
      expect(seen).toBeGreaterThan(7);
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
