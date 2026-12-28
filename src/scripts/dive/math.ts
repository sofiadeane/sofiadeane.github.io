// Cuentas que usan varios movimientos.

export const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));

export const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

/** Pasa de 0 a 1 entre `start` y `end`, arrancando y frenando suave. */
export function smooth(start: number, end: number, value: number): number {
  const amount = clamp((value - start) / (end - start));
  return amount * amount * (3 - 2 * amount);
}
