// Un año de días, en semanas que empiezan el lunes.
import { addDays } from "../data/dashboard/dates";
import { totalBy, type Row, type Scope } from "../data/dashboard/filter";
import type { Words } from "../data/dashboard/words";

const WEEKS = 53;

export function calendar(rows: Row[], today: string, scope: Scope, words: Words) {
  const { count, dayName, shortMonth } = words;
  const commits = totalBy(rows, "commits", scope, ({ date }) => date);
  const lastOfPeriod = scope.to ? `${scope.to}-31` : today;
  const last = lastOfPeriod < today ? addDays(`${scope.to}-01`, 34) : today;
  const weekday = (new Date(`${last}T12:00Z`).getUTCDay() + 6) % 7; // 0 es lunes
  const start = addDays(last, 6 - weekday - WEEKS * 7 + 1);
  const dates = Array.from({ length: WEEKS * 7 }, (_, i) => addDays(start, i));
  const highest = Math.max(...dates.map((date) => commits[date] ?? 0), 1);
  const [record, most] = Object.entries(commits).reduce((a, b) => (b[1] > a[1] ? b : a), ["", 0]);

  return {
    busiest: most ? words.busiest(dayName(record), count(most, "commit")) : words.noneFound,
    days: Object.values(commits).filter(Boolean).length,
    cells: dates.map((date) => {
      const value = commits[date] ?? 0;
      const month = date.slice(0, 7);
      const isOut = date > today || month < (scope.from ?? "") || month > (scope.to ?? "9");
      return {
        // El área es la cantidad. Un solo commit igual tiene que verse: de ahí el mínimo.
        level: value && Number(Math.max(Math.sqrt(value / highest), 0.34).toFixed(2)),
        isOut,
        tip: `${value ? count(value, "commit") : words.noCommits}|${dayName(date)}`,
      };
    }),
    // El nombre del mes va en la semana en la que empieza.
    labels: Array.from({ length: WEEKS }, (_, week) => {
      const firstOfMonth = dates.slice(week * 7, week * 7 + 7).find((date) => date.endsWith("-01"));
      return firstOfMonth ? shortMonth(firstOfMonth.slice(0, 7)) : "";
    }),
  };
}
