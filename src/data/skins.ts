// Las tres skins. Cada una es una página con su logo y sus estilos.
// Los colores y las letras están en src/styles/skins/. Los textos, en profile.ts.

export const skins = {
  sober: {
    path: "/minimalista/",
    audience: "Quiero ir al grano", // qué busca quien la elige
  },
  medium: {
    path: "/moderna/",
    audience: "Quiero recorrer con color",
  },
  disruptive: {
    path: "/unica/",
    audience: "Quiero que me sorprendan",
  },
};

export type SkinId = keyof typeof skins;

/** Las tres skins dicen lo mismo: para los buscadores, la principal es la única, y su
 *  portada es la entrada de la web. */
export const mainAddress = (path = "") => (path ? skins.disruptive.path + path : "/");

/** Publica una misma página en las tres skins. La usan las páginas de `pages/[skin]/`. */
export const skinPaths = () =>
  Object.entries(skins).map(([skin, { path }]) => ({
    params: { skin: path.replaceAll("/", "") },
    props: { skin: skin as SkinId },
  }));
