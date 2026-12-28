import { defineConfig } from "@playwright/test";

// Un puerto propio, para no probar por error el sitio de `npm run dev`.
const url = "http://localhost:4330";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  // GitHub dibuja el pez sin placa de video y tarda más. Si algo falla por eso, prueba otra vez.
  timeout: process.env.CI ? 90_000 : 45_000,
  retries: process.env.CI ? 1 : 0,
  // Usa el Chrome ya instalado: no hay que descargar otro navegador.
  use: {
    channel: "chrome",
    // En GitHub no hay placa de video: esto le permite a Chrome dibujar el pez igual.
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
    baseURL: url,
    // Las pruebas entran como quien ya vio la pista de la varita. La pista se prueba aparte.
    storageState: {
      cookies: [],
      origins: [{ origin: url, localStorage: [{ name: "wand-hint", value: "seen" }] }],
    },
  },
  // Prueba lo mismo que se publica: el resultado de `npm run build`.
  // Con `--ignore-lock` funciona aunque ya haya otro `npm run preview` abierto.
  webServer: { command: "npm run preview -- --port 4330 --ignore-lock", url },
});
