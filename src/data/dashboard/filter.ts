// Cómo se suman y se filtran las cifras. Lo usan la página, al armarse, y el navegador,
// al filtrar: así las dos cuentan igual.
import type { ChangeType, State } from "./index.ts";

/** Un hecho: un commit, un pull request, una revisión o un cambio. Todo el tablero suma estas filas. */
export interface Row {
  kind: "commit" | "pull" | "review" | "change";
  project: string;
  date: string; // "2026-12-03"
  state: State;
  tech: string[]; // qué tecnologías usa el código que tocó
  types: ChangeType[]; // qué tipo de cambio fue
  inNewFiles?: number;
  inExistingFiles?: number;
  deleted?: number;
}

/** Lo que se puede contar, y cuánto suma cada fila. */
const amounts = {
  commits: (row: Row) => Number(row.kind === "commit"),
  commitsOpen: (row: Row) => Number(row.kind === "commit" && row.state === "open"),
  pullsMerged: (row: Row) => Number(row.kind === "pull" && row.state === "merged"),
  pullsOpen: (row: Row) => Number(row.kind === "pull" && row.state === "open"),
  reviews: (row: Row) => Number(row.kind === "review"),
  changes: (row: Row) => Number(row.kind === "change"),
  inNewFiles: (row: Row) => row.inNewFiles ?? 0,
  inExistingFiles: (row: Row) => row.inExistingFiles ?? 0,
  deleted: (row: Row) => row.deleted ?? 0,
};
export type Figure = keyof typeof amounts;

/** Qué parte se mira. Lo que falta no filtra. Los meses van como "2026-12". */
export interface Scope {
  project?: string;
  tech?: string;
  type?: string;
  from?: string;
  to?: string;
}

/** Un año entero, haya o no datos de todos sus meses. */
export const yearScope = (year: string): Scope => ({ from: `${year}-01`, to: `${year}-12` });

export const monthOf = (row: Row) => row.date.slice(0, 7);

export const isInScope = (row: Row, { project, tech, type, from, to }: Scope) =>
  (!project || row.project === project) &&
  (!tech || row.tech.includes(tech)) &&
  (!type || (row.types as string[]).includes(type)) &&
  (!from || monthOf(row) >= from) &&
  (!to || monthOf(row) <= to);

/** Una revisión es a código de otra persona: no se sabe con qué tecnología ni de qué tipo fue. */
export const isUnknown = (figure: Figure, { tech, type }: Scope) =>
  figure === "reviews" && Boolean(tech || type);

/** Suma una cifra. Si no se puede saber, da NaN y se muestra una raya. */
export const total = (rows: Row[], figure: Figure, scope: Scope = {}) =>
  isUnknown(figure, scope)
    ? NaN
    : rows.reduce((sum, row) => sum + (isInScope(row, scope) ? amounts[figure](row) : 0), 0);

/** Reparte un total: por mes, por proyecto o por lo que diga `keysOf`. Una fila puede ir a varios. */
export function totalBy(
  rows: Row[],
  figure: Figure,
  scope: Scope,
  keysOf: (row: Row) => string | string[],
) {
  const totals: Record<string, number> = {};
  for (const row of rows) {
    if (!isInScope(row, scope)) continue;
    for (const key of [keysOf(row)].flat()) {
      totals[key] = (totals[key] ?? 0) + amounts[figure](row);
    }
  }
  return totals;
}

export const format = (value: number) =>
  Number.isNaN(value) ? "—" : Math.round(value).toLocaleString("es-AR");
/** "1 commit", "2 commits". */
export const count = (value: number, one: string, many = `${one}s`) =>
  `${format(value)} ${Math.round(value) === 1 ? one : many}`;
