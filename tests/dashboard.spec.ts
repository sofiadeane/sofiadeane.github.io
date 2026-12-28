// El tablero en un navegador. Spec 005.
// Los datos cambian todos los días: lo que se espera se calcula, no se escribe a mano.
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { total, type Figure, type Scope } from "../src/data/dashboard/filter.ts";
import { activity } from "../src/data/dashboard/index.ts";
import { contributions, months, periods, rows, years } from "../src/data/dashboard/summary.ts";
import { wordsIn } from "../src/data/dashboard/words.ts";

const { format, monthName } = wordsIn("es");

const skins = ["minimalista", "moderna", "unica"];
const url = (query = "", skin = "moderna") => `/${skin}/dashboard/${query}`;
const filter = (page: Page, name: string) => page.getByRole("combobox", { name });
const inCard = (page: Page, card: string, name: string) =>
  page.locator(`#${card}`).getByRole("button", { name });
const bubble = (page: Page, tech: string) => page.locator(`#stack [value="${tech}"]`);

/** Todas las cifras grandes tienen que dar lo mismo que los datos completos con ese filtro. */
async function expectScope(page: Page, scope: Scope) {
  const places: [string, Figure][] = [
    ["tiempo h2", "commits"],
    ["prs", "pullsMerged"],
    ["prs", "pullsOpen"],
    ["revisiones", "reviews"],
    ["lineas", "inNewFiles"],
    ["lineas", "deleted"],
    ["detalle", "changes"],
  ];
  for (const [card, figure] of places) {
    await expect(page.locator(`#${card} [data-figure="${figure}"]`), figure).toHaveText(
      format(total(rows, figure, scope)),
    );
  }
  const changes = total(rows, "changes", scope);
  await expect(page.locator("#detalle li:visible")).toHaveCount(Math.min(changes, 8));
}

test("CA2: tocar la fila de un proyecto cambia todo el tablero", async ({ page }) => {
  await page.goto(url());
  const contributions = await page.locator('[data-contributions="total"]').textContent();
  await inCard(page, "proyectos", "DonaTrack").click();
  await expectScope(page, { project: "donatrack" });

  const own = (figure: Figure) => total(rows, figure, { project: "donatrack" });
  await expect(page.getByRole("status")).toHaveText(
    `${format(own("commits"))} commits, DonaTrack.`,
  );
  await expect(filter(page, "Proyecto")).toHaveValue("donatrack");
  await expect(page.locator('#proyectos [data-project="donatrack"] .sheet')).toBeVisible();
  await expect(page.locator("#proyectos tbody.dim")).toHaveCount(5); // siguen, para comparar
  const pulls = own("pullsMerged") + own("pullsOpen");
  await expect(page.locator("#prs li:not(.off)")).toHaveCount(pulls);
  await expect(page.locator("#ia .case:visible")).toHaveCount(1);
  await expect(bubble(page, "react").locator("..")).toHaveClass("gone"); // no usa React
  await expect(bubble(page, "java").locator("b")).toHaveText(
    format(total(rows, "commits", { project: "donatrack", tech: "java" })),
  );
  // GitHub no las separa por proyecto: siguen siendo las generales, y lo dice.
  await expect(page.locator('[data-contributions="total"]')).toHaveText(contributions!);
  await expect(page.locator("[data-general]")).toBeVisible();
});

test("tocar una tecnología muestra dónde se usó, y tocarla otra vez la suelta", async ({
  page,
}) => {
  await page.goto(url());
  await bubble(page, "java").click();
  await expectScope(page, { tech: "java" });
  await expect(page.locator('#proyectos [data-project="donatrack"] [data-figure]')).toHaveText([
    format(total(rows, "commits", { tech: "java", project: "donatrack" })),
    format(total(rows, "pullsMerged", { tech: "java", project: "donatrack" })),
    "—", // de una revisión no se sabe la tecnología
  ]);
  await expect(bubble(page, "css")).toHaveClass(/dim/); // las demás siguen a la vista

  await bubble(page, "java").click();
  await expectScope(page, {});
});

test("tocar un tipo de cambio deja solo ese tipo en la lista", async ({ page }) => {
  await page.goto(url());
  await inCard(page, "cambios", "Correcciones").click();
  await expectScope(page, { type: "fixed" });
  await expect(page.locator("#detalle li:visible .tag")).toHaveText(Array(8).fill("Correcciones"));
  await page.getByRole("button", { name: "Ver más" }).click();
  await expect(page.locator("#detalle li:visible")).toHaveCount(24);
  await expect(page.locator("#detalle li:visible a").nth(8)).toBeFocused();
});

