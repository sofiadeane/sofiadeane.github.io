// Dónde va el texto de cada conexión. El nombre se escribe sobre la línea, en un tramo
// horizontal donde entre; las cantidades ("1", "*"), al lado de la punta. Se prueba cada
// lugar posible y queda el que no tapa nada.
import { STEP, type Area, type Point } from "./router.ts";
import { widthOf } from "./text.ts";

export interface LabelText {
  text: string;
  at: "from" | "to" | "middle";
}
export interface Label extends Point {
  text: string;
  isOver?: boolean; // va sobre su línea y la interrumpe
  link: number;
}

export const LABEL = 12;
const TALL = 9; // lo que ocupa una letra hacia arriba
const COVERED = 200; // lo que cuesta tapar algo
const HEAD = 17; // lo que ocupa una punta

type Part = [Point, Point];
const partsOf = (path: Point[]) => path.slice(1).map((point, i): Part => [path[i], point]);
const lengthOf = ([a, b]: Part) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

const touches = (a: Area, b: Area) =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
const areaOf = ([a, b]: Part, air = 1): Area => ({
  x: Math.min(a.x, b.x) - air,
  y: Math.min(a.y, b.y) - air,
  width: Math.abs(a.x - b.x) + 2 * air,
  height: Math.abs(a.y - b.y) + 2 * air,
});

interface Option {
  x: number; // el medio del texto
  y: number; // la base de las letras
  isOver?: boolean;
  cost: number;
}

/** Los lugares para el nombre: a lo largo de cada tramo, mejor cerca del medio. */
function* alongside(path: Point[], width: number): Generator<Option> {
  const parts = partsOf(path);
  const total = parts.reduce((sum, part) => sum + lengthOf(part), 0);
  let walked = 0;
  for (const part of parts) {
    const [a, b] = part;
    const length = lengthOf(part);
    const isRow = a.y === b.y;
    const needed = isRow ? width + 2 * HEAD : TALL + 2 * HEAD;
    for (let at = needed / 2; at <= length - needed / 2; at += STEP / 2) {
      const [x, y] = [a.x + ((b.x - a.x) * at) / length, a.y + ((b.y - a.y) * at) / length];
      const far = Math.abs(walked + at - total / 2) / STEP;
      yield { x, y: y + 4, isOver: true, cost: far * 0.5 + (isRow ? 0 : 6) };
    }
    if (!isRow && length >= TALL) {
      // Al costado de un tramo vertical también se entiende de cuál es.
      for (let at = TALL; at <= length - TALL; at += STEP / 2) {
        const y = a.y + ((b.y - a.y) * at) / length + 4;
        const far = Math.abs(walked + at - total / 2) / STEP;
        for (const side of [-1, 1]) {
          yield { x: a.x + side * (width / 2 + 6), y, cost: far * 0.5 + 9 };
        }
      }
    }
    if (isRow) {
      const y = a.y - 5;
      yield { x: (a.x + b.x) / 2, y, cost: 14 };
      yield { x: (a.x + b.x) / 2, y: a.y + 5 + TALL, cost: 15 };
    }
    walked += length;
  }
}

/** Los lugares para una cantidad: pasando la punta, de un lado o del otro. */
function* besideEnd(path: Point[], width: number): Generator<Option> {
  const [end, next] = path;
  const [dx, dy] = [Math.sign(next.x - end.x), Math.sign(next.y - end.y)];
  for (let away = HEAD; away <= HEAD + 2 * STEP; away += 4) {
    const cost = (away - HEAD) / 4;
    if (dx !== 0) {
      const x = end.x + dx * (away + width / 2);
      yield { x, y: end.y - 4, cost };
      yield { x, y: end.y + 4 + TALL, cost: cost + 0.5 };
    } else {
      const y = end.y + dy * (away + TALL / 2) + TALL / 2;
      yield { x: end.x + 5 + width / 2, y, cost };
      yield { x: end.x - 5 - width / 2, y, cost: cost + 0.5 };
    }
  }
}

export function placeLabels(
  links: { labels?: LabelText[] }[],
  paths: Point[][],
  boxes: Area[],
): { labels: Label[]; cost: number; covered: number } {
  const lines = paths.map((path) => partsOf(path).map((part) => areaOf(part)));
  const labels: Label[] = [];
  const placed: Area[] = [];
  let [cost, covered] = [0, 0];
  links.forEach(({ labels: texts = [] }, link) => {
    // Primero las cantidades: tienen menos lugares para elegir.
    for (const { text, at } of texts.toSorted((a, b) => a.at.length - b.at.length)) {
      const width = widthOf(text, LABEL);
      const path = at === "to" ? paths[link].toReversed() : paths[link];
      const options = at === "middle" ? alongside(path, width) : besideEnd(path, width);
      let best: (Option & { hits: number; area: Area }) | undefined;
      for (const option of options) {
        const air = option.isOver ? 4 : 1;
        const area = {
          x: option.x - width / 2 - air,
          y: option.y - TALL - 1,
          width: width + 2 * air,
          height: TALL + 3,
        };
        const crossed = lines.flatMap((parts, i) =>
          i === link && option.isOver ? [] : parts.filter((part) => touches(area, part)),
        );
        const hits =
          crossed.length +
          boxes.filter((box) => touches(area, box)).length +
          placed.filter((other) => touches(area, other)).length;
        const total = option.cost + hits * COVERED;
        if (!best || total < best.cost) best = { ...option, cost: total, hits, area };
      }
      if (!best) continue;
      cost += best.cost;
      covered += best.hits;
      placed.push(best.area);
      labels.push({ text, link, x: best.x, y: best.y, isOver: best.isOver });
    }
  });
  return { labels, cost, covered };
}
