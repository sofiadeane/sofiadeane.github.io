// La entrada: la pantalla dividida en tres. Los criterios están en specs/002-skins.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { profile } from "../src/data/profile";
import { skins } from "../src/data/skins";

for (const [width, height] of [
  [360, 640],
  [844, 390],
  [1280, 720],
]) {
  test(`CA8: en ${width} × ${height} se ven las tres opciones sin desplazarse`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");

    await expect(page.getByRole("heading", { name: profile.name })).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole("main").getByRole("link")).toHaveCount(3);
    await expect(page.getByRole("link", { name: "English" })).toBeInViewport({ ratio: 1 });
    for (const { promise } of Object.values(skins)) {
      await expect(page.getByRole("link", { name: promise })).toBeInViewport({ ratio: 1 });
      await expect(page.getByText(promise)).toBeInViewport({ ratio: 1 });
    }
    const content = await page.evaluate(() => {
      const { scrollWidth, scrollHeight } = document.documentElement;
      return [scrollWidth, scrollHeight];
    });
    expect(content).toEqual([width, height]);

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  });
}

test("CA8: con teclado se llega a las tres opciones", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "English" })).toBeFocused();
  for (const { promise } of Object.values(skins)) {
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: promise })).toBeFocused();
    await expect(page.getByRole("link", { name: promise })).toHaveCSS("outline", /3px solid/);
  }
});

test("001-CA6: la vista previa de la entrada lleva el nombre y la presentación", async ({
  page,
}) => {
  await page.goto("/");
  const preview = (property: string) => page.locator(`meta[property="og:${property}"]`);
  await expect(preview("title")).toHaveAttribute("content", profile.name);
  await expect(preview("description")).toHaveAttribute("content", profile.intro.lead);
});
