// Acomoda círculos lo más juntos posible, del más grande al más chico: cada uno prueba
// todos los huecos entre dos ya ubicados y se queda con el más cercano al centro.

export interface Bubble {
  x: number; // el centro y el diámetro, en % del ancho del espacio
  y: number; // en % del alto
  size: number;
}

/** `ratio` es el ancho del espacio dividido por el alto. El área de cada círculo es su valor. */
export function pack(values: number[], ratio: number): Bubble[] {
  const highest = Math.max(...values, 1);
  // Los muy chicos se agrandan un poco: si no, no se pueden ver ni tocar.
  const radii = values.map((value) => (value ? Math.sqrt(Math.max(value / highest, 0.012)) : 0));
  const gap = 0.03;
  const placed: { x: number; y: number; r: number }[] = [];
  const result = values.map(() => ({ x: 0, y: 0, r: 0 }));

  const order = radii.map((_, i) => i).sort((a, b) => radii[b] - radii[a]);
  for (const i of order) {
    const r = radii[i];
    if (!r) continue;
    const spots = placed.length === 0 ? [{ x: 0, y: 0 }] : [];
    if (placed.length === 1) spots.push({ x: placed[0].r + r + gap, y: 0 });
    for (const a of placed) {
      for (const b of placed) {
        if (a !== b) spots.push(...touching(a, b, r + gap));
      }
    }
    const free = spots.filter((spot) =>
      placed.every((other) => distance(spot, other) >= other.r + r + gap - 1e-6),
    );
    const toCenter = ({ x, y }: { x: number; y: number }) => Math.hypot(x / ratio, y);
    const best = free.reduce((a, b) => (toCenter(b) < toCenter(a) - 1e-9 ? b : a));
    result[i] = { ...best, r };
    placed.push(result[i]);
  }
  if (placed.length === 0) return result.map(() => ({ x: 50, y: 50, size: 0 }));

  // Agranda o achica el conjunto hasta que entre justo.
  const left = Math.min(...placed.map(({ x, r }) => x - r));
  const right = Math.max(...placed.map(({ x, r }) => x + r));
  const top = Math.min(...placed.map(({ y, r }) => y - r));
  const bottom = Math.max(...placed.map(({ y, r }) => y + r));
  const width = Math.max(right - left, (bottom - top) * ratio, 2 * ratio * 1.1);
  const height = width / ratio;
  return result.map(({ x, y, r }) => ({
    x: r ? 50 + ((x - (left + right) / 2) / width) * 100 : 50,
    y: r ? 50 + ((y - (top + bottom) / 2) / height) * 100 : 50,
    size: ((2 * r) / width) * 100,
  }));
}

const distance = (a: { x: number; y: number }, b: { x: number; y: number }) =>
  Math.hypot(a.x - b.x, a.y - b.y);

/** Dónde va un círculo de radio `r` para tocar a otros dos a la vez. */
function touching(
  a: { x: number; y: number; r: number },
  b: { x: number; y: number; r: number },
  r: number,
) {
  const apart = distance(a, b);
  const toA = a.r + r;
  const toB = b.r + r;
  if (apart > toA + toB) return []; // están demasiado lejos para tocar a los dos
  const along = (toA ** 2 - toB ** 2 + apart ** 2) / (2 * apart);
  const aside = Math.sqrt(Math.max(toA ** 2 - along ** 2, 0));
  const [ux, uy] = [(b.x - a.x) / apart, (b.y - a.y) / apart];
  return [{ x: a.x + ux * along - uy * aside, y: a.y + uy * along + ux * aside }];
}
