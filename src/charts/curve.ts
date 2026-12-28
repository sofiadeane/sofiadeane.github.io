// Una curva suave que pasa por todos los puntos sin inventar picos entre uno y otro.
// El dibujo mide siempre 100 × 100: el CSS lo estira al lugar que haya.

/** La posición horizontal de cada punto. */
export const xOf = (i: number, length: number) => (i / (length - 1)) * 100;
/** La altura de un valor. El borde de arriba queda libre para que la línea no se corte. */
export const yOf = (value: number, highest: number) => 100 - (value / highest) * 90;

export function curve(values: number[], highest: number) {
  const points = values.map((value, i) => [xOf(i, values.length), yOf(value, highest)]);
  const step = 100 / (values.length - 1);
  // La inclinación en cada punto. En un pico o en un valle es plana: así nunca se pasa.
  const slopes = points.map(([, y], i) => {
    const before = y - (points[i - 1]?.[1] ?? y);
    const after = (points[i + 1]?.[1] ?? y) - y;
    return before * after <= 0 ? 0 : (2 * before * after) / (before + after);
  });
  const pieces = points.slice(1).map(([x, y], i) => {
    const [x0, y0] = points[i];
    return `C${round(x0 + step / 3)},${round(y0 + slopes[i] / 3)} ${round(x - step / 3)},${round(y - slopes[i + 1] / 3)} ${round(x)},${round(y)}`;
  });
  return `M0,${round(points[0][1])}${pieces.join("")}`;
}

/** La misma curva, cerrada contra el piso para pintarla. */
export const area = (values: number[], highest: number) =>
  `${curve(values, highest)}L100,100L0,100Z`;

export const round = (value: number) => Number(value.toFixed(2));
