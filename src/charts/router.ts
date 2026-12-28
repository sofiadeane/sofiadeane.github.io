// Lleva las conexiones de un diagrama como cables ordenados: en ángulo recto, cada una por
// su carril, sin pasar por detrás de una caja y con los cruces justos.
//
// Todo va sobre una grilla. Cada conexión busca el camino más barato: cuesta avanzar, más
// doblar y mucho más cruzarse. Después se levanta de a una y se vuelve a tender, porque la
// primera no sabía por dónde iban a ir las demás.

export const STEP = 14; // la separación entre dos carriles

export interface Point {
  x: number;
  y: number;
}
export interface Area extends Point {
  width: number;
  height: number;
}
export interface Stop extends Area {
  id: string;
}
interface Wire {
  from: string;
  to: string;
}
interface Obstacles {
  frame?: Area; // el borde del paquete: se atraviesa derecho
  groups?: Area[]; // bordes que se pueden atravesar, también derecho
  walls?: Area[]; // por acá no se pasa: por ejemplo, el nombre de un grupo
}
interface Routing {
  paths: Point[][];
  cost: number;
  clashes: number; // tramos encimados: tiene que dar cero
  crossings: number;
  tight: number; // los cruces que están pegados a una caja
}

const BEND = 8;
const CROSSING = 45;
const TIGHT = 45; // de más, si el cruce está cerca de una caja
const CLASH = 2000;
const OFF_CENTER = 0.35; // por cada paso que se aleja del medio de un lado
const MARGIN = 4;

// Hacia dónde se avanza: derecha, abajo, izquierda y arriba. Las pares son horizontales.
const RIGHT = 0;
const DOWN = 1;
const LEFT = 2;
const UP = 3;

/** Una cola que siempre entrega lo más barato. */
function createQueue() {
  const keys: number[] = [];
  const values: number[] = [];
  const swap = (a: number, b: number) => {
    [keys[a], keys[b]] = [keys[b], keys[a]];
    [values[a], values[b]] = [values[b], values[a]];
  };
  return {
    get size() {
      return keys.length;
    },
    push(key: number, value: number) {
      let i = keys.push(key) - 1;
      values.push(value);
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (keys[parent] <= keys[i]) break;
        swap(i, parent);
        i = parent;
      }
    },
    pop() {
      const first = values[0];
      const [key, value] = [keys.pop()!, values.pop()!];
      if (keys.length > 0) {
        [keys[0], values[0]] = [key, value];
        for (let i = 0; ;) {
          let least = i;
          for (const child of [2 * i + 1, 2 * i + 2]) {
            if (child < keys.length && keys[child] < keys[least]) least = child;
          }
          if (least === i) break;
          swap(i, least);
          i = least;
        }
      }
      return first;
    },
  };
}

interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