test("CA3: el período se elige en la frase, en una columna o arrastrando", async ({ page }) => {
  await page.goto(url());
  const [last3] = periods;
  await filter(page, "Período").selectOption(last3.name);
  await expectScope(page, { from: last3.from, to: last3.to });

  const month = months.at(-2)!;
  await page.locator(`#lineas [value="${month}..${month}"]`).click();
  await expectScope(page, { from: month, to: month });
  await expect(page.locator('[data-value="periodo"]')).toHaveText(monthName(month));

  await page.locator("#tiempo").scrollIntoViewIfNeeded();
  const plot = (await page.locator("[data-timeline]").boundingBox())!;
  const at = (month: string) => plot.x + (months.indexOf(month) / (months.length - 1)) * plot.width;
  await page.mouse.move(at("2026-05"), plot.y + 40);
  await page.mouse.down();
  await page.mouse.move(at("2026-08"), plot.y + 60, { steps: 5 });
  await page.mouse.up();
  await expectScope(page, { from: "2026-05", to: "2026-08" });
  await expect(page).toHaveURL(/\?periodo=2026-05\.\.2026-08$/);
});

test("cada año dice sus commits y, al tocarlo, filtra todo el tablero", async ({ page }) => {
  await page.goto(url());
  for (const { name, from, to } of years) {
    const year = inCard(page, "tiempo", name);
    await expect(year).toContainText(format(total(rows, "commits", { from, to })));
    await year.click();
    await expectScope(page, { from, to });
    await expect(filter(page, "Período")).toHaveValue(`${from}..${to}`);
  }
});

test("las contribuciones se llenan con lo que está en repos públicos", async ({ page }) => {
  await page.goto(url());
  const filled = () =>
    page
      .locator("[data-share]")
      .evaluate((bar) => bar.clientWidth / bar.parentElement!.clientWidth);
  const sum = (list: { total: number; private: number }[]) => {
    const all = list.reduce((count, month) => count + month.total, 0);
    return { all, inPublic: all - list.reduce((count, month) => count + month.private, 0) };
  };
  const { all, inPublic } = sum(contributions);
  await expect(page.locator('[data-contributions="total"]')).toHaveText(format(all));
  await expect(page.locator('[data-contributions="public"]')).toHaveText(format(inPublic));
  await expect.poll(filled).toBeCloseTo(inPublic / all, 1);
});

test("los filtros se combinan, y el botón los limpia", async ({ page }) => {
  await page.goto(url());
  await inCard(page, "proyectos", "Código a Voluntad").click();
  await bubble(page, "javascript").click();
  await inCard(page, "cambios", "Pruebas").click();
  await expectScope(page, { project: "codigo-a-voluntad", tech: "javascript", type: "tests" });

  await page.getByRole("button", { name: "Ver todo" }).click();
  await expectScope(page, {});
  await expect(page).toHaveURL((address) => address.search === "");
  await expect(filter(page, "Proyecto")).toBeFocused();
});

test("CA5: la dirección guarda lo elegido, y el botón atrás lo deshace", async ({ page }) => {
  await page.goto(url("?proyecto=am2&periodo=2026-01..2026-12"));
  const scope = { project: "am2", from: "2026-01", to: "2026-12" };
  await expectScope(page, scope);
  await inCard(page, "proyectos", "Guía de estudio de AM2").click();
  await expectScope(page, { from: "2026-01", to: "2026-12" });
  await page.goBack();
  await expectScope(page, scope);
});

test("una dirección mal escrita muestra todo", async ({ page }) => {
  await page.goto(url("?proyecto=no-existe&tecnologia=x&periodo=1999..2000&tipo=nada"));
  await expectScope(page, {});
});

test("un gráfico sin datos lo dice, en lugar de quedar vacío", async ({ page }) => {
  await page.goto(url("?proyecto=donatrack&tecnologia=react")); // DonaTrack no usa React
  await expectScope(page, { project: "donatrack", tech: "react" });
  for (const card of ["cambios", "lineas", "detalle"]) {
    await expect(page.locator(`#${card} [data-empty]`)).toBeVisible();
  }
  await page.goto(url("?proyecto=am2"));
  await expect(page.locator("#ia [data-empty]")).toBeVisible();
});

test("señalar un proyecto adelanta su curva y muestra el dato de cada marca", async ({ page }) => {
  await page.goto(url());
  await inCard(page, "proyectos", "DonaTrack").hover();
  await expect(page.locator("[data-timeline]")).toHaveClass(/previewing/);
  await bubble(page, "java").hover();
  await expect(page.locator("[data-tooltip]")).toHaveText(
    `${format(total(rows, "commits", { tech: "java" }))} commitsJava`,
  );
  await expectScope(page, {}); // señalar no elige
});

