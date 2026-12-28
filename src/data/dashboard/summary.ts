// Prepara lo que muestra el tablero: las filas para sumar y las opciones de cada filtro.
import { totalBy, type Row } from "./filter.ts";
import { activity, changes, type ChangeType, type State } from "./index.ts";
import { others, sources } from "./sources.ts";
import { technologies } from "./technologies.ts";

/** Los proyectos en el orden en que se muestran. "Otros públicos" va al final. */
export const dashboardProjects = [...sources, others];

export const changeTypes: { id: ChangeType; name: string; phrase: string }[] = [
  { id: "created", name: "Funciones creadas", phrase: "las funciones creadas" },
  { id: "modified", name: "Funciones modificadas", phrase: "las funciones modificadas" },
  { id: "fixed", name: "Correcciones", phrase: "las correcciones" },
  { id: "visual", name: "Visuales", phrase: "los cambios visuales" },
  { id: "tests", name: "Pruebas", phrase: "las pruebas" },
  { id: "internal", name: "Internos", phrase: "los cambios internos" },
  { id: "unclassified", name: "Sin clasificar", phrase: "lo que falta clasificar" },
];

export const states: { id: State; name: string }[] = [
  { id: "merged", name: "Integrados" },
  { id: "open", name: "En revisión" },
  { id: "unmerged", name: "Sin integrar" },
];

const unique = <T>(list: T[]) => [...new Set(list)];
const techOf = new Map(activity.commits.map(({ sha, tech }) => [sha, tech]));
const techIn = (shas: string[]) => unique(shas.flatMap((sha) => techOf.get(sha) ?? []));

/** Todos los hechos. Los cambios van primero, en el mismo orden que la lista del detalle. */
export const rows: Row[] = [
  ...changes.map(({ project, date, state, type, commits }): Row => {
    return { kind: "change", project, date, state, tech: techIn(commits), types: [type] };
  }),
  ...activity.commits.map(({ sha, repo: _repo, title: _title, ...commit }): Row => {
    const types = changes.filter(({ commits }) => commits.includes(sha)).map(({ type }) => type);
    return { kind: "commit", ...commit, state: commit.state as State, types: unique(types) };
  }),
  // La tecnología y el tipo de un pull request son los de sus cambios.
  ...activity.pullRequests.map(({ project, number, date, state }): Row => {
    const own = changes.filter((change) => change.project === project && change.pull === number);
    return {
      kind: "pull",
      project,
      date,
      state: state as State,
      tech: techIn(own.flatMap(({ commits }) => commits)),
      types: unique(own.map(({ type }) => type)),
    };
  }),
  // Una revisión es a código de otra persona: no tiene tecnología ni tipo.
  ...activity.reviews.map(({ project, date }): Row => {
    return { kind: "review", project, date, state: "merged", tech: [], types: [] };
  }),
];

/** Dónde empieza cada clase de fila: el primer pull request es `rows[firstRow.pull]`. */
export const firstRow = {
  change: 0,
  pull: rows.findIndex(({ kind }) => kind === "pull"),
  review: rows.findIndex(({ kind }) => kind === "review"),
};

/** Las tecnologías con al menos dos commits, de la más usada a la menos usada. */
const used = totalBy(rows, "commits", {}, ({ tech }) => tech);
export const stack = technologies
  .filter(({ id }) => used[id] >= 2)
  .sort((a, b) => used[b.id] - used[a.id])
  .map(({ id, name, group }) => ({ id, name, group }));

/** El último día con datos. */
export const today = new Date(activity.updatedAt).toLocaleDateString("sv-SE", {
  timeZone: "America/Argentina/Buenos_Aires",
});

/** GitHub las cuenta por mes, con otra regla que los commits: no se parten por proyecto. */
export const { contributions } = activity;

/** Los meses con datos, del más viejo al más nuevo. */
export const months = contributions.map(({ month }) => month);

/** Los años con datos, del más viejo al más nuevo. */
export const years = unique(months.map((month) => month.slice(0, 4))).map((year) => ({
  name: year,
  from: months.find((month) => month.startsWith(year))!,
  to: months.findLast((month) => month.startsWith(year))!,
}));

/** Los períodos ya armados. Se cuentan desde el último mes con datos. */
export const periods = [
  { name: "los últimos 3 meses", from: months.at(-3)!, to: months.at(-1)! },
  { name: "los últimos 12 meses", from: months.at(-12)!, to: months.at(-1)! },
  ...years.toReversed(),
];
