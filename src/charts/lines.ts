// Las líneas de código por mes. Muestra hasta doce meses; los que quedan fuera del período
// elegido no se esconden: se atenúan, para poder comparar.
import { monthOf, totalBy, type Row, type Scope } from "../data/dashboard/filter";
import type { Words } from "../data/dashboard/words";

export function lineColumns(rows: Row[], months: string[], scope: Scope, words: Words) {
  const { count, format, monthName, shortMonth } = words;
  const { from = "", to = "9999" } = scope;
  const anyMonth = { ...scope, from: undefined, to: undefined };
  const byMonth = (
    figure: "inNewFiles" | "inExistingFiles" | "deleted",
    within: Scope = anyMonth,
  ) => totalBy(rows, figure, within, monthOf);
  const added = byMonth("inNewFiles");
  const changed = byMonth("inExistingFiles");
  const deleted = byMonth("deleted");

  // Antes del primer mes con código propio no hay nada que mostrar.
  const all = byMonth("inNewFiles", {});
  const first = months.find((month) => all[month] > 0)!;
  const end = scope.to ? months.indexOf(scope.to) + 1 : months.length;
  const shown = months.slice(Math.max(end - 12, 0), Math.max(end, 12));

  const up = Math.max(...shown.map((month) => (added[month] ?? 0) + (changed[month] ?? 0)), 1);
  const down = Math.max(...shown.map((month) => deleted[month] ?? 0), up * 0.12);
  return {
    upShare: up / (up + down), // qué parte del alto queda sobre el cero
    isEmpty: shown.every((month) => !added[month] && !changed[month] && !deleted[month]),
    columns: shown.map((month) => {
      const values = [added, changed, deleted].map((part) => part[month] ?? 0);
      return {
        month,
        name: shortMonth(month),
        isShown: month >= first,
        isOut: month < from || month > to,
        heights: {
          new: (values[0] / up) * 100,
          old: (values[1] / up) * 100,
          gone: (values[2] / down) * 100,
        },
        tip: `${words.linesIn(format(values[0] + values[1]), count(values[2], "line"))}|${monthName(month)}`,
      };
    }),
  };
}
