// Las cuentas del flujo de cambios: proyecto, tipo y estado. Las usan la página y el navegador.
import { isInScope, type Row, type Scope } from "../data/dashboard/filter";

/** Dónde va cada columna, en % del ancho. */
export const STAGE_X = [0, 50, 100];
/** El primer tramo une proyecto con tipo; el segundo, tipo con estado. */
export const stages = [0, 1];
/** El alto mínimo de un bloque, en %: lo que necesita su texto. */
export const LEAST = 8;

/** `ids` son los de cada columna, en el orden en que se dibujan. */
export function countChanges(rows: Row[], scope: Scope, ids: string[][]) {
  const totals = ids.map((column) => column.map(() => 0));
  const links = stages.map((stage) => ids[stage].map(() => ids[stage + 1].map(() => 0)));
  for (const row of rows) {
    if (row.kind !== "change" || !isInScope(row, scope)) continue;
    const spots = [row.project, row.types[0], row.state].map((id, i) => ids[i].indexOf(id));
    spots.forEach((spot, i) => totals[i][spot]++);
    for (const stage of stages) links[stage][spots[stage]][spots[stage + 1]]++;
  }
  return { totals, links };
}
