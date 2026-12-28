// La tabla de los meses: lo mismo que la curva, en números.
import { monthOf, totalBy, type Row, type Scope } from "../data/dashboard/filter";
import type { Words } from "../data/dashboard/words";

/** Una fila por mes, del más nuevo al más viejo. Los que no tienen nada no se muestran. */
export function monthTable(rows: Row[], months: string[], scope: Scope, words: Words) {
  const figures = ["commits", "inNewFiles", "inExistingFiles", "deleted"] as const;
  const totals = figures.map((figure) => totalBy(rows, figure, scope, monthOf));
  return months.toReversed().map((month) => {
    const [commits, inNew, inExisting, deleted] = totals.map((total) => total[month] ?? 0);
    return {
      name: words.monthName(month),
      cells: [commits, inNew + inExisting, deleted].map(words.format),
      isShown: commits > 0,
    };
  });
}
