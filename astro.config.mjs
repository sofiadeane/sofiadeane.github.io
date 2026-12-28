import { defineConfig } from "astro/config";

export default defineConfig({
  // Dirección pública: Astro la usa para armar los enlaces completos.
  site: "https://sofiadeane.github.io",
  // El español va sin nada adelante; el inglés, en /en. Astro.currentLocale dice cuál es.
  i18n: { defaultLocale: "es", locales: ["es", "en"] },
});
