// El camino del pez en las páginas de proyectos y, en el celular, en todas.
//
// Tiene forma de S: va de arriba a abajo de la página y cruza cada tramo de agua en
// diagonal. Entre un tramo y otro se esconde detrás de las capturas del proyecto. Donde no
// hay capturas, y en el celular, sale de la pantalla: nunca se queda detrás de un texto.
// Al final entra por la derecha y frena en su nido, mirando al título.
import { clamp, type Path } from "./path";

const SPREAD = 1.3; // largo de cada curva según el ancho que cruza: más alto, más vertical
const LIMIT = 3; // largo máximo de una curva, según el alto del agua: el resto sería sobre texto

/** Un cruce: a qué altura empieza y termina, y de qué x a qué x lleva al pez. */
interface Crossing {
  top: number;
  bottom: number;
  from: number;
  to: number;
}

export function planCrossings(waters: HTMLElement[], nest: HTMLElement, isNarrow: boolean): Path {
  const length = nest.offsetWidth; // el largo del pez
  const crossings: Crossing[] = waters.map((water, i) => {
    const { top, height } = water.getBoundingClientRect();
    const [from, to] = isNarrow ? findEdges(i, length) : findEnds(water, i, length);
    // La curva es más alta que el agua: empieza y termina a la altura de los proyectos.
    // Así es una diagonal larga y no un giro de noventa grados.
    const limit = height * (isNarrow ? 1.6 : LIMIT);
    const reach = Math.min(Math.abs(to - from) * SPREAD, limit);
    const middle = top + scrollY + height / 2;
    return { top: middle - reach / 2, bottom: middle + reach / 2, from, to };
  });

  // De las últimas capturas sale por el costado más cercano.
  const lastStop = isNarrow ? undefined : findStop(waters.at(-1)?.nextElementSibling);
  if (lastStop) {
    const from = findCenter(lastStop);
    const top = crossings.at(-1)!.bottom;
    const bottom = lastStop.getBoundingClientRect().bottom + scrollY;
    const to = findEdge(isOnRight(from), length);
    crossings.push({ top, bottom: Math.max(bottom, top + length), from, to });
  }

  // El último cruce entra desde afuera de la pantalla y termina en el nido, mirando al
  // título. Empieza con la sección del nido: más arriba todavía hay proyectos.
  const { left, top, width, height } = nest.getBoundingClientRect();
  crossings.push({
    top: nest.closest("section")!.getBoundingClientRect().top + scrollY,
    bottom: top + scrollY + height / 2,
    from: innerWidth + length,
    to: left + width / 2,
  });

  // Si dos cruces se pisan, cada uno cede la mitad: el pez nunca salta de lugar.
  crossings.slice(1).forEach((next, i) => {
    const previous = crossings[i];
    if (previous.bottom <= next.top) return;
    previous.bottom = next.top = (previous.bottom + next.top) / 2;
  });

  const [first] = crossings;
  const last = crossings.at(-1)!;
  return {
    start: (first.top + first.bottom) / 2,
    end: last.bottom,
    find(depth) {
      const crossing = crossings.find(({ bottom }) => depth <= bottom) ?? last;
      const { top, bottom, from, to } = crossing;
      const amount = clamp((depth - top) / (bottom - top), 0, 1);
      return {
        x: from + (to - from) * amount * amount * (3 - 2 * amount),
        y: depth,
        // Nunca da cero: aunque esté quieto en un costado, sabe para qué lado mira.
        dx: ((to - from) / (bottom - top)) * Math.max(6 * amount * (1 - amount), 1e-6),
        dy: 1,
        fall: crossing === last ? 1 - amount ** 3 : 1,
      };
    },
  };
}

/** Las capturas del proyecto que está justo antes o después del agua, si tiene. */
const findStop = (project?: Element | null) => project?.querySelector("[data-stop]");

/** De dónde sale y a dónde llega: a las capturas de cada lado o, si no hay, afuera. */
function findEnds(water: HTMLElement, i: number, length: number): [number, number] {
  const stops = [water.previousElementSibling, water.nextElementSibling].map(findStop);
  const [before, after] = stops.map((stop) => stop && findCenter(stop));
  if (before && after) return [before, after];
  if (before) return [before, findEdge(!isOnRight(before), length)];
  if (after) return [findEdge(!isOnRight(after), length), after];
  return findEdges(i, length);
}

/** De un borde al otro: una vez hacia cada lado. */
function findEdges(i: number, length: number): [number, number] {
  const goesRight = i % 2 === 0;
  return [findEdge(!goesRight, length), findEdge(goesRight, length)];
}

/** Dónde queda afuera de la pantalla, de un lado o del otro. */
const findEdge = (onRight: boolean, length: number) => (onRight ? innerWidth + length : -length);
const isOnRight = (x: number) => x > innerWidth / 2;

function findCenter(element: Element): number {
  const { left, width } = element.getBoundingClientRect();
  return left + width / 2;
}