/** La grilla: qué hay en cada punto antes de tender ningún cable. */
function createGrid(stops: Stop[], { frame, groups = [], walls = [] }: Obstacles) {
  const areas = [...stops, ...(frame ? [frame] : []), ...groups];
  const left = Math.min(...areas.map(({ x }) => x)) / STEP - MARGIN;
  const top = Math.min(...areas.map(({ y }) => y)) / STEP - MARGIN;
  const cols = Math.max(...areas.map(({ x, width }) => x + width)) / STEP + MARGIN - left + 1;
  const rows = Math.max(...areas.map(({ y, height }) => y + height)) / STEP + MARGIN - top + 1;
  const count = cols * rows;

  /** Las esquinas de un rectángulo, en pasos de la grilla. */
  const cornersOf = ({ x, y, width, height }: Area): Box => ({
    x0: Math.round(x / STEP - left),
    y0: Math.round(y / STEP - top),
    x1: Math.round((x + width) / STEP - left),
    y1: Math.round((y + height) / STEP - top),
  });
  const boxes = stops.map(cornersOf);

  // De quién es cada punto, en qué sentido se puede pasar y si está cerca de una caja.
  const owner = new Int16Array(count).fill(-1);
  const noRow = new Uint8Array(count); // no se puede pasar en horizontal
  const noCol = new Uint8Array(count); // ni en vertical
  const near = new Uint8Array(count);
  const mark = (cells: Uint8Array, x0: number, y0: number, x1: number, y1: number) => {
    for (let y = Math.max(y0, 0); y <= Math.min(y1, rows - 1); y++) {
      cells.fill(1, y * cols + Math.max(x0, 0), y * cols + Math.min(x1, cols - 1) + 1);
    }
  };
  boxes.forEach(({ x0, y0, x1, y1 }, i) => {
    for (let y = y0; y <= y1; y++) owner.fill(i, y * cols + x0, y * cols + x1 + 1);
    // Pegado a una caja solo se pasa derecho hacia ella: así se llega siempre perpendicular.
    mark(noCol, x0 - 1, y0, x0 - 1, y1);
    mark(noCol, x1 + 1, y0, x1 + 1, y1);
    mark(noRow, x0, y0 - 1, x1, y0 - 1);
    mark(noRow, x0, y1 + 1, x1, y1 + 1);
    mark(near, x0 - 3, y0 - 3, x1 + 3, y1 + 3);
  });
  for (const { x0, y0, x1, y1 } of walls.map(cornersOf)) {
    mark(noRow, x0, y0, x1, y1);
    mark(noCol, x0, y0, x1, y1);
  }
  for (const { x0, y0, x1, y1 } of groups.map(cornersOf)) {
    for (const x of [x0, x1]) mark(noCol, x, y0, x, y1);
    for (const y of [y0, y1]) mark(noRow, x0, y, x1, y);
  }
  if (frame) {
    // Afuera del paquete, los cables van derecho del borde a su etiqueta.
    const { x0, y0, x1, y1 } = cornersOf(frame);
    mark(noCol, 0, 0, x0, rows);
    mark(noCol, x1, 0, cols, rows);
    mark(noRow, 0, 0, cols, y0);
    mark(noRow, 0, y1, cols, rows);
  }

  return {
    cols,
    count,
    boxes,
    owner,
    noRow,
    noCol,
    near,
    columnOf: (cell: number) => cell % cols,
    rowOf: (cell: number) => Math.floor(cell / cols),
    pointOf: (cell: number): Point => ({
      x: ((cell % cols) + left) * STEP,
      y: (Math.floor(cell / cols) + top) * STEP,
    }),
  };
}

const isHorizontal = (way: number) => way % 2 === 0;

