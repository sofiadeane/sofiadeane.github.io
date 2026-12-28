// El camino del pez en "Sobre mí": aprovecha los espacios vacíos de la página.
//
// Cada sección tiene el título a la izquierda y el texto a la derecha, así que debajo del
// título queda una columna libre. El pez baja por ahí en forma de S, cruza a la derecha por
// el agua entre una sección y otra, pega la vuelta y vuelve por el costado del título
// siguiente. Termina en su nido, mirando al título.
import { HEIGHT, WIDTH } from "./fish";
import { clamp, type Path } from "./path";

/** Un lugar por el que pasa. `at` es la altura de lectura a la que llega. */
export interface Spot {
  x: number;
  y: number;
  at?: number; // sin esto, se reparte según la distancia entre los que sí lo tienen
}

export function planRoute(titles: HTMLElement[], nest: HTMLElement): Path {
  const length = nest.offsetWidth;
  const height = (length * HEIGHT) / WIDTH;
  const spots: Spot[] = [];
  const stop = (x: number, y: number) => spots.push({ x, y, at: y });
  const pass = (x: number, y: number) => spots.push({ x, y });

  const sections = titles.map((title) => ({
    title: findText(title),
    text: findText(title.nextElementSibling!),
    bottom: title.parentElement!.getBoundingClientRect().bottom + scrollY,
  }));

  sections.forEach(({ title, text, bottom }, i) => {
    const isFirst = i === 0;
    const left = title.left + length / 2;
    const right = Math.max(text.left - length * 0.55, left);

    // Llega por el agua: pega la vuelta o hace un rulo, una vez cada cosa.
    if (!isFirst) {
      const free = { top: sections[i - 1].text.bottom, bottom: text.top };
      const middle = (free.top + free.bottom) / 2;
      const rise = Math.max((free.bottom - free.top - height) / 2, 0) * 0.85;
      const far = text.left + (text.right - text.left) * 0.55;
      if (i % 2) {
        pass(text.left, middle - rise);
        pass(far, middle);
        pass(text.left, middle + rise);
      } else {
        pass(text.left, middle + rise * 0.6);
        pass(far, middle);
        pass(far - length * 0.5, middle - rise);
      }
      stop(Math.max((title.right + text.left) / 2, right), (title.top + title.bottom) / 2);
    }

    // Baja por la columna libre, de un lado al otro. Siempre termina a la izquierda.
    const top = title.bottom + height * 0.9;
    const end = Math.max(bottom - height / 2, top + height); // si la columna es corta, usa el agua
    const pairs = Math.max(Math.round((end - top) / length / 2), 1);
    const count = pairs * 2 + (isFirst ? 0 : 1);
    for (let j = 0; j < count; j++) {
      const isLeft = (count - 1 - j) % 2 === 0;
      stop(isLeft ? left : right, top + ((end - top) * j) / (count - 1));
    }
  });

  // Cruza hasta el nido, se da vuelta y frena mirando al título.
  const { left, top, width } = nest.getBoundingClientRect();
  const home = { x: left + width / 2, y: top + scrollY + nest.offsetHeight / 2 };
  const last = sections.at(-1)!.text;
  pass(last.left, (last.bottom + findText(nest.nextElementSibling!).top) / 2);
  pass(home.x + length * 0.3, home.y - height * 0.8);
  stop(home.x, home.y);

  return joinSpots(spots);
}

/** El rectángulo que ocupa un texto en la página, sin el lugar que sobra en su columna. */
export function findText(element: Element) {
  const range = document.createRange();
  range.selectNodeContents(element);
  const { left, right, top, bottom } = range.getBoundingClientRect();
  return { left, right, top: top + scrollY, bottom: bottom + scrollY };
}

/** Une los lugares con una curva suave que pasa por todos. */
export function joinSpots(spots: Spot[]): Path {
  const stops = spreadHeights(spots);
  const last = stops.length - 1;

  // En cada lugar, el pez va en la dirección que une al anterior con el siguiente.
  const speeds = stops.map((_, i) => {
    const [before, after] = [stops[Math.max(i - 1, 0)], stops[Math.min(i + 1, last)]];
    const reach = after.at - before.at;
    return { x: (after.x - before.x) / reach, y: (after.y - before.y) / reach };
  });

  const start = stops[0].at;
  const end = stops[last].at;

  function findPoint(depth: number) {
    const i = clamp(stops.findIndex(({ at }) => at >= depth) - 1, 0, last - 1);
    const [a, b] = [stops[i], stops[i + 1]];
    const reach = b.at - a.at;
    const amount = clamp((depth - a.at) / reach, 0, 1);
    // Curva de Hermite: sale de un punto y llega al otro con la velocidad de cada uno.
    const mix = (axis: "x" | "y") => {
      const rest = 1 - amount;
      const from = a[axis] * (1 + 2 * amount) + speeds[i][axis] * reach * amount;
      const to = b[axis] * (3 - 2 * amount) - speeds[i + 1][axis] * reach * rest;
      return from * rest * rest + to * amount * amount;
    };
    return { x: mix("x"), y: mix("y"), fall: i === last - 1 ? 1 - amount ** 3 : 1 };
  }

  return {
    start,
    end,
    find(depth) {
      const place = findPoint(depth);
      const from = findPoint(Math.max(depth - 1, start));
      const to = findPoint(Math.min(depth + 1, end));
      return { ...place, dx: to.x - from.x || -1e-6, dy: to.y - from.y };
    },
  };
}

/** A los lugares de paso les da una altura de lectura, según lo que hay que nadar. */
function spreadHeights(spots: Spot[]): Required<Spot>[] {
  const swum: number[] = [0];
  spots.slice(1).forEach(({ x, y }, i) => {
    swum.push(swum[i] + Math.hypot(x - spots[i].x, y - spots[i].y));
  });
  return spots.map(({ x, y, at }, i) => {
    if (at !== undefined) return { x, y, at };
    const before = spots.findLastIndex((spot, j) => j < i && spot.at !== undefined);
    const after = spots.findIndex((spot, j) => j > i && spot.at !== undefined);
    const share = (swum[i] - swum[before]) / (swum[after] - swum[before]);
    return { x, y, at: spots[before].at! + (spots[after].at! - spots[before].at!) * share };
  });
}
