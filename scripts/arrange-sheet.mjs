// Dónde va cada clase de un paquete y cada etiqueta del borde.
//
// Las clases van en columnas, todas centradas: en cada columna las cajas tienen el mismo
// ancho y entre ellas queda siempre la misma distancia. Primero se prueban miles de órdenes
// con una cuenta rápida (distancias, dobleces, cruces y espacio vacío). A los mejores se les
// tienden los cables de verdad, y queda el más prolijo.
import { createCard, createTag, narrowest, narrowestTag } from "../src/charts/card.ts";
import { placeLabels } from "../src/charts/labels.ts";
import { route, STEP } from "../src/charts/router.ts";

const INSIDE = 4 * STEP; // del borde del paquete a las clases
const OUTSIDE = 4 * STEP; // del borde a las etiquetas
const TAG_GAP = 2 * STEP;
const SCREEN = 1.75; // la forma de una pantalla: ancho sobre alto
const SIDES = ["left", "right", "top", "bottom"];

/** Números al azar que siempre salen iguales: el diagrama no cambia de una corrida a otra. */
export function createRandom(seed) {
  let value = seed;
  return () => (value = (value * 16807) % 2147483647) / 2147483647;
}

const snap = (value) => Math.round(value / STEP) * STEP;
const middleOf = ({ x, y, width, height }) => [x + width / 2, y + height / 2];

/** Ubica en fila cosas de cierto largo, cada una lo más cerca posible de donde quisiera. */
function lineUp(items, from, to) {
  const sorted = items.toSorted((a, b) => a.wish - b.wish);
  // Las que se pisan forman un bloque, que se centra entre lo que quiere cada una.
  const blocks = [];
  for (const item of sorted) {
    let block = { items: [item], size: item.size, wish: item.wish - item.size / 2 };
    while (blocks.length > 0) {
      const last = blocks.at(-1);
      if (last.wish + last.size + TAG_GAP <= block.wish) break;
      blocks.pop();
      const count = last.items.length + block.items.length;
      const wish =
        (last.wish * last.items.length + (block.wish - last.size - TAG_GAP) * block.items.length) /
        count;
      block = {
        items: [...last.items, ...block.items],
        size: last.size + TAG_GAP + block.size,
        wish,
      };
    }
    blocks.push(block);
  }
  const places = [];
  let edge = from;
  for (const block of blocks) {
    let at = Math.max(snap(block.wish), edge);
    for (const item of block.items) {
      places.push({ ...item, at });
      at += item.size + TAG_GAP;
    }
    edge = at;
  }
  // Si se pasó del final, se corren para atrás.
  let limit = to;
  for (const place of places.toReversed()) {
    place.at = Math.min(place.at, limit - place.size);
    limit = place.at - TAG_GAP;
  }
  return places;
}

