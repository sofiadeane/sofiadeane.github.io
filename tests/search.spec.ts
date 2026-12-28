// Lo que leen los buscadores. Los criterios están en specs/002-skins.
import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { profile } from "../src/data/profile";

const site = "https://sofiadeane.github.io";

test("CA24: el mapa de la web tiene la dirección principal de cada página", async ({ page }) => {
  const robots = await (await page.request.get("/robots.txt")).text();
  expect(robots).toContain(`Sitemap: ${site}/sitemap.xml`);

  const map = await (await page.request.get("/sitemap.xml")).text();
  const inMap = [...map.matchAll(/<loc>(.+?)<\/loc>/g)].map(([, address]) => address);

  // La página 404 es la única que no dice cuál es su dirección principal.
  const pages = readdirSync("dist", { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".html") && file !== "404.html")
    .map((file) => readFileSync(`dist/${file}`, "utf8"));
  const main = pages.map((html) => html.match(/rel="canonical" href="(.+?)"/)![1]);

  expect(inMap.toSorted()).toEqual([...new Set(main)].toSorted());
  for (const address of inMap) {
    expect((await page.request.get(address.replace(site, ""))).status(), address).toBe(200);
  }
});

for (const home of ["/", "/en/"]) {
  test(`CA25: ${home} dice de quién es`, async ({ page }) => {
    await page.goto(home);
    const text = await page.locator('script[type="application/ld+json"]').textContent();
    const { mainEntity: person } = JSON.parse(text!);

    expect(person.name).toBe(profile.name);
    expect(person.url).toBe(site + home);
    expect(person.sameAs).toEqual(profile.links.slice(0, 2).map(({ href }) => href));
    expect(text).not.toContain("@gmail"); // el correo está a la vista, no servido para robots
  });
}
