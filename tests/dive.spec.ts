// La zambullida del pez. Los criterios están en specs/002-skins.
import { expect, test, type Page } from "@playwright/test";
import { skins } from "../src/data/skins";
import { coveredText, fishBox, greenPixels } from "./fish";

const { path } = skins.disruptive;
const pauseButton = (page: Page) => page.getByRole("button", { name: "Pausar" });
const drawing = (page: Page) => page.locator("[data-fish]");

/** Cuántos píxeles verdes del pez se ven: los que no tapa el líquido. */
function visibleFish(page: Page): Promise<number> {
  return page.evaluate(async () => {
    const [swimmer, liquid] = ["swimmer", "liquid"].map((name) =>
      document.querySelector<HTMLCanvasElement>(`[data-${name}]`)!,
    );
    const copy = document.createElement("canvas");
    copy.width = innerWidth;
    copy.height = innerHeight;
    const context = copy.getContext("2d")!;

    // La imagen 3D solo se puede leer en el mismo cuadro en que se dibuja.
    await new Promise(requestAnimationFrame);
    context.drawImage(swimmer, 0, 0, copy.width, copy.height);
    context.globalCompositeOperation = "destination-out";
    context.drawImage(liquid, 0, 0, copy.width, copy.height);

    const { data } = context.getImageData(0, 0, copy.width, copy.height);
    let green = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 1] > 200 && data[i + 2] < 100 && data[i + 3] > 200) green++;
    }
    return green;
  });
}

test("CA3: al bajar, el pez se hunde y desaparece; al subir, vuelve", async ({ page }) => {
  await page.goto(path);
  await expect(pauseButton(page)).toBeVisible();
  await expect(drawing(page)).toBeHidden();
  await expect.poll(() => visibleFish(page)).toBeGreaterThan(5000);

  await page.locator("[data-depths]").evaluate((depths) => depths.scrollIntoView({ block: "end" }));
  await expect.poll(() => visibleFish(page)).toBe(0);

  await page.evaluate(() => scrollTo(0, 0));
  await expect.poll(() => visibleFish(page)).toBeGreaterThan(5000);
});

test("CA17: ya hundido, el pez no aparece debajo del código, tampoco bajando rápido", async ({
  page,
}) => {
  await page.goto(path);
  await expect(pauseButton(page)).toBeVisible();
  await expect.poll(async () => (await fishBox(page)).left).toBeLessThan(Infinity);

  const depths = page.locator("[data-depths]");
  for (const block of ["end", "start"] as const) {
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await expect.poll(async () => (await fishBox(page)).left).toBeLessThan(Infinity);
    // De un salto, como quien baja rápido: no se dibuja ni un píxel, ni siquiera tapado.
    await depths.evaluate(
      (depths, block) => depths.scrollIntoView({ block, behavior: "instant" }),
      block,
    );
    expect((await fishBox(page)).left).toBe(Infinity);
  }
});

for (const [url, width, height] of [
  [path, 1440, 900],
  [`/en${path}`, 1280, 720],
  [path, 360, 760],
] as const) {
  test(`CA18: en ${url}, a ${width} px, el pez cruza entre los proyectos sin tocar un texto`, async ({
    page,
  }) => {
    test.slow(); // espera a que llegue nadando a cada lugar
    await page.setViewportSize({ width, height });
    await page.goto(url);
    await expect(page.getByRole("button", { name: /Pausar|Pause/ })).toBeVisible();

    const waters = await page.locator("[data-water]").all();
    expect(waters.length).toBeGreaterThan(1);
    const goTo = async (y: number) => {
      await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), y - height / 2);
      await page.waitForTimeout(1500);
    };
    const places = await page.locator("[data-water]").evaluateAll((waters) =>
      waters.map((water) => {
        const { top, height } = water.getBoundingClientRect();
        return { top: top + scrollY, height };
      }),
    );

    for (const [i, { top, height }] of places.entries()) {
      for (const share of [-0.5, 0, 0.5, 1, 1.5]) {
        await goTo(top + height * share);
        const fish = await fishBox(page);
        if (fish.left === Infinity) continue; // está afuera de la pantalla
        for (const area of [".featured", ".audience"]) {
          expect(await coveredText(page, fish, area), `agua ${i}, a ${share}`).toBe(0);
        }
        if (share === 0.5) expect(await greenPixels(page, waters[i])).toBeGreaterThan(300);
      }
    }
  });
}

test("CA13: el pez se inclina hacia el mouse, sin achicarse ni tapar el título", async ({
  page,
}) => {
  await page.goto(path);
  await expect(pauseButton(page)).toBeVisible();
  const title = (await page.locator(".message mark").boundingBox())!;
  const { left, right } = await fishBox(page);

  for (const [x, y] of [
    [640, 5],
    [5, 5],
    [5, 700],
    [640, 700],
    [1270, 700],
  ]) {
    await page.mouse.move(x, y);
    await page.waitForTimeout(1200); // lo que tarda en darse vuelta
    const fish = await fishBox(page);
    expect(fish.top).toBeGreaterThan(title.y + title.height);
    expect(fish.right - fish.left).toBeGreaterThan((right - left) * 0.75);
  }
});

test("CA4: el movimiento se puede pausar", async ({ page }) => {
  await page.goto(path);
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

test("CA5: con las animaciones reducidas no hay movimiento ni se descarga", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(path, { waitUntil: "networkidle" });

  await expect(drawing(page)).toBeVisible();
  await expect(page.getByRole("button")).toHaveCount(0);
  expect(requests.filter((url) => /dive.*\.js/.test(url))).toEqual([]);
});

test("CA6: las otras skins no descargan JavaScript", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto(skins.sober.path, { waitUntil: "networkidle" });
  await page.goto(skins.medium.path, { waitUntil: "networkidle" });

  expect(requests.filter((url) => url.endsWith(".js"))).toEqual([]);
});
