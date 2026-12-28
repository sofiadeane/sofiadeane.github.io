// La página de proyectos en las tres skins. Los criterios están en specs/003-proyectos.
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { areas } from "../src/data/areas";
import { coverOf, detailPath, projects, projectsPage } from "../src/data/projects";
import { skins, type SkinId } from "../src/data/skins";
import { removeLeftovers } from "./leftovers";

const skinIds = Object.keys(skins) as SkinId[];
const pathOf = (id: SkinId) => `${skins[id].path}${projectsPage.path}`;
const pauseButton = (page: Page) => page.getByRole("button", { name: "Pausar" });

const arrowOpacity = (name: Locator) =>
  name.evaluate((h3) => getComputedStyle(h3, "::after").opacity);

/** Lo que está mal en los proyectos con capturas al lado: vacío si todo entra en su alto. */
const overflowing = (page: Page) =>
  page.locator("article:not(.text-only)").evaluateAll((articles) =>
    articles.flatMap((article) => {
      const boxOf = (element: Element) => element.getBoundingClientRect();
      const images = boxOf([...article.querySelectorAll("figure")].at(-1)!);
      const summary = boxOf(article.querySelector(".summary")!);
      // Lo que no entra pasa a otra columna, a la derecha, que no se ve.
      const seen = [...article.querySelectorAll(".summary :is(h3, li, dl)")].filter(
        (element) => boxOf(element).width > 0 && boxOf(element).left < summary.right,
      );
      const problems = [
        boxOf(article.querySelector(".project-detail")!).bottom > images.bottom + 1 &&
          "pasa las capturas",
        seen.some((element) => boxOf(element).bottom > summary.bottom + 1) && "un punto cortado",
        seen.length === 1 && "el título quedó solo",
      ];
      return problems.filter(Boolean).map((problem) => `${article.id}: ${problem}`);
    }),
  );

