// Fechas en palabras. Los datos las guardan como "2026-12-03" y los meses como "2026-12".

/** "diciembre de 2026" */
export const monthName = (month: string) =>
  new Date(`${month}-15T12:00`).toLocaleDateString("es-AR", { month: "long", year: "numeric" });

/** "dic" */
export const shortMonth = (month: string) =>
  new Date(`${month}-15T12:00`).toLocaleDateString("es-AR", { month: "short" }).replace(".", "");

/** "3 de diciembre de 2026" */
export const dayName = (date: string) =>
  new Date(`${date}T12:00`).toLocaleDateString("es-AR", { dateStyle: "long" });

/** El día que está `days` días después (o antes, si es negativo). */
export function addDays(date: string, days: number) {
  const day = new Date(`${date}T12:00Z`);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}

/** "2026", "agosto de 2026" o "agosto a diciembre de 2026", según lo que abarque. */
export function periodName(from: string, to: string) {
  if (from === to) return monthName(from);
  if (from.slice(0, 4) !== to.slice(0, 4)) return `${monthName(from)} a ${monthName(to)}`;
  return `${monthName(from).split(" ")[0]} a ${monthName(to)}`;
}
