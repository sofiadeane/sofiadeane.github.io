// El camino del pez en el detalle de un proyecto, como lo dibujó Sofía.
//
// Todo pasa por la derecha, que es donde queda lugar:
//   1. Cruza el agua que hay antes del recorrido y sale por la derecha.
//   2. Al final del recorrido vuelve a entrar, hace un rulo y sale por la izquierda.
//   3. Debajo del diagrama entra otra vez por la derecha, hace un rulo al costado de las
//      palabras, baja, rodea "Todo lo demás" y termina en su nido, mirando al título.
// Los diagramas ocupan todo el ancho: mientras se miran, el pez está afuera de la pantalla.
import { HEIGHT, WIDTH } from "./fish";
import type { Path } from "./path";
import { findText, joinSpots, type Spot } from "./route";

const ROOM = 1.4; // ancho libre que necesita el rulo, en largos del pez
const LEAD = 0.25; // cuánto antes aparece y después se va, en partes de la ventana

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

  /**
   * El lugar libre a la derecha de una parte: desde su último texto hasta el título que
   * sigue. Con `from`, nunca más arriba de ahí.
   */
  function findRoom(part: Part, next: Part, width: number, from = part.top) {
    const taken = part.content.filter(({ right }) => right > limit - width);
    return { top: Math.max(from, ...taken.map(({ bottom }) => bottom)), bottom: next.top };
  }

  /** Un rulo: viene por arriba, baja por la izquierda y da la vuelta entera. */
  function loop(room: { top: number; bottom: number }) {
    const free = room.bottom - room.top;
    const rise = Math.min(Math.max((free - height) / 3, length * 0.15), length * 0.35);
    const reach = length * 0.33;
    const x = limit - length * 0.42;
    const y = room.top + height / 2 + rise * 2;
    const spots: Spot[] = [{ x: x + reach * 0.4, y: y - rise * 1.8 }];
    for (let degrees = 200; degrees >= -140; degrees -= 42.5) {
      const angle = (degrees * Math.PI) / 180;
      spots.push({ x: x + reach * Math.cos(angle), y: y + rise * Math.sin(angle) });
    }
    return { spots, left: x - reach * 1.4, bottom: y + rise };
  }

  // 1. Antes del recorrido.
  const middle = (findBox(detail).top + journey.top) / 2;
  const arrival = joinSpots([
    { x: innerWidth / 2, y: middle, at: middle },
    { x: outside.right, y: journey.top - height, at: journey.top + lead },
  ]);

  // 2. Al final del recorrido.
  const corner = findRoom(journey, diagrams, length * ROOM);
  const turn = loop(corner);
  const exit = Math.max((journey.bottom + diagrams.top) / 2, turn.bottom - height * 0.3);
  const crossing = joinSpots([
    { x: outside.right, y: corner.top + height / 2, at: Math.max(corner.top - lead, arrival.end) },
    ...turn.spots,
    { x: turn.left, y: (turn.bottom + exit) / 2 },
    { x: innerWidth * 0.45, y: exit },
    { x: innerWidth * 0.2, y: exit - height * 0.25 },
    { x: outside.left, y: exit, at: exit + lead },
  ]);

  // 3. Debajo del diagrama, hasta el nido. Si al lado de las palabras no entra el rulo pero
  //    sí el pez, baja por ahí y lo hace después.
  //    Al lado del diagrama no pasa nunca, aunque sea angosto y quede lugar.
  const below = Math.max(...diagrams.images.map(({ bottom }) => bottom));
  const side = findRoom(diagrams, rest, height * 1.3, below);
  const wide = findRoom(diagrams, rest, length * ROOM, below);
  const isTight = wide.top - side.top > length * 1.5;
  const descent = loop(wide);
  const lane = limit - height * 0.6;
  const start = side.top + height / 2;

  // Alrededor de "Todo lo demás". Si está desplegado y no queda lugar, sale de la pantalla.
  const widest = Math.max(...rest.content.map(({ right }) => right));
  const edge = widest + height * 1.1 < limit ? limit - height * 0.2 : outside.right;

  const { left, top, bottom } = findBox(nest);
  const home = { x: left + length / 2, y: (top + bottom) / 2 };
  const descending = joinSpots([
    { x: outside.right, y: start, at: Math.max(start - lead, crossing.end) },
    ...(isTight
      ? [
          { x: lane, y: start + length * 0.6, at: start + length * 0.6 },
          { x: lane, y: wide.top, at: wide.top },
        ]
      : []),
    ...descent.spots,
    { x: descent.left, y: descent.bottom, at: descent.bottom + height / 2 },
    { x: edge, y: rest.start, at: rest.start },
    { x: edge, y: rest.bottom, at: rest.bottom },
    { x: home.x + length * 0.3, y: home.y - height * 0.8 },
    { x: home.x, y: home.y, at: home.y },
  ]);

  // Entre un tramo y otro está afuera de la pantalla: ahí cambia de costado sin que se vea.
  const paths = [arrival, crossing, descending];
  return {
    start: arrival.start,
    end: descending.end,
    find: (depth) => (paths.find(({ end }) => depth <= end) ?? descending).find(depth),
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
