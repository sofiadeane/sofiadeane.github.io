// El botón "atrás" con la página guardada tal como quedó. Los criterios están en specs/002-skins.
import { expect, test } from "@playwright/test";
import { projectsPage } from "../src/data/projects";
import { skins } from "../src/data/skins";

// Playwright apaga esa memoria del navegador: acá se prende, como la tiene cualquier persona.
test.use({
  launchOptions: {
    args: ["--enable-unsafe-swiftshader"],
    ignoreDefaultArgs: ["--disable-back-forward-cache"],
  },
});

test("CA29: al volver después de la mordida, la portada queda como antes", async ({ page }) => {
  const { path } = skins.disruptive;
  await page.goto(path);
  await expect(page.getByRole("button", { name: "Pausar" })).toBeVisible();
  await page.evaluate(() =>
    addEventListener("pageshow", ({ persisted }) => {
      document.body.dataset.restored = String(persisted);
    }),
  );

  await page.locator("[data-bubble]").click();
  await expect(page).toHaveURL(path + projectsPage.path);
  await page.evaluate(() => history.back()).catch(() => {}); // la página se va antes de contestar
  await expect(page.locator("body")).toHaveAttribute("data-restored", "true");

  await page.waitForTimeout(2000); // más de lo que espera el reloj de respaldo
  await expect(page).toHaveURL(path);
  await expect(page.locator("[data-circle]")).toBeHidden();
  await expect(page.locator("[data-bubble]")).toBeInViewport({ ratio: 1 });
});
