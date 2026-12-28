// El detalle de cada proyecto en las tres skins. Los criterios están en specs/009-detalle.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { changes } from "../src/data/dashboard";
import { dashboardProjects } from "../src/data/dashboard/summary";
import { details } from "../src/data/details";
import { detailPath, projects, projectsPage } from "../src/data/projects";
import { skins, type SkinId } from "../src/data/skins";

const skinIds = Object.keys(skins) as SkinId[];

test("todos los proyectos públicos tienen su detalle", () => {
  for (const { id } of projects) expect(details[id], id).toBeDefined();
});

for (const id of skinIds) {
  const { path } = skins[id];

  test.describe(`Detalle en la skin ${id}`, () => {
    test("CA1: se llega desde la página de proyectos", async ({ page }) => {
      for (const project of projects) {
        await page.goto(path + projectsPage.path);
        await page.getByRole("link", { name: `Ver más: ${project.name}` }).click();
        await expect(page).toHaveURL(path + detailPath(project.id));
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.name);
      }
    });

    test("CA2: se llega desde la tabla del dashboard", async ({ page }) => {
      await page.goto(`${path}dashboard/`);
      await expect(page.locator(".projects .more")).toHaveCount(
        dashboardProjects.filter(({ id }) => details[id]).length,
      );
      await page.getByRole("link", { name: "Ver más: DonaTrack" }).click();
      await expect(page).toHaveURL(path + detailPath("donatrack"));
    });

    test("CA7: el idioma y la skin llevan al mismo detalle", async ({ page }) => {
      const detail = detailPath("donatrack");
      await page.goto(path + detail);
      for (const other of skinIds) {
        const button = page.getByRole("link", { name: skins[other].audience });
        await expect(button).toHaveAttribute("href", `${skins[other].path}${detail}#publicos`);
      }
      await page.getByRole("link", { name: "English" }).first().click();
      await expect(page).toHaveURL(`/en${path}${detail}`);
    });

    test("CA11: cada tecnología abre en el dashboard los commits que dice", async ({ page }) => {
      for (const language of ["", "/en"]) {
        await page.goto(language + path + detailPath("donatrack"));
        const java = page.getByRole("link", { name: /^Java \d+ commits$/ });
        const commits = (await java.innerText()).match(/\d+/)![0];
        await java.click();

        await expect(page).toHaveURL(/dashboard\/\?proyecto=donatrack&tecnologia=java$/);
        await expect(page.locator('#tiempo h2 [data-figure="commits"]')).toHaveText(commits);
      }
    });

    test("CA15: los nombres entran en las tarjetas del mapa, sin cortarse", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      for (const language of ["", "/en"]) {
        await page.goto(language + path + detailPath("donatrack"));
        await page.evaluate(() => document.fonts.ready);
        for (const width of [1024, 1280, 1690]) {
          await page.setViewportSize({ width, height: 900 });
          const cut = await page.locator("#clases").evaluate((section) => {
            for (const panel of section.querySelectorAll<HTMLElement>("[role=tabpanel]")) {
              panel.hidden = false;
            }
            const names = [...section.querySelectorAll<HTMLElement>("[data-package] strong")];
            const isCut = (name: HTMLElement) => {
              const card = name.closest("button")!;
              const range = document.createRange();
              range.selectNodeContents(name);
              const [text, box] = [range, card].map((each) => each.getBoundingClientRect());
              const isInside = text.left > box.left + 2 && text.right < box.right - 2;
              return !isInside || card.scrollHeight > card.clientHeight + 1;
            };
            return names.filter(isCut).map(({ innerText }) => innerText);
          });
          expect(cut, `${language || "/es"} a ${width} px`).toEqual([]);
        }
      }
    });

    test("CA16: los textos usan todo el ancho de su contenedor", async ({ page }) => {
      await page.setViewportSize({ width: 1690, height: 900 });
      for (const project of ["dashboard", "donatrack"]) {
        await page.goto(path + detailPath(project));
        const narrow = await page.locator("main").evaluate((main) => {
          for (const fold of main.querySelectorAll("details")) fold.open = true;
          const texts = ".summary p, .lead, .telling, .did, .rest, .inside > *, details > ul";
          return [...main.querySelectorAll<HTMLElement>(texts)]
            .filter((text) => {
              const parent = getComputedStyle(text.parentElement!);
              const sides = parseFloat(parent.paddingLeft) + parseFloat(parent.paddingRight);
              const free = text.parentElement!.clientWidth - sides;
              const isColumn = parent.gridTemplateColumns.includes(" "); // ahí lo reparte la grilla
              return text.checkVisibility() && !isColumn && text.offsetWidth < free - 2;
            })
            .map(({ className, innerText }) => `${className}: ${innerText.slice(0, 40)}`);
        });
        expect(narrow, project).toEqual([]);
      }
    });

    test("CA6: si un diagrama no se descarga, se puede volver a intentar", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path + detailPath("donatrack"));
      const file = "**/_astro/donaciones.*.js";
      await page.route(file, (route) => route.abort());
      const failure = page.waitForEvent("requestfailed");
      const opener = page.locator('[data-package="P_ALG"]').first();
      await opener.click();
      await failure;
      await expect(page.getByRole("dialog")).toBeHidden();

      await page.unroute(file);
      await opener.click();
      await expect(page.getByRole("dialog")).toBeVisible();
    });

    test("CA6: en inglés, los paquetes y sus conexiones hablan inglés", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(`/en${path}${detailPath("donatrack")}`);
      await page.locator('[data-package="P_ALG"]').first().click();
      const explorer = page.getByRole("dialog", { name: "Matching algorithms" });
      await expect(explorer.locator("[data-status]")).toContainText("Select a class");
      await explorer.locator('.tag[data-package="P_PROP"]').first().click();
      const next = page.getByRole("dialog", { name: "Proposals" });
      await expect(next.locator("[data-status]")).toContainText("connects to");
      await expect(
        page.getByRole("button", { name: "Back to the previous package" }),
      ).toBeVisible();
    });

    test("CA6: de un paquete se salta a otro y se vuelve", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path + detailPath("donatrack"));
      const opener = page.locator('[data-package="P_ALG"]').first();
      await opener.click();
      const explorer = page.getByRole("dialog", { name: "Algoritmos de asignación" });
      await expect(explorer).toBeVisible();
      const back = page.getByRole("button", { name: "Volver al paquete anterior" });
      await expect(back).toBeHidden();

      // La etiqueta nombra la clase del otro paquete, y al llegar esa clase está elegida.
      await explorer.locator('.tag[data-package="P_PROP"]').first().click();
      const next = page.getByRole("dialog", { name: "Propuestas" });
      await expect(next.locator(".is-chosen")).toHaveCount(1);
      await expect(back).toHaveText("");
      await back.click();
      await expect(explorer).toBeVisible();
      await expect(back).toBeHidden();
      await expect(explorer.locator("svg.sheet")).toHaveCount(1);

      await page.keyboard.press("Escape");
      await expect(page.locator("dialog[open]")).toHaveCount(0);
      await expect(opener).toBeFocused();
    });

    test("CA6: el explorador se usa con teclado y es accesible", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path + detailPath("donatrack"));
      await page.locator('[data-package="P_ALG"]').first().press("Enter");
      const box = page.locator('dialog .class[data-name="AlgoritmoAsignacion"]');
      await box.press("Enter");
      await expect(box).toHaveClass(/is-chosen/);
      await expect(page.locator("dialog [data-status]")).toContainText("se conecta con");
      const { violations } = await new AxeBuilder({ page }).include("dialog").analyze();
      expect(violations.map(({ id, nodes }) => [id, nodes.map((n) => n.html)])).toEqual([]);
    });

    test("CA9: sin JavaScript se ve todo", async ({ browser }) => {
      const page = await browser.newPage({ javaScriptEnabled: false });
      await page.goto(path + detailPath("codigo-a-voluntad"));
      for (const panel of await page.getByRole("tabpanel", { includeHidden: true }).all()) {
        await expect(panel).toBeVisible();
      }
      await page.close();
    });

    test("los botones no tiemblan con el puntero en el borde", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path + detailPath("donatrack"));
      const next = page.locator("#paso-1 [data-next]");
      await next.scrollIntoViewIfNeeded();
      const { x, y } = (await next.boundingBox())!;
      await page.mouse.move(x + 2, y + 2);
      const places = await next.evaluate(async (button) => {
        const seen = new Set<number>();
        await new Promise(requestAnimationFrame);
        for (let i = 0; i < 10; i++) {
          await new Promise(requestAnimationFrame);
          seen.add(button.getBoundingClientRect().top);
        }
        return seen.size;
      });
      expect(places).toBe(1);
    });

    test("CA13: la pantalla acompaña la lectura de un paso", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width: 1280, height: 600 });
      await page.goto(path + detailPath("donatrack"));
      const step = page.locator("#paso-1");
      await step.locator("summary").click();
      const image = step.locator("figure");
      const topOf = (selector: string) =>
        step.locator(selector).evaluate((element) => element.getBoundingClientRect().top);
      await step.evaluate((element) => {
        const { top, height } = element.getBoundingClientRect();
        const figure = element.querySelector("figure")!.offsetHeight;
        scrollBy({ top: top + (height - figure) / 2, behavior: "instant" });
      });
      expect(await topOf(".telling")).toBeLessThan(0); // el texto ya subió
      expect(await topOf("figure")).toBeGreaterThanOrEqual(0); // la pantalla, no
      await expect(image).toBeInViewport({ ratio: 0.99 });
    });

    for (const project of projects) {
      const detail = details[project.id]!;
      const { steps } = detail.journey;

      test(`CA12: ${project.name} dice primero qué hace y qué hice`, async ({ page }) => {
        await page.goto(path + detailPath(project.id));
        const headings = page.getByRole("heading", { level: 2 });
        await expect(headings.nth(0)).toHaveText("Qué hace");
        await expect(headings.nth(1)).toHaveText("Qué hice yo");
        await expect(page.getByText(detail.summary.does)).toBeVisible();
        await expect(page.getByText(detail.summary.did)).toBeVisible();
      });

      test(`CA3 y CA4: ${project.name} está completo`, async ({ page }) => {
        await page.goto(path + detailPath(project.id));
        await expect(page.locator("main article h2")).toHaveText([
          detail.journey.title,
          "Cómo está hecho por dentro",
          "Todo lo demás",
        ]);

        const own = changes.filter((change) => change.project === project.id);
        const links = page.locator("#mas .groups li > a");
        const hrefs = await links.evaluateAll((all) =>
          all.map((link) => link.getAttribute("href")),
        );
        expect(hrefs.toSorted()).toEqual(own.map(({ href }) => href).toSorted());

        // La lista de proyectos recorta estos puntos: acá tienen que estar todos.
        for (const { text } of project.contributions) {
          await expect(page.locator("#mas")).toContainText(text);
        }

        const decisions = [
          ...steps.flatMap(({ decisions }) => decisions),
          ...(detail.decisions?.list ?? []),
        ];
        await expect(page.locator("main li > :is(h3, h4)")).toHaveText(
          decisions.map(({ title }) => title),
        );
        await expect(page.locator("main").getByText("En lugar de:")).toHaveCount(decisions.length);
        await expect(page.locator("main").getByText("Por qué:")).toHaveCount(decisions.length);
      });

      test(`CA5: el recorrido de ${project.name} va de a un paso`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.goto(path + detailPath(project.id));
        const journey = page.locator("#recorrido");
        // Los nombres de los pasos no se pisan, tampoco donde no entran todos juntos.
        for (const width of [360, 1024, 1280]) {
          await page.setViewportSize({ width, height: 800 });
          const wide = await journey
            .getByRole("tab")
            .evaluateAll((tabs) => tabs.filter((tab) => tab.scrollWidth > tab.clientWidth).length);
          expect(wide).toBe(0);
          await expect(journey.getByRole("heading", { name: steps[0].title })).toHaveCount(1);
        }
        for (const [i, { title, spot, decisions }] of steps.entries()) {
          await expect(journey.getByRole("tab", { selected: true })).toHaveText(title);
          await expect(journey.getByRole("tabpanel")).toHaveCount(1);
          if (spot) {
            if (decisions.length > 0) await journey.locator("summary:visible").click();
            await journey.getByRole("button", { name: "Verlo en el diagrama" }).click();
            await expect(page.locator("dialog .is-chosen")).toHaveAttribute("data-name", spot.name);
            await page.getByRole("button", { name: "Cerrar" }).click();
          }
          if (i < steps.length - 1) await journey.getByRole("button", { name: /^Sigue:/ }).click();
        }
      });

      test(`CA5: la galería de ${project.name} pasa las pantallas`, async ({ page }) => {
        await page.route(/youtube/, (route) => route.fulfill({ body: "" }));
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.goto(path + detailPath(project.id));
        const gallery = page.getByRole("region", { name: `Pantallas de ${project.name}` });
        const slides = gallery.locator("[data-track] > li");
        const count = await slides.count();
        await expect(slides.first()).toHaveClass(/is-current/);
        // Con una sola pantalla no hay a dónde ir: los botones sobran.
        if (count === 1) return expect(gallery.getByRole("button")).toHaveCount(0);
        if (detail.video) {
          await gallery.getByRole("link", { name: /YouTube/ }).click();
          await expect(gallery.locator("iframe")).toHaveCount(1);
        }
        for (let i = 1; i < count; i++) {
          await gallery.getByRole("button", { name: "Pantalla siguiente" }).click();
          await expect(slides.nth(i)).toHaveClass(/is-current/);
        }
        await expect(gallery.locator("iframe")).toHaveCount(0); // al pasar, el video se corta
        await expect(gallery.getByRole("button", { name: "Pantalla siguiente" })).toBeDisabled();
      });

      test(`CA6: los diagramas de ${project.name} se ven de a uno`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.goto(path + detailPath(project.id));
        for (const [anchor, section] of [
          ["clases", detail.classes],
          ["despliegue", detail.deployment],
        ] as const) {
          await page.getByRole("tab", { name: section.title }).click();
          const panel = page.locator(`#${anchor}`);
          await expect(panel).toBeVisible();
          for (const { id, name } of section.services ?? []) {
            await panel.getByRole("tab", { name, exact: true }).click();
            await expect(panel.getByRole("tabpanel")).toHaveCount(1);
            await expect(panel.locator(`#servicio-${id} [data-package]`).first()).toBeVisible();
          }
          const { drawing, original } = section;
          const pieces = drawing?.columns.flat() ?? original?.pieces;
          if (!pieces) continue;
          await panel.getByText("El diagrama en palabras", { exact: true }).click();
          await expect(panel.locator("details li")).toHaveCount(pieces.length);
          await panel.getByRole("button", { name: "Abrir a pantalla completa" }).click();
          await expect(page.getByRole("dialog", { name: section.title })).toBeVisible();
          await page.keyboard.press("Escape");
        }
        await expect(page.locator("#clases")).toBeHidden();
      });

      for (const width of [360, 1280]) {
        test(`CA8: ${project.name} a ${width} px entra y es accesible`, async ({ page }) => {
          await page.emulateMedia({ reducedMotion: "reduce" });
          await page.setViewportSize({ width, height: 800 });
          await page.goto(path + detailPath(project.id));
          // Se abre todo a la vez, para revisar también lo que empieza cerrado.
          await page.locator("main").evaluate((main) => {
            for (const panel of main.querySelectorAll<HTMLElement>("[role=tabpanel]")) {
              panel.hidden = false;
            }
            for (const fold of main.querySelectorAll("details")) fold.open = true;
          });
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          );
          expect(overflow).toBeLessThanOrEqual(0);
          const { violations } = await new AxeBuilder({ page }).analyze();
          expect(violations.map(({ id, nodes }) => [id, nodes.map((n) => n.html)])).toEqual([]);
        });
      }
    }
  });
}
