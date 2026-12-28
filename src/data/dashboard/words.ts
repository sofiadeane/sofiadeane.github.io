// Las palabras que arman los gráficos: números, fechas y textos con cifras. Las usan la
// página y el navegador, así que van aparte de english.ts, que pesa mucho más. Lo que no
// cambia al filtrar se traduce ahí, como en el resto de la web.

const spanish = {
  tag: "es-AR",
  units: { commit: "commit", change: "cambio", line: "línea" },
  noCommits: "Sin commits",
  noneFound: "No hay commits con estos filtros.",
  busiest: (day: string, commits: string) => `El día con más: ${day}, con ${commits}.`,
  commitsIn: (commits: string, month: string) => `${commits} en ${month}`,
  linesIn: (added: string, deleted: string) => `+${added} y −${deleted}`,
  between: (from: string, to: string) => `${from} a ${to}`,
};

const english: typeof spanish = {
  tag: "en-US",
  units: { commit: "commit", change: "change", line: "line" },
  noCommits: "No commits",
  noneFound: "No commits match these filters.",
  busiest: (day, commits) => `Busiest day: ${day}, with ${commits}.`,
  commitsIn: (commits, month) => `${commits} in ${month}`,
  linesIn: (added, deleted) => `+${added} and −${deleted}`,
  between: (from, to) => `${from} to ${to}`,
};

/** Todo lo que hace falta para escribir una cifra o una fecha en un idioma. */
export function wordsIn(language: "es" | "en") {
  const { tag, units, between, ...texts } = { es: spanish, en: english }[language];

  /** Lo que no se puede saber llega como NaN y se muestra con una raya. */
  const format = (value: number) =>
    Number.isNaN(value) ? "—" : Math.round(value).toLocaleString(tag);

  /** "1 commit", "2 commits" */
  const count = (value: number, unit: keyof typeof units) =>
    `${format(value)} ${units[unit]}${Math.round(value) === 1 ? "" : "s"}`;

  // Los datos guardan las fechas como "2026-12-03" y los meses como "2026-12".

  /** "diciembre de 2026" */
  const monthName = (month: string) =>
    new Date(`${month}-15T12:00`).toLocaleDateString(tag, { month: "long", year: "numeric" });

  /** "dic" */
  const shortMonth = (month: string) =>
    new Date(`${month}-15T12:00`).toLocaleDateString(tag, { month: "short" }).replace(".", "");

  /** "3 de diciembre de 2026" */
  const dayName = (date: string) =>
    new Date(`${date}T12:00`).toLocaleDateString(tag, { dateStyle: "long" });

  /** "agosto de 2026" o "agosto a diciembre de 2026", según lo que abarque. */
  function periodName(from: string, to: string) {
    if (from === to) return monthName(from);
    const isOneYear = from.slice(0, 4) === to.slice(0, 4);
    return between(isOneYear ? monthName(from).split(" ")[0] : monthName(from), monthName(to));
  }

  return { ...texts, tag, format, count, monthName, shortMonth, dayName, periodName };
}

export type Words = ReturnType<typeof wordsIn>;