for (const id of skinIds) {
  const path = pathOf(id);

  test.describe(`proyectos en la skin ${id}`, () => {
    test("CA1: se llega desde la portada", async ({ page }) => {
      await page.goto(skins[id].path);
      await page.getByRole("link", { name: "Ver qué hice en cada proyecto" }).click();

      await expect(page).toHaveURL(path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(projectsPage.title);
    });

    test("CA11: la portada muestra captura, nombre, tipo, resultado y rol, y lleva a cada detalle", async ({
      page,
    }) => {
      for (const project of projects) {
        await page.goto(skins[id].path);
        const link = page.locator(".featured").getByRole("link", { name: project.name });
        for (const text of [project.area, project.result, project.role]) {
          await expect(link).toContainText(text);
        }
        const cover = coverOf(project).file.replace(/\.\w+$/, "");
        await expect(link.locator("img")).toHaveAttribute("src", new RegExp(cover));

        await link.click();
        await expect(page).toHaveURL(skins[id].path + detailPath(project.id));
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.name);
      }
    });

    test("CA12: la captura y el texto alternan los lados", async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 800 });

      const startsWithImage = (rows: string, image: string, text: string) =>
        page.locator(rows).evaluateAll(
          (all, [image, text]) =>
            all.map((row) => {
              const left = (part: string) => row.querySelector(part)!.getBoundingClientRect().left;
              return left(image) < left(text);
            }),
          [image, text],
        );

      await page.goto(skins[id].path);
      const sides = projects.map((_, i) => i % 2 === 0);
      expect(await startsWithImage(".featured .project", "img", "h3")).toEqual(sides);
      await page.goto(path);
      expect(await startsWithImage("article", "img", "h2")).toEqual(sides);
    });

    test("CA2: cada proyecto resume su problema, lo que hice y el contexto", async ({ page }) => {
      await page.setViewportSize({ width: 2560, height: 1440 });
      await page.goto(path);

      for (const [i, project] of projects.entries()) {
        const article = page.getByRole("article").nth(i);
        await expect(article.getByText(project.problem)).toBeVisible();
        await expect(article.getByRole("heading", { level: 3 })).toHaveText(
          project.contributionsTitle,
        );
        await expect(article.getByText(project.context)).toBeVisible();
        for (const { text } of project.contributions) {
          await expect(article.getByText(text)).toBeVisible();
        }
        for (const { label, href } of project.links) {
          const link = article.getByRole("link", { name: label, exact: true });
          const isExternal = href.startsWith("https://");
          await expect(link).toHaveAttribute("href", isExternal ? href : skins[id].path + href);
        }
      }
    });

    // El detalle lo cuenta con otras palabras: lo que se compara es la evidencia.
    test("CA3: en el detalle está la evidencia de cada punto", async ({ page }) => {
      for (const { id: project, contributions } of projects) {
        await page.goto(skins[id].path + detailPath(project));
        for (const { href } of contributions.flatMap(({ evidence = [] }) => evidence)) {
          await expect(page.locator(`main a[href="${href}"]`), href).not.toHaveCount(0);
        }
      }
    });

    for (const language of ["", "/en"]) {
      test(`CA20: el texto no pasa a las capturas (${language || "/es"})`, async ({ page }) => {
        for (const { path: section } of [projectsPage, ...areas]) {
          await page.goto(language + skins[id].path + section);
          for (const width of [800, 1024, 1180, 1280, 1440, 1920, 2560]) {
            await page.setViewportSize({ width, height: Math.round(width * 0.6) });
            expect(await overflowing(page), `${section} a ${width} px`).toEqual([]);
          }
        }
      });
    }

    test("CA21: en el celular van los dos primeros puntos", async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 760 });
      await page.goto(path);
      for (const article of await page.getByRole("article").all()) {
        await expect(article.locator(".summary li:visible")).toHaveCount(2);
      }
    });

    test("CA7: van en el orden de la spec", async ({ page }) => {
      await page.goto(path);

      await expect(page.getByRole("heading", { level: 2 })).toHaveText([
        "DonaTrack",
        "Código a Voluntad",
        "Dashboard de mi actividad en GitHub",
        "Rediseño Red por la Infancia",
        "Gestión de bicicletería",
        "R2D2",
        "Guía de estudio de AM2",
        "UTN.BA Helper",
        /tres maneras/,
        "¿Hablamos?",
      ]);
    });

    test("CA9 y CA10: cada captura carga y tiene descripción y epígrafe", async ({ page }) => {
      await page.goto(path);

      for (const [i, { images }] of projects.entries()) {
        const figures = page.getByRole("article").nth(i).getByRole("figure");
        await expect(figures).toHaveCount(images.length);

        for (const { alt, caption } of images) {
          const figure = figures.filter({ hasText: caption });
          const image = figure.getByRole("img", { name: alt });
          await image.scrollIntoViewIfNeeded();
          await expect(image).toHaveJSProperty("complete", true);
          expect(await image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(
            0,
          );
          await expect(figure.getByText(caption)).toBeVisible();
        }
      }
    });

    for (const width of [360, 768, 1280, 2560]) {
      test(`CA8: a ${width} px se lee sin desplazarse hacia los costados`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path);
        await removeLeftovers(page);

        // Mira también los textos: un estilo que esconde el sobrante no los salva.
        const cut = await page.evaluate(() =>
          [...document.querySelectorAll("h1, h2, p, li, dt, dd, summary, figcaption, a")]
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
        await removeLeftovers(page);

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

      for (const element of await page
        .locator("a:visible, summary:visible, button:visible")
        .all()) {
        await page.keyboard.press("Tab");
        await expect(element).toBeFocused();
        await expect(element).toHaveCSS("outline", /3px solid/);
      }
    });

    test("002-CA1: usa solo su logo", async ({ page }) => {
      await page.goto(path);

      const logos = page.locator('img[src^="/logos/"]');
      await expect(logos).toHaveCount(1);
      await expect(logos).toHaveAttribute("src", `/logos/${id}.svg`);
    });
  });
}

test("CA22: en la única, el primer proyecto asoma apenas se abre la página", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto(skins.disruptive.path + projectsPage.path);
  await expect(page.getByRole("heading", { level: 2 }).first()).toBeInViewport({ ratio: 1 });
});

