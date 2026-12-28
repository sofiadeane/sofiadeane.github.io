// La web en dos idiomas. El español está en los datos y en los componentes. El inglés,
// en english.ts. Las páginas son las mismas: en inglés, la dirección empieza con /en.
import { english, sameInEnglish } from "./english";
import { detailPath, projects } from "./projects";

export const languages = {
  es: { name: "Español", tag: "es-AR", prefix: "" },
  en: { name: "English", tag: "en-US", prefix: "/en" },
};

export type Language = keyof typeof languages;

/** Lo que necesita un componente para hablar en el idioma de su página (Astro.currentLocale). */
export function speak(locale = "es") {
  const language = locale as Language;

  /** Traduce un texto. Si falta la traducción, la web no se construye. */
  const t = (text: string): string => {
    if (language === "es" || sameInEnglish.includes(text) || !/\p{L}/u.test(text)) return text;
    if (!english[text]) throw new Error(`Falta traducir en src/data/english.ts: "${text}"`);
    return english[text];
  };

  /** Traduce un nombre si tiene traducción. Las tecnologías, por ejemplo, casi nunca. */
  const nameOf = (text: string) => (language === "en" && english[text]) || text;

  /** Arma un enlace interno en el mismo idioma. */
  const to = (path: string) => languages[language].prefix + path;

  return { language, other: language === "es" ? "en" : "es", t, nameOf, to } as const;
}

/** El detalle de cada proyecto todavía está solo en español. */
const onlyInSpanish = projects.map(({ id }) => detailPath(id));

/** Recibe la página o su dirección entera. */
export const hasTranslation = (page = "") => !onlyInSpanish.some((path) => page.endsWith(path));

interface Route {
  params: Record<string, string | undefined>;
  props?: Record<string, unknown>;
}

/** Publica cada página en los dos idiomas. La usan las páginas de `pages/[...lang]/`. */
export const inEveryLanguage = (routes: Route[] = [{ params: {} }]) =>
  routes.flatMap((route) =>
    [undefined, "en"].map((lang) => ({ ...route, params: { ...route.params, lang } })),
  );
