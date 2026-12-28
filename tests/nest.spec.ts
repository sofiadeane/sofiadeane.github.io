// El separador y el nido del pez en la única: specs/003-proyectos, CA16 y CA17.
import { expect, test } from "@playwright/test";
import { aboutPage } from "../src/data/about";
import { projectsPage } from "../src/data/projects";
import { skins } from "../src/data/skins";
import { fishBox } from "./fish";

const urls = ["", projectsPage.path, aboutPage.path].map((path) => skins.disruptive.path + path);

for (const url of urls) {
  for (const size of [
    { width: 375, height: 760 },
    { width: 1280, height: 800 },
    { width: 1280, height: 1600 },
  ]) {
    test(`CA16: en ${url}, a ${size.width} × ${size.height}, el pez termina junto al título`, async ({
      page,
    }) => {
      await page.setViewportSize(size);
      await page.goto(url);
      await expect(page.getByRole("button", { name: "Pausar" })).toBeVisible();
      const place = page.locator("[data-nest]");
      await place.evaluate((nest) => nest.scrollIntoView({ block: "center" }));
      await page.waitForTimeout(2500); // lo que tarda en llegar nadando

      const nest = (await place.boundingBox())!;
      const title = (await page.locator("#audience-title").boundingBox())!;
      if (size.width > size.height) expect(nest.x).toBeGreaterThanOrEqual(title.x + title.width);
      else expect(nest.y + nest.height).toBeLessThanOrEqual(title.y);

      const fish = await fishBox(page);
      const slack = nest.height * 0.2; // lo que se mueve al nadar
      expect(fish.left).toBeGreaterThan(nest.x - slack);
      expect(fish.right).toBeLessThan(nest.x + nest.width + slack);
      expect(fish.top).toBeGreaterThan(nest.y - slack);
      expect(fish.bottom).toBeLessThan(nest.y + nest.height + slack);
    });
  }
}

test("CA17: en las tres skins una línea separa los proyectos de los públicos", async ({ page }) => {
  for (const { path } of Object.values(skins)) {
    for (const url of [path, path + projectsPage.path, path + aboutPage.path]) {
      await page.goto(url);
      await expect(page.locator("#publicos")).toHaveCSS("border-top-style", "solid");
    }
  }
});
