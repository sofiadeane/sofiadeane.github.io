// Un diagrama de flujo: columnas de bloques unidos por cintas. El alto de cada bloque y
// de cada cinta es su cantidad. Todo se mide de 0 a 100.
import { round } from "./curve.ts";

export interface Block {
  top: number;
  height: number;
  slot: number; // el alto que tiene reservado, para que su texto no pise al de al lado
}

/** Reparte una columna. Un bloque muy chico igual reserva `least` de alto. */
export function stackBlocks(values: number[], least: number): Block[] {
  const isShown = values.map((value) => value > 0);
  const shown = isShown.filter(Boolean).length;
  const sum = values.reduce((a, b) => a + b, 0);
  if (sum === 0) return values.map(() => ({ top: 50, height: 0, slot: 0 }));

  // Los que no llegan al mínimo lo reservan igual, y el resto se reparte lo que queda.
  let small = new Set<number>();
  let scale = 0;
  for (;;) {
    const rest = sum - [...small].reduce((total, i) => total + values[i], 0);
    scale = rest > 0 ? (100 - small.size * least) / rest : least;
    const next = new Set(values.flatMap((value, i) => (value && value * scale < least ? [i] : [])));
    if (next.size <= small.size) break;
    small = next;
  }
  const gap = shown > 1 ? 1.5 : 0;
  let top = 0;
  return values.map((value) => {
    if (!value) return { top, height: 0, slot: 0 };
    const slot = Math.max(value * scale, least);
    const height = Math.max(Math.min(value * scale, slot) - gap, 0.8);
    const block = { top: top + (slot - height) / 2, height, slot };
    top += slot;
    return block;
  });
}

/** De dónde sale y a dónde llega cada cinta, dentro de sus dos bloques: [y0, alto0, y1, alto1]. */
export function linkBlocks(amounts: number[][], from: Block[], to: Block[]) {
  const outOf = amounts.map((row) => row.reduce((a, b) => a + b, 0));
  const into = to.map((_, j) => amounts.reduce((sum, row) => sum + row[j], 0));
  const used = to.map(() => 0);
  return amounts.map((row, i) => {
    let left = 0;
    return row.map((amount, j) => {
      const start = outOf[i] ? from[i].height / outOf[i] : 0;
      const end = into[j] ? to[j].height / into[j] : 0;
      const link = [
        from[i].top + left * start,
        amount * start,
        to[j].top + used[j] * end,
        amount * end,
      ];
      left += amount;
      used[j] += amount;
      return link;
    });
  });
}

/** La cinta, entre dos posiciones horizontales. */
export function ribbon([y0, height0, y1, height1]: number[], x0: number, x1: number) {
  const middle = (x0 + x1) / 2;
  const [a, b, c, d] = [y0, y0 + height0, y1, y1 + height1].map(round);
  return `M${x0},${a}C${middle},${a} ${middle},${c} ${x1},${c}L${x1},${d}C${middle},${d} ${middle},${b} ${x0},${b}Z`;
}