export function arrangeSheet({ classes, links, tags }, seed = 7, effort = 1) {
  const random = createRandom(seed);
  const pick = (list) => list[Math.floor(random() * list.length)];
  const cards = new Map(classes.map((each) => [each.id, each]));
  const least = new Map(classes.map((each) => [each.id, narrowest(each)]));
  const memory = new Map();
  const cardOf = (id, width) => {
    const key = `${id} ${width}`;
    if (!memory.has(key)) memory.set(key, createCard(cards.get(id), width));
    return memory.get(key);
  };
  const wiresOf = new Map(
    tags.map(({ id }) => [id, links.filter(({ from, to }) => from === id || to === id)]),
  );
  const tagWidth = Math.max(0, ...tags.map(narrowestTag));
  const sizeOf = new Map(
    tags.map((tag) => {
      const { height } = createTag(tag, tagWidth);
      // A los costados, además, tiene que haber lugar para todos los cables que llegan.
      const tall = Math.max(height, (wiresOf.get(tag.id).length + 1) * STEP);
      return [tag.id, { height, tall }];
    }),
  );

  /** El lugar de todo, a partir del orden de las columnas y del lado de cada etiqueta. */
  function place({ columns, sides, gapX, gapY }) {
    const widths = columns.map((column) => Math.max(...column.map((id) => least.get(id))));
    const heights = columns.map((column, i) =>
      column.reduce((sum, id) => sum + cardOf(id, widths[i]).height + gapY, -gapY),
    );
    const on = (side) => tags.filter(({ id }) => sides[id] === side);
    const stack = (side) =>
      on(side).reduce((sum, { id }) => sum + sizeOf.get(id).tall + TAG_GAP, TAG_GAP);
    const row = (side) => on(side).length * (tagWidth + TAG_GAP) + TAG_GAP;
    const needed = widths.reduce((sum, width) => sum + width + gapX, -gapX) + 2 * INSIDE;
    const width = Math.max(needed, row("top"), row("bottom"));
    const height = Math.max(...heights.map((h) => h + 2 * INSIDE), stack("left"), stack("right"));
    let x = snap((width - needed) / 2) + INSIDE;
    const boxes = [];
    columns.forEach((column, i) => {
      let y = snap((height - heights[i]) / 2);
      for (const id of column) {
        const box = { id, x, y, width: widths[i], height: cardOf(id, widths[i]).height };
        boxes.push(box);
        y += box.height + gapY;
      }
      x += widths[i] + gapX;
    });
    const byId = new Map(boxes.map((box) => [box.id, box]));
    const placed = SIDES.flatMap((side) => {
      const isRow = side === "top" || side === "bottom";
      const items = on(side).map(({ id }) => {
        const ends = wiresOf
          .get(id)
          .map(({ from, to }) => middleOf(byId.get(from === id ? to : from)));
        const wish = ends.reduce((sum, end) => sum + end[isRow ? 0 : 1], 0) / ends.length;
        return { id, wish, size: isRow ? tagWidth : sizeOf.get(id).tall };
      });
      return lineUp(items, TAG_GAP, (isRow ? width : height) - TAG_GAP).map(({ id, at, size }) => {
        const tall = isRow ? sizeOf.get(id).height : size;
        const [x, y] = {
          left: [-OUTSIDE - tagWidth, at],
          right: [width + OUTSIDE, at],
          top: [at, -OUTSIDE - tall],
          bottom: [at, height + OUTSIDE],
        }[side];
        return { id, x, y, width: tagWidth, height: tall, side };
      });
    });
    return { width, height, boxes, tags: placed, widths, heights };
  }

  /** Lo que se ve en pantalla: con las etiquetas, y según qué lado la llena primero. */
  function sizeOnScreen({ width, height, tags }) {
    const has = (side) => tags.some((tag) => tag.side === side);
    const w = width + (OUTSIDE + tagWidth) * (has("left") + has("right"));
    const h = height + (OUTSIDE + 56) * (has("top") + has("bottom"));
    return Math.max(w / SCREEN, h) / STEP + (0.15 * Math.min(w / SCREEN, h)) / STEP;
  }

  /** Una cuenta rápida de lo prolijo que va a quedar, sin tender los cables. */
  function guess(sheet) {
    const all = [...sheet.boxes, ...sheet.tags];
    const at = new Map(all.map((box) => [box.id, box]));
    let cost = sizeOnScreen(sheet) * 4;
    const tallest = Math.max(...sheet.heights);
    for (const height of sheet.heights) cost += ((tallest - height) / STEP) * 0.5;
    const lines = [];
    for (const { from, to, isParent } of links) {
      const [a, b] = [at.get(from), at.get(to)];
      const [ax, ay] = middleOf(a);
      const [bx, by] = middleOf(b);
      const [x0, x1] = [Math.max(a.x, b.x), Math.min(a.x + a.width, b.x + b.width)];
      const [y0, y1] = [Math.max(a.y, b.y), Math.min(a.y + a.height, b.y + b.height)];
      // Si comparten altura (o columna), la conexión puede ir derecha.
      const isLevel = y1 - y0 >= 2 * STEP;
      const isStacked = x1 - x0 >= 2 * STEP;
      const line = isLevel
        ? [ax, (y0 + y1) / 2, bx, (y0 + y1) / 2]
        : isStacked
          ? [(x0 + x1) / 2, ay, (x0 + x1) / 2, by]
          : [ax, ay, bx, by];
      const gap = Math.max(0, x0 - x1) + Math.max(0, y0 - y1);
      cost += gap / STEP + (isLevel || isStacked ? 0 : 14);
      if (isParent && a.y < b.y) cost += 2; // de quien se hereda, mejor arriba
      const blocks = (way) =>
        all.filter(
          (box) =>
            box !== a &&
            box !== b &&
            Math.min(way[0], way[2]) < box.x + box.width &&
            Math.max(way[0], way[2]) > box.x &&
            Math.min(way[1], way[3]) < box.y + box.height &&
            Math.max(way[1], way[3]) > box.y,
        ).length;
      cost +=
        isLevel || isStacked
          ? blocks(line) * 30
          : 22 *
            Math.min(
              blocks([ax, ay, bx, ay]) + blocks([bx, ay, bx, by]),
              blocks([ax, ay, ax, by]) + blocks([ax, by, bx, by]),
            );
      lines.push({ line, from, to });
    }
    const turn = (ax, ay, bx, by, cx, cy) =>
      Math.sign((bx - ax) * (cy - ay) - (by - ay) * (cx - ax));
    for (let i = 0; i < lines.length; i++) {
      const [ax, ay, bx, by] = lines[i].line;
      for (let j = i + 1; j < lines.length; j++) {
        const { line, from, to } = lines[j];
        if ([from, to].some((id) => id === lines[i].from || id === lines[i].to)) continue;
        const [cx, cy, dx, dy] = line;
        const isCrossed =
          turn(ax, ay, bx, by, cx, cy) * turn(ax, ay, bx, by, dx, dy) < 0 &&
          turn(cx, cy, dx, dy, ax, ay) * turn(cx, cy, dx, dy, bx, by) < 0;
        if (isCrossed) cost += 22;
      }
    }
    return cost;
  }

  /** Un orden parecido, con un cambio al azar. */
  function shake({ columns, sides, ...rest }, most) {
    const next = columns.map((column) => [...column]);
    const nextSides = { ...sides };
    const what = random();
    if (tags.length > 0 && (what < 0.25 || classes.length === 1)) {
      nextSides[pick(tags).id] = pick(SIDES);
    } else if (what < 0.32) {
      const [a, b] = [0, 0].map(() => Math.floor(random() * next.length));
      [next[a], next[b]] = [next[b], next[a]];
    } else {
      const from = pick(next);
      const i = Math.floor(random() * from.length);
      if (what < 0.62) {
        const to = pick(next);
        const j = Math.floor(random() * to.length);
        [from[i], to[j]] = [to[j], from[i]];
      } else {
        const [moved] = from.splice(i, 1);
        const at = Math.floor(random() * (next.length + 1));
        if (at === next.length && next.length < most) {
          next.splice(Math.floor(random() * (next.length + 1)), 0, [moved]);
        } else {
          const to = next[at % next.length];
          to.splice(Math.floor(random() * (to.length + 1)), 0, moved);
        }
      }
    }
    return { ...rest, columns: next.filter((column) => column.length > 0), sides: nextSides };
  }

  /** Lo que de verdad cuesta: con los cables tendidos y los textos en su lugar. */
  function build(order, rounds) {
    const sheet = place(order);
    const frame = { x: 0, y: 0, width: sheet.width, height: sheet.height };
    const routing = route(
      [...sheet.boxes, ...sheet.tags],
      links,
      tags.length ? { frame } : {},
      rounds,
    );
    const labels = placeLabels(links, routing.paths, [...sheet.boxes, ...sheet.tags]);
    const uneven = sheet.heights.reduce(
      (sum, height) => sum + (Math.max(...sheet.heights) - height) / STEP,
      0,
    );
    const cost =
      routing.cost + labels.cost + sizeOnScreen(sheet) * 4 + uneven * 0.4 + routing.clashes * 1e4;
    return { order, sheet, routing, labels, cost };
  }

  const most = Math.min(7, classes.length);
  const tries = Math.round(8 * effort);
  const steps =
    classes.length === 1 && tags.length === 0 ? 1 : 1200 * (classes.length + tags.length);
  const found = [];
  for (let i = 0; i < tries; i++) {
    const count = 1 + (i % most);
    const columns = Array.from({ length: count }, () => []);
    classes.forEach(({ id }, j) => columns[j % count].push(id));
    const sides = Object.fromEntries(tags.map(({ id }, j) => [id, SIDES[j % 2]]));
    let now = { columns, sides, gapX: 7 * STEP, gapY: 5 * STEP };
    let cost = guess(place(now));
    let [top, topCost] = [now, cost];
    for (let step = 0; step < steps; step++) {
      const next = shake(now, most);
      const nextCost = guess(place(next));
      const heat = 40 * (1 - step / steps) ** 2 + 0.05;
      if (nextCost < cost || random() < Math.exp((cost - nextCost) / heat)) {
        [now, cost] = [next, nextCost];
        if (cost < topCost) [top, topCost] = [now, cost];
      }
    }
    found.push({ order: top, cost: topCost });
  }

  found.sort((a, b) => a.cost - b.cost);
  let best;
  const seen = new Set();
  const consider = (order, rounds) => {
    const key = `${rounds} ${JSON.stringify(order)}`;
    if (seen.has(key)) return;
    seen.add(key);
    const sheet = build(order, rounds);
    if (!best || sheet.cost < best.cost - 0.01) best = sheet;
  };
  for (const { order } of found.slice(0, 5)) {
    for (const gapX of [5, 8, 11, 14]) {
      for (const gapY of [4, 6]) {
        consider({ ...order, gapX: gapX * STEP, gapY: gapY * STEP }, 3);
      }
    }
  }
  // Retoques: cambios chicos, medidos con los cables tendidos.
  for (let i = 0; i < 90 * effort; i++) {
    const next = shake(best.order, most);
    if (random() < 0.25) next.gapX = Math.max(4, best.order.gapX / STEP + pick([-1, 1])) * STEP;
    if (random() < 0.25) next.gapY = Math.max(4, best.order.gapY / STEP + pick([-1, 1])) * STEP;
    if (guess(place(next)) < guess(best.sheet) + 60) consider(next, 3);
  }
  consider(best.order, 12);
  const { sheet, routing, labels, cost } = best;
  return { sheet, routing, labels, cost, cardOf };
}
