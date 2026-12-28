// El mapa de paquetes de un servicio: dónde va cada uno y por dónde pasan las líneas que
// dicen quién usa a quién. Igual que con las clases, primero se prueban muchos órdenes con
// una cuenta rápida y a los mejores se les tienden las líneas de verdad.
import { route, STEP } from "../src/charts/router.ts";
import { createRandom } from "./arrange-sheet.mjs";

const BOX = { width: 14 * STEP, height: 10 * STEP };
const SCREEN = 2; // ancho sobre alto

export function arrangeMap(packages, uses, seed = 3) {
  const random = createRandom(seed);
  const ids = packages.map(({ id }) => id);

  /** El lugar de cada paquete: en filas parejas y centradas. */
  function place({ order, cols, gapX, gapY }) {
    const rows = Math.ceil(order.length / cols);
    const width = cols * (BOX.width + gapX) - gapX;
    return order.map((id, i) => {
      const row = Math.floor(i / cols);
      const count = row === rows - 1 ? order.length - row * cols : cols;
      const left = (width - count * (BOX.width + gapX) + gapX) / 2;
      const x = Math.round(left / STEP) * STEP + (i % cols) * (BOX.width + gapX);
      return { id, x, y: row * (BOX.height + gapY), ...BOX };
    });
  }

  function guess(boxes) {
    const at = new Map(boxes.map((box) => [box.id, box]));
    let cost = 0;
    const lines = uses.map(({ from, to }) => [at.get(from), at.get(to)]);
    for (const [a, b] of lines) {
      const [dx, dy] = [Math.abs(a.x - b.x), Math.abs(a.y - b.y)];
      cost += (dx + dy) / STEP;
      if (dx >= BOX.width - STEP && dy > 0) cost += 14;
      // Una caja en el medio obliga a rodearla.
      for (const { x, y } of boxes) {
        const isBetweenX = x > Math.min(a.x, b.x) && x < Math.max(a.x, b.x);
        const isBetweenY = y > Math.min(a.y, b.y) && y < Math.max(a.y, b.y);
        if ((dy === 0 && y === a.y && isBetweenX) || (dx === 0 && x === a.x && isBetweenY)) {
          cost += 25;
        }
      }
    }
    const turn = (a, b, c) => Math.sign((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));
    lines.forEach(([a, b], i) => {
      for (const [c, d] of lines.slice(i + 1)) {
        const isCrossed = turn(a, b, c) * turn(a, b, d) < 0 && turn(c, d, a) * turn(c, d, b) < 0;
        if (isCrossed) cost += 25;
      }
    });
    return cost;
  }

  const found = [];
  for (let cols = Math.min(ids.length, 2); cols <= Math.min(ids.length, 6); cols++) {
    const rows = Math.ceil(ids.length / cols);
    const shape = (cols * 20) / (rows * 15);
    if (ids.length > 4 && (shape < 1.2 || shape > 4.5)) continue;
    for (let i = 0; i < 6; i++) {
      let now = { cols, gapX: 6 * STEP, gapY: 5 * STEP, order: ids.toSorted(() => random() - 0.5) };
      let cost = guess(place(now));
      let [top, topCost] = [now, cost];
      for (let step = 0; step < 3000; step++) {
        const order = [...now.order];
        const [a, b] = [0, 0].map(() => Math.floor(random() * order.length));
        [order[a], order[b]] = [order[b], order[a]];
        const next = { ...now, order };
        const nextCost = guess(place(next));
        const heat = 30 * (1 - step / 3000) ** 2 + 0.05;
        if (nextCost < cost || random() < Math.exp((cost - nextCost) / heat)) {
          [now, cost] = [next, nextCost];
          if (cost < topCost) [top, topCost] = [now, cost];
        }
      }
      found.push(top);
    }
  }

  let best;
  const consider = (order, rounds) => {
    const boxes = place(order);
    const routing = route(boxes, uses, {}, rounds);
    const points = [...boxes, ...routing.paths.flat()];
    const [left, top] = [
      Math.min(...points.map(({ x }) => x)),
      Math.min(...points.map(({ y }) => y)),
    ];
    const right = Math.max(...boxes.map(({ x }) => x + BOX.width), ...points.map(({ x }) => x));
    const bottom = Math.max(...boxes.map(({ y }) => y + BOX.height), ...points.map(({ y }) => y));
    const [width, height] = [right - left, bottom - top];
    const cost =
      routing.cost + routing.clashes * 1e4 + (Math.max(width / SCREEN, height) / STEP) * 5;
    if (!best || cost < best.cost) best = { order, boxes, routing, cost, left, top, width, height };
  };
  for (const order of found) consider(order, 4);
  for (let i = 0; i < 150; i++) {
    const order = [...best.order.order];
    const [a, b] = [0, 0].map(() => Math.floor(random() * order.length));
    [order[a], order[b]] = [order[b], order[a]];
    consider({ ...best.order, order }, 4);
  }
  for (const gapX of [5, 6, 7, 8]) {
    for (const gapY of [4, 5, 6]) {
      consider({ ...best.order, gapX: gapX * STEP, gapY: gapY * STEP }, 10);
    }
  }

  const { boxes, routing, left, top, width, height } = best;
  console.log(
    `  mapa: ${uses.length} líneas, ${routing.crossings} cruces, ${routing.clashes} encimadas`,
  );
  return {
    width,
    height,
    places: boxes.map(({ id, x, y }) => ({ id, x: x - left, y: y - top, ...BOX })),
    lines: uses.map(({ from, to }, i) => ({
      from,
      to,
      points: routing.paths[i].map(({ x, y }) => [x - left, y - top]),
    })),
  };
}