export function route(
  stops: Stop[],
  wires: Wire[],
  obstacles: Obstacles = {},
  rounds = 8,
): Routing {
  const grid = createGrid(stops, obstacles);
  const { cols, count, boxes, owner, noRow, noCol, near, columnOf, rowOf } = grid;
  const moves = [1, cols, -1, -cols];
  const indexOf = new Map(stops.map(({ id }, i) => [id, i]));

  // Por dónde ya pasa un cable.
  const inRow = new Uint8Array(count);
  const inCol = new Uint8Array(count);
  const inTurn = new Uint8Array(count);

  const costOfPassing = (cell: number, isRow: boolean) => {
    const same = isRow ? inRow : inCol;
    const other = isRow ? inCol : inRow;
    return (
      (same[cell] || inTurn[cell] ? CLASH : 0) +
      (other[cell] ? CROSSING + (near[cell] ? TIGHT : 0) : 0)
    );
  };
  const costOfTurning = (cell: number) =>
    BEND + (inRow[cell] || inCol[cell] || inTurn[cell] ? CLASH : 0);

  /** Salir o llegar por el medio de un lado es lo más prolijo. */
  const costOfPort = (cell: number, box: Box, isRow: boolean) => {
    const at = isRow ? rowOf(cell) : columnOf(cell);
    const middle = isRow ? (box.y0 + box.y1) / 2 : (box.x0 + box.x1) / 2;
    return Math.abs(at - middle) * OFF_CENTER + costOfPassing(cell, isRow);
  };
  const isCorner = (cell: number, { x0, y0, x1, y1 }: Box) => {
    const [x, y] = [columnOf(cell), rowOf(cell)];
    return (x === x0 || x === x1) && (y === y0 || y === y1);
  };

  /** De dónde puede salir un cable y hacia dónde: por los costados, por abajo o por arriba. */
  function* portsOf({ x0, y0, x1, y1 }: Box): Generator<[cell: number, way: number]> {
    for (let y = y0 + 1; y < y1; y++) {
      yield [y * cols + x1, RIGHT];
      yield [y * cols + x0, LEFT];
    }
    for (let x = x0 + 1; x < x1; x++) {
      yield [y1 * cols + x, DOWN];
      yield [y0 * cols + x, UP];
    }
  }

  /** Hacia dónde se puede seguir. Para doblar hay que poder pasar en los dos sentidos. */
  const waysFrom = (cell: number, way: number) =>
    owner[cell] >= 0 || noRow[cell] || noCol[cell] ? [way] : [way, (way + 1) & 3, (way + 3) & 3];

  const isInGrid = (cell: number, from: number) =>
    cell >= 0 && cell < count && Math.abs(columnOf(cell) - columnOf(from)) <= 1;

  const best = new Float64Array(count * 4);
  const before = new Int32Array(count * 4);

  /** El camino más barato entre dos cajas, punto por punto. */
  function search({ from, to }: Wire): number[] {
    const [start, end] = [indexOf.get(from)!, indexOf.get(to)!];
    const target = boxes[end];
    const queue = createQueue();
    best.fill(Infinity);

    const distance = (cell: number) => {
      const [x, y] = [columnOf(cell), rowOf(cell)];
      return Math.max(target.x0 - x, 0, x - target.x1) + Math.max(target.y0 - y, 0, y - target.y1);
    };
    const reach = (cell: number, way: number, cost: number, from: number) => {
      const state = cell * 4 + way;
      if (cost >= best[state]) return;
      best[state] = cost;
      before[state] = from;
      queue.push(cost + distance(cell), state);
    };
    /** Lo que cuesta dejar un punto: nada si es la caja de la que sale. */
    const costOfLeaving = (cell: number, way: number, next: number) => {
      if (owner[cell] >= 0) return 0;
      return next === way ? costOfPassing(cell, isHorizontal(next)) : costOfTurning(cell);
    };
    /** Lo que cuesta entrar a un punto. Infinito, si no se puede. */
    const costOfEntering = (cell: number, way: number, isLeaving: boolean) => {
      const isArrival = owner[cell] === end && !(isLeaving && start === end);
      if (isArrival && !isCorner(cell, target)) return costOfPort(cell, target, isHorizontal(way));
      const isFree = owner[cell] < 0 && !(isHorizontal(way) ? noRow : noCol)[cell];
      return isFree ? 0 : Infinity;
    };

    for (const [cell, way] of portsOf(boxes[start])) {
      reach(cell, way, costOfPort(cell, boxes[start], isHorizontal(way)), -1);
    }
    const done = new Uint8Array(count * 4);
    while (queue.size > 0) {
      const state = queue.pop();
      if (done[state]) continue;
      done[state] = 1;
      const [cell, way] = [state >> 2, state & 3];
      if (owner[cell] === end && before[state] >= 0) return trace(state);

      for (const next of waysFrom(cell, way)) {
        const step = cell + moves[next];
        if (!isInGrid(step, cell)) continue;
        const cost = best[state] + 1 + costOfLeaving(cell, way, next);
        reach(step, next, cost + costOfEntering(step, next, owner[cell] >= 0), state);
      }
    }
    throw new Error(`No hay camino de ${from} a ${to}`);
  }

  /** Vuelve sobre sus pasos hasta la salida. */
  function trace(state: number) {
    const path = [];
    for (let at = state; at >= 0; at = before[at]) path.push(at >> 2);
    return path.reverse();
  }

  /** Cómo pasa un cable por uno de sus puntos: derecho, en uno de los dos sentidos, o doblando. */
  function useAt(path: number[], i: number) {
    const arrives = Math.abs(path[i] - (path[i - 1] ?? path[i + 1]));
    const leaves = Math.abs(path[i] - (path[i + 1] ?? path[i - 1]));
    if (arrives !== leaves) return inTurn;
    return arrives === 1 ? inRow : inCol;
  }

  /** Pone un cable en la grilla (o lo levanta). */
  const lay = (path: number[], amount: 1 | -1) =>
    path.forEach((cell, i) => {
      useAt(path, i)[cell] += amount;
    });

  /** Lo que cuesta un cable con los demás ya puestos. */
  function priceOf(path: number[], { from, to }: Wire) {
    const ends = new Map([
      [0, from],
      [path.length - 1, to],
    ]);
    let cost = path.length - 1;
    path.forEach((cell, i) => {
      const use = useAt(path, i);
      const end = ends.get(i);
      if (end) cost += costOfPort(cell, boxes[indexOf.get(end)!], use === inRow);
      else cost += use === inTurn ? costOfTurning(cell) : costOfPassing(cell, use === inRow);
    });
    return cost;
  }

  const paths: number[][] = [];
  const guess = ({ from, to }: Wire) => {
    const [a, b] = [boxes[indexOf.get(from)!], boxes[indexOf.get(to)!]];
    return Math.abs(a.x0 + a.x1 - b.x0 - b.x1) + Math.abs(a.y0 + a.y1 - b.y0 - b.y1);
  };
  const order = wires.map((_, i) => i).toSorted((a, b) => guess(wires[a]) - guess(wires[b]));
  for (const i of order) {
    paths[i] = search(wires[i]);
    lay(paths[i], 1);
  }

  /** Levanta algunos cables y los tiende de nuevo, en ese orden. Si no mejora, los deja. */
  function retry(some: number[]) {
    const old = some.map((i) => paths[i]);
    const priceAll = () => {
      // Se cobran de a uno, sacándolos: así un cruce entre ellos se cuenta una sola vez.
      let cost = 0;
      for (const i of some) {
        lay(paths[i], -1);
        cost += priceOf(paths[i], wires[i]);
      }
      return cost;
    };
    const oldPrice = priceAll();
    for (const i of some) {
      paths[i] = search(wires[i]);
      lay(paths[i], 1);
    }
    const price = priceAll();
    const isBetter = price < oldPrice - 0.01;
    some.forEach((i, at) => {
      if (!isBetter) paths[i] = old[at];
      lay(paths[i], 1);
    });
    return isBetter;
  }

  /** Los pares de cables que se cruzan o se enciman. */
  function tangles() {
    const users = new Map<number, number[]>();
    paths.forEach((path, i) => {
      for (const cell of path) users.set(cell, [...(users.get(cell) ?? []), i]);
    });
    const pairs = [...users.values()].filter((list) => list.length > 1);
    return [...new Set(pairs.map((list) => list.slice(0, 2).join()))].map((pair) =>
      pair.split(",").map(Number),
    );
  }

  for (let round = 0, hasChanged = true; round < rounds && hasChanged; round++) {
    hasChanged = false;
    for (const i of order) if (retry([i])) hasChanged = true;
    for (const [a, b] of tangles()) if (retry([a, b]) || retry([b, a])) hasChanged = true;
  }

  const result: Routing = { paths: [], cost: 0, clashes: 0, crossings: 0, tight: 0 };
  for (let cell = 0; cell < count; cell++) {
    const [row, col, turn] = [inRow[cell], inCol[cell], inTurn[cell]];
    const uses = row + col + turn;
    if (uses < 2) continue;
    if (row === 1 && col === 1) {
      result.crossings++;
      if (near[cell]) result.tight++;
    } else result.clashes += uses - 1;
  }
  paths.forEach((path, i) => {
    lay(path, -1); // su propio trazo no cuenta como un estorbo
    result.cost += priceOf(path, wires[i]);
    const isTurn = (at: number) => path[at] - path[at - 1] !== path[at + 1] - path[at];
    result.paths[i] = path
      .filter((_, at) => at === 0 || at === path.length - 1 || isTurn(at))
      .map(grid.pointOf);
  });
  return result;
}
