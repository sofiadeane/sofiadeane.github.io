// Las tres skins. Cada una es una página con su logo, sus estilos y su mensaje.
// Los colores y las letras están en src/styles/skins/.

export const skins = {
  sober: {
    path: "/minimalista/",
    promise: "Minimalista, limpia y formal.", // cómo se presenta en la entrada
    audience: "Quiero ir al grano", // qué busca quien la elige
    message: "Convierto problemas complejos en herramientas simples de usar.",
  },
  medium: {
    path: "/moderna/",
    promise: "Moderna, creativa y colorida.",
    audience: "Quiero recorrer con color",
    message: "Datos, software y diseño para que lo complejo se vuelva simple.",
    highlight: "se vuelva simple",
  },
  disruptive: {
    path: "/unica/",
    promise: "Única, nueva y memorable.",
    audience: "Quiero que me sorprendan",
    message: "Menos fricción. Más sentido.",
    highlight: "Más sentido.",
  },
};

export type SkinId = keyof typeof skins;

/** Publica una misma página en las tres skins. La usan las páginas de `pages/[skin]/`. */
export const skinPaths = () =>
  Object.entries(skins).map(([skin, { path }]) => ({
    params: { skin: path.replaceAll("/", "") },
    props: { skin: skin as SkinId },
  }));