for (const id of ["sober", "disruptive"] as const) {
  test(`CA1: en la portada ${id}, los proyectos están a un toque apenas se abre`, async ({
    page,
  }) => {
    for (const viewport of [
      { width: 360, height: 640 },
      { width: 1280, height: 720 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto(skins[id].path);
      const link = page.getByRole("main").getByRole("link", { name: "Ver proyectos" });
      await expect(link).toBeInViewport({ ratio: 1 });
      await expect(link).toHaveAttribute("href", skins[id].path + projectsPage.path);
    }
  });
}

test("CA3: los trabajos en equipo lo aclaran y enlazan la evidencia de cada punto", () => {
  for (const { name, contributionsTitle, contributions, context } of projects) {
    const isTeam = /^(Equipo de|Trabajo en equipo)/.test(context);
    expect(contributions.length, name).toBeGreaterThanOrEqual(isTeam ? 6 : 5);
    if (!isTeam) continue;

    expect(contributionsTitle, name).toBe("Algunas de mis contribuciones");
    for (const { text, evidence } of contributions) expect(evidence?.length, text).toBeTruthy();
  }
});

test("CA4: el contexto dice si fue individual o en equipo, y en qué estado está", () => {
  for (const { name, context } of projects) {
    expect(context, name).toMatch(
      /^(Equipo de \S+ personas|Trabajo en equipo|Aporte individual|Trabajo individual)/,
    );
    expect(context, name).toMatch(/Terminado|en curso|esperan revisión/);
  }
});

test("CA10: los proyectos con antes y después lo dicen en el epígrafe", () => {
  for (const id of ["red-por-la-infancia", "utn-ba-helper"]) {
    const { images } = projects.find((project) => project.id === id)!;
    expect(images.map(({ caption }) => caption.split(":")[0])).toEqual(["Antes", "Después"]);
  }
});

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("CA5: los botones de públicos abren la misma página en otra skin", async ({ page }) => {
    await page.goto(pathOf("sober"));

    for (const id of ["medium", "disruptive", "sober"] as const) {
      const button = page.getByRole("link", { name: skins[id].audience });
      await button.click();
      await expect(page).toHaveURL(`${pathOf(id)}#publicos`);
      await expect(button).toHaveAttribute("aria-current", "page");
      await expect(button).toBeInViewport({ ratio: 1 });
    }
  });
});

test("002-CA6: la minimalista y la moderna no descargan JavaScript", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto(pathOf("sober"), { waitUntil: "networkidle" });
  await page.goto(pathOf("medium"), { waitUntil: "networkidle" });

  expect(requests.filter((url) => url.endsWith(".js"))).toEqual([]);
});

test("002-CA4: el pez que acompaña se puede pausar", async ({ page }) => {
  await page.goto(pathOf("disruptive"));
  await expect(pauseButton(page)).toBeVisible();

  const before = await page.screenshot();
  await expect.poll(async () => before.equals(await page.screenshot())).toBe(false);

  await pauseButton(page).click();
  await page.mouse.move(0, 0);
  const paused = await page.screenshot();
  await page.waitForTimeout(300);
  expect(await page.screenshot()).toEqual(paused);
  await expect(page.getByRole("button", { name: "Seguir" })).toBeVisible();
});

test.describe("en una pantalla táctil", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 375, height: 760 } });

  for (const id of skinIds) {
    test(`CA14: en la skin ${id} la flecha aparece al tocar, no antes`, async ({ page }) => {
      await page.goto(skins[id].path);
      const name = page.locator(".project h3").first();
      await expect(name).toHaveCSS("text-decoration-line", "none");
      expect(await arrowOpacity(name)).toBe("0");

      await name.scrollIntoViewIfNeeded();
      const { x, y } = (await name.boundingBox())!;
      await page.mouse.move(x + 10, y + 10);
      await page.mouse.down(); // el dedo apoyado
      await expect(name).toHaveCSS("text-decoration-line", "underline");
      expect(await arrowOpacity(name)).toBe("1");
    });
  }
});

for (const id of skinIds) {
  test(`CA15: en la skin ${id} la flecha aparece al pasar el mouse`, async ({ page }) => {
    await page.goto(skins[id].path);
    const name = page.locator(".project h3").first();

    expect(await arrowOpacity(name)).toBe("0");
    await name.hover();
    expect(await arrowOpacity(name)).toBe("1");
  });
}

test("002-CA5: con las animaciones reducidas no hay pez en movimiento ni se descarga", async ({
  page,
}) => {
  let downloaded = 0; // en bytes, de código
  page.on("response", async (response) => {
    if (response.url().endsWith(".js")) downloaded += (await response.body()).length;
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(pathOf("disruptive"), { waitUntil: "networkidle" });

  await expect(page.getByRole("button")).toHaveCount(0);
  await expect(page.locator("[data-swimmer]")).toBeHidden();
  expect(downloaded).toBeLessThan(10_000); // Three.js pesa más de 400.000
});
