// Dibuja la imagen que muestran las redes al compartir la web, en español y en inglés.
// Uso: npm run update:share. Hay que correrlo si cambian el nombre, el titular o lo que busco.
import { readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { english } from "../src/data/english.ts";
import { profile } from "../src/data/profile.ts";

const FONT = "node_modules/@fontsource-variable/unbounded/files/unbounded-latin-wght-normal.woff2";
const size = { width: 1200, height: 630 };

const embed = async (path, type) =>
  `data:${type};base64,${(await readFile(path)).toString("base64")}`;
const [font, fish] = await Promise.all([
  embed(FONT, "font/woff2"),
  embed("public/fish.svg", "image/svg+xml"),
]);

/** La única en una tarjeta: arriba, la superficie; abajo, el agua. */
const card = (headline, availability) => `
  <style>
    @font-face { font-family: Unbounded; font-weight: 200 900; src: url(${font}); }
    * { box-sizing: border-box; margin: 0; }
    body { height: 630px; background: #fff; font-family: Unbounded; overflow: hidden; }
    .fish { position: absolute; top: 40px; left: 60px; width: 300px; }
    h1 { position: absolute; top: 204px; left: 60px; font-size: 92px; font-weight: 900; letter-spacing: -0.05em; line-height: 1; white-space: nowrap; }
    .water { position: absolute; inset: 340px 0 0; padding: 52px 64px 0; background: #000; color: #fff; }
    .water p { font-size: 30px; font-weight: 500; line-height: 1.5; }
    .water strong { display: inline-block; margin-top: 26px; padding: 6px 14px; background: #7dff29; color: #000; font-size: 30px; font-weight: 800; }
  </style>
  <img class="fish" src="${fish}" alt="">
  <h1>${profile.name}</h1>
  <div class="water"><p>${headline.replace(" · ", "<br>")}</p><strong>${availability}</strong></div>`;

const translations = { es: (text) => text, en: (text) => english[text] };
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: size });
for (const [language, t] of Object.entries(translations)) {
  await page.setContent(card(t(profile.headline), t(profile.availability)));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/share/${language}.png` });
}
await browser.close();
