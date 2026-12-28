// El camino del pez en el detalle de un proyecto, como lo dibujó Sofía. Son curvas abiertas:
// nunca vuelve a pasar por donde ya pasó.
//   1. Cruza el agua que hay antes del recorrido y sale por la derecha.
//   2. Al final del recorrido entra por la derecha, baja en forma de S y sale por la izquierda.
//   3. Debajo del diagrama vuelve a entrar por la derecha, cruza en una sola bajada y sale por
//      la izquierda, antes de "Todo lo demás".
//   4. En el cierre entra por la derecha y termina en su nido, mirando al título.
// Lo que se lee ocupa todo el ancho: mientras tanto, el pez está afuera de la pantalla.
import { HEIGHT, WIDTH } from "./fish";
import type { Path } from "./path";
import { findText, joinSpots } from "./route";

const ROOM = 2; // ancho libre que necesita para entrar, en largos del pez
const LEAD = 0.25; // cuánto antes aparece y después se va, en partes de la ventana

// La S del final del recorrido: a cuántos largos del menú y a qué parte del alto libre.
const CURVE = [
  [0.5, 0.13],
  [1.15, 0.22],
  [1.45, 0.37],
  [1.2, 0.51],
  [0.95, 0.63],
  [1.15, 0.76],
];

// Lo que el pez no tapa. Los títulos que se despliegan no cuentan: los cruza de pasada.
const TEXTS = "h2, h3, h4, p, li, a, button";
const IMAGES = "[data-stop]"; // las capturas y los diagramas

export function planDetail(detail: HTMLElement, nest: HTMLElement): Path {
  const length = nest.offsetWidth;
  const height = (length * HEIGHT) / WIDTH;
  const lead = innerHeight * LEAD;
  const limit = findBox(nest).right; // más a la derecha está el menú
  const outside = { left: -length, right: innerWidth + length };

  const [journey, diagrams, rest] = [...detail.querySelectorAll("article")].map(measure);

  /** El lugar libre a la derecha de una parte: desde su último texto hasta el título que sigue. */
  function findRoom(part: Part, next: Part) {
    const taken = part.content.filter(({ right }) => right > limit - length * ROOM);
    const top = Math.max(part.top, ...taken.map(({ bottom }) => bottom));
    return { top, bottom: next.top, free: next.top - top };
  }

  // 1. Antes del recorrido.
  const middle = (findBox(detail).top + journey.top) / 2;
  const arrival = joinSpots([
    { x: innerWidth / 2, y: middle, at: middle },
    { x: outside.right, y: journey.top - height, at: journey.top + lead },
  ]);

  // 2. Al final del recorrido. Sale por debajo de todo, también de la pantalla de la izquierda.
  const corner = findRoom(journey, diagrams);
  const exit = Math.max((journey.bottom + diagrams.top) / 2, corner.bottom - height * 1.2);
  const crossing = joinSpots([
    { x: outside.right, y: corner.top, at: Math.max(corner.top - lead, arrival.end) },
    ...CURVE.map(([x, y]) => ({ x: limit - length * x, y: corner.top + corner.free * y })),
    { x: limit - length * 2.4, y: exit },
    { x: innerWidth * 0.3, y: exit },
    { x: outside.left, y: exit, at: exit + lead },
  ]);

  // 3. Debajo del diagrama. Al costado no pasa nunca, aunque sea angosto y quede lugar.
  const below = Math.max(...diagrams.images.map(({ bottom }) => bottom));
  const side = findRoom(diagrams, rest);
  const top = Math.max(below, side.top);
  const free = rest.top - top;
  const leaving = joinSpots([
    { x: outside.right, y: top, at: Math.max(top - lead, crossing.end) },
    { x: limit - length * 0.55, y: top + free * 0.3 },
    { x: innerWidth * 0.58, y: top + free * 0.6 },
    { x: innerWidth * 0.3, y: top + free * 0.66 },
    { x: outside.left, y: rest.top, at: rest.top + lead },
  ]);

  // 4. En el cierre, hasta el nido.
  const nestBox = findBox(nest);
  const home = { x: nestBox.left + length / 2, y: (nestBox.top + nestBox.bottom) / 2 };
  const closing = joinSpots([
    { x: outside.right, y: home.y - height, at: Math.max(home.y - lead * 1.5, leaving.end) },
    { x: home.x + length * 0.6, y: home.y - height * 0.5 },
    { x: home.x, y: home.y, at: home.y },
  ]);

  // Entre un tramo y otro está afuera de la pantalla: ahí cambia de costado sin que se vea.
  const paths = [arrival, crossing, leaving, closing];
  return {
    start: arrival.start,
    end: closing.end,
    find: (depth) => (paths.find(({ end }) => depth <= end) ?? closing).find(depth),
  };
}

type Part = ReturnType<typeof measure>;

/** Lo que ocupa una parte de la página: lo que se ve de ella y dónde empieza y termina. */
function measure(article: HTMLElement) {
  const visible = (selector: string) =>
    [...article.querySelectorAll(selector)].filter((element) => element.checkVisibility());
  const title = findText(article.querySelector("h2")!);
  const images = visible(IMAGES).map(findBox);
  const texts = visible(TEXTS).filter((element) => !element.closest(IMAGES));
  return {
    images,
    content: [...texts.map(findText), ...images],
    top: title.top,
    start: title.bottom, // donde empieza lo que hay debajo del título
    bottom: findBox(article).bottom - parseFloat(getComputedStyle(article).paddingBottom),
  };
}

/** El rectángulo de un elemento en la página. */
function findBox(element: Element) {
  const { left, right, top, bottom } = element.getBoundingClientRect();
  return { left, right, top: top + scrollY, bottom: bottom + scrollY };
}