test("CA9: se usa entero con el teclado", async ({ page }) => {
  await page.goto(url());
  await inCard(page, "proyectos", "UTN.BA Helper").focus();
  await page.keyboard.press("Enter");
  await expectScope(page, { project: "utn-ba-helper" });
  await page.keyboard.press("Enter"); // suelta
  await expect(bubble(page, "python")).toBeVisible(); // vuelve recién al soltar el proyecto
  await bubble(page, "python").focus();
  await expect(page.locator("[data-tooltip]")).toHaveClass(/shown/);
  await page.keyboard.press("Space");
  await expectScope(page, { tech: "python" });
  await page.keyboard.press("Space");

  const from = page.getByRole("slider", { name: "Desde" });
  await from.focus();
  await page.keyboard.press("ArrowRight");
  await expect(from).toHaveAttribute("aria-valuetext", monthName(months[1]));
  await expectScope(page, { from: months[1], to: months.at(-1) });
});

test("con animaciones reducidas, los números cambian sin pasos intermedios", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(url());
  const after = await page.evaluate(() => {
    document.querySelector<HTMLElement>('#proyectos [value="am2"]')!.click();
    return document.querySelector('#tiempo [data-figure="commits"]')!.textContent;
  });
  expect(after).toBe(format(total(rows, "commits", { project: "am2" })));
});

/** El dibujo del fondo de los commits, para saber si cambió. */
const drawing = (page: Page) =>
  page.locator("[data-hex]").evaluate((canvas) => (canvas as HTMLCanvasElement).toDataURL());
const countMoving = (page: Page) =>
  page.evaluate(
    () => document.getAnimations().filter(({ playState }) => playState === "running").length,
  );

/** Dónde está la luz de la linterna, en píxeles, dentro del código de las revisiones. */
const light = (page: Page) =>
  page
    .locator("#revisiones .dots")
    .evaluate((code) =>
      ["--x", "--y"].map((name) => parseFloat(getComputedStyle(code).getPropertyValue(name))),
    );

/** Dónde está cada pez de la pecera. */
const fishPlaces = (page: Page) =>
  page.locator("#prs li").evaluateAll((all) =>
    all.map((fish) => {
      const { x, y } = fish.getBoundingClientRect();
      return [Math.round(x * 10), Math.round(y * 10)];
    }),
  );

test("CA17: en la única, el botón de pausa detiene todo lo que se mueve solo", async ({ page }) => {
  await page.goto(url("", "unica"));
  const pause = page.getByRole("button", { name: "Pausar" });
  await expect(pause).toBeVisible();
  const before = await drawing(page);
  await expect.poll(() => drawing(page)).not.toBe(before);
  expect(await countMoving(page)).toBeGreaterThan(20); // el agua y las burbujas
  const swimming = await fishPlaces(page);
  await expect.poll(() => fishPlaces(page)).not.toEqual(swimming);
  await page.locator("#revisiones").scrollIntoViewIfNeeded();
  const walking = await light(page);
  await expect.poll(() => light(page)).not.toEqual(walking);

  await pause.click();
  await expect.poll(() => countMoving(page)).toBe(0);
  const still = await drawing(page);
  const resting = await fishPlaces(page);
  await page.waitForTimeout(1000); // la luz frena de a poco
  const parked = await light(page);
  await page.waitForTimeout(400);
  expect(await light(page)).toEqual(parked);
  expect(await drawing(page)).toBe(still);
  expect(await fishPlaces(page)).toEqual(resting);

  await page.getByRole("button", { name: "Seguir" }).click();
  await expect.poll(() => drawing(page)).not.toBe(still);
});

test("CA17: con animaciones reducidas, la única se ve completa y quieta", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(url("", "unica"));
  const blank = await page.evaluate(() => {
    const canvas = document.createElement("canvas");
    const { width, height } = document.querySelector<HTMLCanvasElement>("[data-hex]")!;
    return Object.assign(canvas, { width, height }).toDataURL();
  });
  const still = await drawing(page);
  expect(still).not.toBe(blank);
  await page.waitForTimeout(400);
  expect(await drawing(page)).toBe(still);
  expect(await countMoving(page)).toBe(0);
  await expect(page.getByRole("button", { name: "Pausar" })).toHaveCount(0);
});

test("CA18: con el mouse encima, los peces de la única se ordenan en grilla", async ({ page }) => {
  await page.goto(url("", "unica"));
  const card = page.locator("#prs");
  await card.scrollIntoViewIfNeeded();
  const isInGrid = () =>
    card.locator("li").evaluateAll((all) =>
      all.every((fish) => {
        const { m11, m22, m41, m42 } = new DOMMatrix(getComputedStyle(fish).transform);
        return m11 === 1 && m22 === 1 && Math.abs(m41) + Math.abs(m42) < 0.1;
      }),
    );
  expect(await isInGrid()).toBe(false);

  await card.hover({ position: { x: 20, y: 20 } });
  await expect.poll(isInGrid).toBe(true);
  await page.mouse.move(0, 0);
  await expect.poll(isInGrid).toBe(false);

  await card.getByRole("link").first().focus(); // también con el teclado
  await expect.poll(isInGrid).toBe(true);
});

