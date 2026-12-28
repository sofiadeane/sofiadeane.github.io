// Los proyectos por área en las tres skins. Los criterios están en specs/007-perfiles.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { backgroundIn } from "../src/data/about";
import { areas, contributionsIn, projectsBy } from "../src/data/areas";
import { allProjects, projects, projectsPage } from "../src/data/projects";
import { skins, type SkinId } from "../src/data/skins";
import { removeLeftovers } from "./leftovers";

const skinIds = Object.keys(skins) as SkinId[];

for (const id of skinIds) {
  const { path } = skins[id];

  for (const area of areas) {
    test.describe(`${area.title} en la skin ${id}`, () => {
      test("CA1 y CA5: se llega desde proyectos y queda marcada", async ({ page }) => {
        await page.goto(path + projectsPage.path);
        const nav = page.getByRole("navigation", { name: "Proyectos por área" });
        await expect(nav.locator("[aria-current]")).toHaveText("Todos");
        await nav.getByRole("link", { name: area.title }).click();

        await expect(page).toHaveURL(path + area.path);
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(area.title);
        await expect(page.getByText(area.lead)).toBeVisible();
        await expect(nav.locator("[aria-current]")).toHaveText(area.title);
        await expect(page.locator(".menu [aria-current]:visible")).toHaveText("Proyectos");
      });

      test("CA2 y CA3: van todos los proyectos, y lo del área va primero", async ({ page }) => {
        await page.goto(path + area.path);
        const list = projectsBy(area.id);
        await expect(page.locator("article h2")).toHaveText(list.map(({ name }) => name));

        for (const [i, project] of list.entries()) {
          const featured = contributionsIn(area.id, project);
          const points = page.getByRole("article").nth(i).locator(".summary li");
          await expect(points).toHaveCount(project.contributions.length);
          const first = (await points.allTextContents()).slice(0, featured.length);
          expect(first.map((text) => text.trim())).toEqual(featured.map(({ text }) => text));
        }
      });

      test("CA4: los botones de públicos abren la misma área", async ({ page }) => {
        await page.goto(path + area.path);
        for (const other of skinIds) {
          const button = page.getByRole("link", { name: skins[other].audience });
          await expect(button).toHaveAttribute("href", `${skins[other].path}${area.path}#publicos`);
        }
      });

      test("CA6: termina con la experiencia y los estudios del área", async ({ page }) => {
        await page.goto(path + area.path);
        const names = backgroundIn(area).map(({ name }) => name);
        await expect(page.locator(".studies h3")).toHaveText(names);
      });

      for (const width of [360, 1280]) {
        test(`a ${width} px entra en la pantalla y es accesible`, async ({ page }) => {
          await page.setViewportSize({ width, height: 800 });
          await page.goto(path + area.path, { waitUntil: "networkidle" });
          await removeLeftovers(page);

          const cut = await page.evaluate(() =>
            [...document.querySelectorAll("h1, h2, h3, p, li, dd, summary, a")]
              .filter((element) => element.getBoundingClientRect().right > innerWidth)
              .map((element) => element.textContent),
          );
          expect(cut).toEqual([]);
          const { violations } = await new AxeBuilder({ page }).analyze();
          expect(violations).toEqual([]);
        });
      }
    });
  }
}

test("CA2: cada área empieza por el proyecto que más tiene, y todas tienen algo", () => {
  for (const { id } of areas) {
    const counts = projectsBy(id).map((project) => contributionsIn(id, project).length);
    const own = allProjects.filter(({ onlyIn }) => onlyIn === id);
    expect(counts).toHaveLength(projects.length + own.length);
    expect(counts).toEqual(counts.toSorted((a, b) => b - a));
    expect(counts[0]).toBeGreaterThan(0);
  }
});

test("el proyecto propio de un área no sale en la portada ni en las otras páginas", async ({
  page,
}) => {
  const own = allProjects.filter(({ onlyIn }) => onlyIn);
  expect(own.length).toBeGreaterThan(0);

  for (const { path } of Object.values(skins)) {
    for (const { onlyIn, name } of own) {
      const others = areas.filter(({ id }) => id !== onlyIn).map((area) => area.path);
      for (const place of ["", projectsPage.path, ...others]) {
        await page.goto(path + place);
        await expect(page.getByRole("heading", { name })).toHaveCount(0);
      }
    }
  }
});
