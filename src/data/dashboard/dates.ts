/** El día que está `days` días después (o antes, si es negativo). Las fechas van como "2026-12-03". */
export function addDays(date: string, days: number) {
  const day = new Date(`${date}T12:00Z`);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}