test("CA19: con el mouse encima, el código hexadecimal se detiene", async ({ page }) => {
  await page.goto(url("", "unica"));
  await page.locator("#tiempo").hover({ position: { x: 20, y: 20 } });
  await page.waitForTimeout(200);
  const still = await drawing(page);
  await page.waitForTimeout(400);
  expect(await drawing(page)).toBe(still);

  await page.mouse.move(0, 0);
  await expect.poll(() => drawing(page)).not.toBe(still);
});

test("CA20: la linterna ilumina la revisión señalada, con el mouse o el teclado", async ({
  page,
}) => {
  await page.goto(url("", "unica"));
  const reviews = page.locator("#revisiones").getByRole("link");
  await page.locator("#revisiones").scrollIntoViewIfNeeded();
  /** A cuántos píxeles está la luz del centro de una revisión. */
  const distanceTo = async (review: Locator) => {
    const { x, y, width, height } = (await review.boundingBox())!;
    const code = (await page.locator("#revisiones .dots").boundingBox())!;
    const [left, top] = await light(page);
    return Math.hypot(code.x + left - x - width / 2, code.y + top - y - height / 2);
  };

  await reviews.first().hover();
  await expect.poll(() => distanceTo(reviews.first())).toBeLessThan(2);
  await reviews.last().focus();
  await expect.poll(() => distanceTo(reviews.last())).toBeLessThan(2);
});

for (const width of [390, 1280, 1920]) {
  test(`la cantidad de días queda en el centro del círculo a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(url("", "unica"));
    const center = (selector: string) =>
      page.locator(selector).evaluate((element) => {
        const { x, y, width, height } = element.getBoundingClientRect();
        return [x + width / 2, y + height / 2];
      });
    const text = await center("#dias .card-top");
    const circle = await center("#dias .calendar");
    expect(Math.abs(text[0] - circle[0])).toBeLessThan(2);
    expect(Math.abs(text[1] - circle[1])).toBeLessThan(2);
  });
}

test("en la única, los días acompañan a la tabla de proyectos al bajar", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(url("?proyecto=donatrack", "unica")); // con una fila abierta, la tabla crece
  const boxOf = async (selector: string) => (await page.locator(selector).boundingBox())!;
  await page.locator("#proyectos").evaluate((table) => {
    const { top, height } = table.getBoundingClientRect();
    scrollBy({ top: top + height / 4, behavior: "instant" });
  });
  const table = await boxOf("#proyectos");
  const days = await boxOf("#dias");
  const filters = await boxOf(".filters");
  expect(days.y).toBeGreaterThan(table.y);
  expect(days.y).toBeGreaterThanOrEqual(filters.y + filters.height); // no los tapan los filtros
  await expect(page.locator("#dias .calendar")).toBeInViewport({ ratio: 1 });

  // Al terminar la tabla se frenan: no pisan lo que sigue.
  await page.locator("#proyectos").evaluate((table) => {
    scrollBy({ top: table.getBoundingClientRect().bottom - 300, behavior: "instant" });
  });
  const end = await boxOf("#proyectos");
  const stopped = await boxOf("#dias");
  expect(stopped.y + stopped.height).toBeLessThanOrEqual(end.y + end.height + 1);
});

for (const skin of skins) {
  test.describe(skin, () => {
    test("CA9: axe no encuentra problemas, con y sin filtros", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" }); // mide los colores ya quietos
      for (const query of [
        "",
        "?proyecto=donatrack&tecnologia=java&tipo=tests&periodo=2026-10..2026-12",
      ]) {
        await page.goto(url(query, skin));
        const { violations } = await new AxeBuilder({ page }).analyze();
        const found = violations.flatMap(({ id, nodes }) =>
          nodes.map(({ html }) => `${id}: ${html.slice(0, 160)}`),
        );
        expect(found, query).toEqual([]);
      }
    });

    test("CA13: en un celular la página no se desplaza hacia los costados", async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      for (const query of ["", "?proyecto=red-por-la-infancia&periodo=2026-12..2026-12"]) {
        await page.goto(url(query, skin));
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
      }
    });
  });
}

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("CA10: se ve todo, sin controles que no harían nada", async ({ page }) => {
    await page.goto(url("?proyecto=donatrack"));
    await expect(page.locator('#tiempo h2 [data-figure="commits"]')).toHaveText(
      format(activity.commits.length),
    );
    await expect(page.locator("#detalle li:visible")).toHaveCount(total(rows, "changes"));
    await expect(page.locator(".sheet:visible")).toHaveCount(6);
    await expect(page.locator("form")).toBeHidden();
    await expect(page.getByRole("slider")).toHaveCount(0);
  });
});
