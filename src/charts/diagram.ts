// Los diagramas escritos a mano: qué cajas hay, en qué columna va cada una y qué las conecta.
// Este archivo calcula el resto: el lugar de cada caja, el camino de cada flecha y la
// descripción en palabras. El resultado es una lámina, que dibuja sheet.ts.
import { createCard, narrowest, type CardText } from "./card.ts";
import { placeLabels } from "./labels.ts";
import { route, STEP, type Area, type Stop } from "./router.ts";
import type { Head, Sheet } from "./sheet.ts";

export interface Box {
  id: string;
  name: string;
  kind?: string; // «módulo», «ya existía»…
  fields?: string[]; // en una clase, los atributos; en los demás, qué es o qué hace
  methods?: string[];
  isExternal?: boolean; // no es parte del proyecto: va punteada
}

/** Un borde que encierra varias cajas, por ejemplo lo que corre en una misma máquina. */
export interface Group {
  name: string;
  boxes: string[];
}

export interface Arrow {
  from: string;
  to: string;
  label: string; // un verbo: "publica", "usa"
  many?: [Amount, Amount]; // cuántos de cada lado: ["1", "*"]
  isPart?: boolean; // composición: la parte no existe sin el todo
}

export interface Diagram {
  isCode?: boolean; // las cajas salen tal cual del código: sus nombres no se traducen
  columns: Box[][]; // de izquierda a derecha y, en cada una, de arriba abajo
  groups?: Group[];
  arrows: Arrow[];
}

type Translate = (text: string) => string;

/** El mismo diagrama en otro idioma. `nameOf` deja como están los nombres sin traducción. */
export function translate(diagram: Diagram, nameOf: Translate): Diagram {
  const { isCode, columns, groups, arrows } = diagram;
  const inside = isCode ? (text: string) => text : nameOf;
  return {
    columns: columns.map((column) =>
      column.map((box) => ({
        ...box,
        name: inside(box.name),
        kind: box.kind && nameOf(box.kind),
        fields: box.fields?.map(inside),
      })),
    ),
    groups: groups?.map((group) => ({ ...group, name: nameOf(group.name) })),
    arrows: arrows.map((arrow) => ({ ...arrow, label: nameOf(arrow.label) })),
  };
}

const GAP_X = 9 * STEP; // entre dos columnas: tiene que entrar el texto de una flecha
const GAP_Y = 5 * STEP;
const PAD = 3 * STEP; // del borde de un grupo a sus cajas
const TITLE = 2 * STEP; // el nombre del grupo

const textOf = ({ name, kind, fields = [], methods = [] }: Box): CardText => ({
  name,
  stereotype: kind && `«${kind}»`,
  sections: [fields, methods].map((lines) => lines.map((text) => ({ text }))),
});

/** El lugar de cada caja: columnas parejas, centradas y a la misma distancia. */
function placeBoxes({ columns, groups = [] }: Diagram) {
  // Donde empieza o termina un grupo hace falta más aire, para que entre su borde.
  const groupsOf = (column: Box[]) =>
    groups.filter(({ boxes }) => column.some(({ id }) => boxes.includes(id)));
  let x = 0;
  const placed = columns.map((column, i) => {
    const next = columns[i + 1] ?? [];
    const [here, there] = [groupsOf(column), groupsOf(next)];
    const edges = [...here, ...there].filter(
      (group) => !here.includes(group) || !there.includes(group),
    );
    const width = Math.max(...column.map((box) => narrowest(textOf(box))));
    let y = 0;
    const boxes = column.map((box) => {
      const card = createCard(textOf(box), width);
      const place = { box, card, x, y };
      y += card.height + GAP_Y;
      return place;
    });
    x += width + GAP_X + edges.length * PAD;
    return { boxes, height: y - GAP_Y };
  });
  const tallest = Math.max(...placed.map(({ height }) => height));
  return placed.flatMap(({ boxes, height }) => {
    const down = Math.round((tallest - height) / 2 / STEP) * STEP;
    return boxes.map((each) => ({ ...each, y: each.y + down }));
  });
}

/** El borde de un grupo, alrededor de sus cajas. */
function frameOf({ name, boxes }: Group, stops: Stop[]) {
  const inside = stops.filter(({ id }) => boxes.includes(id));
  const x = Math.min(...inside.map((box) => box.x)) - PAD;
  const y = Math.min(...inside.map((box) => box.y)) - PAD - TITLE;
  return {
    name,
    x,
    y,
    width: Math.max(...inside.map((box) => box.x + box.width)) + PAD - x,
    height: Math.max(...inside.map((box) => box.y + box.height)) + PAD - y,
  };
}

/** Las líneas de un borde, para que ningún texto les quede encima. */
const edgesOf = ({ x, y, width, height }: Area): Area[] => [
  { x, y, width, height: 1 },
  { x, y: y + height, width, height: 1 },
  { x, y, width: 1, height },
  { x: x + width, y, width: 1, height },
];

/** El diagrama ya resuelto, y qué tan prolijo quedó. */
export function solve(diagram: Diagram) {
  const boxes = placeBoxes(diagram);
  const stops = boxes.map(({ box, card, x, y }) => ({
    id: box.id,
    x,
    y,
    width: card.width,
    height: card.height,
  }));
  const groups = (diagram.groups ?? []).map((group) => frameOf(group, stops));
  const walls = groups.map(({ x, y }) => ({ x, y, width: 16 * STEP, height: TITLE }));
  const routing = route(stops, diagram.arrows, { groups, walls }, 12);
  const links = diagram.arrows.map(({ label, many }) => ({
    labels: [
      { text: label, at: "middle" as const },
      ...(many
        ? [
            { text: many[0], at: "from" as const },
            { text: many[1], at: "to" as const },
          ]
        : []),
    ],
  }));
  const texts = placeLabels(links, routing.paths, [...stops, ...groups.flatMap(edgesOf)]);
  return { boxes, groups, routing, texts };
}

/** El diagrama como lámina, con todo en su lugar. */
export function toSheet(id: string, name: string, diagram: Diagram): Sheet {
  const { boxes, groups, routing, texts } = solve(diagram);
  const areas = [...boxes.map(({ x, y, card }) => ({ x, y, ...card })), ...groups];
  // La esquina de arriba a la izquierda pasa a ser el cero.
  const left = Math.min(...areas.map(({ x }) => x));
  const top = Math.min(...areas.map(({ y }) => y));
  return {
    id,
    name,
    width: Math.max(...areas.map(({ x, width }) => x + width)) - left,
    height: Math.max(...areas.map(({ y, height }) => y + height)) - top,
    groups: groups.map((group) => ({ ...group, x: group.x - left, y: group.y - top })),
    classes: boxes.map(({ box, card, x, y }) => ({
      ...card,
      id: box.id,
      name: box.name,
      kind: box.isExternal ? "external" : undefined,
      x: x - left,
      y: y - top,
    })),
    links: diagram.arrows.map(({ from, to, isPart }, i) => ({
      from,
      to,
      heads: [
        { at: "to", kind: "arrow", isFull: true },
        ...(isPart ? [{ at: "from", kind: "diamond", isFull: true }] : []),
      ] as Head[],
      points: routing.paths[i].map(({ x, y }): [number, number] => [x - left, y - top]),
      labels: texts.labels
        .filter(({ link }) => link === i)
        .map(({ text, x, y, isOver }) => ({ text, x: x - left, y: y - top, isOver })),
    })),
    tags: [],
  };
}

const amounts = { "1": "uno", "*": "muchos", "0..1": "uno o ninguno", "1..*": "uno o más" };
type Amount = keyof typeof amounts;

/** Una caja en palabras: qué es y con quién se conecta. */
export interface Piece {
  name: string;
  content?: string;
  relations: string[]; // "lee → Contenidos"
}

/** El diagrama en palabras, para quien no lo ve o prefiere leerlo. */
export function describe({ columns, arrows }: Diagram, t: Translate): Piece[] {
  const boxes = columns.flat();
  const nameOf = (id: string) => boxes.find((box) => box.id === id)?.name;
  return boxes.map(({ id, name, fields = [], methods = [] }) => ({
    name,
    content: [...fields, ...methods].join(", "),
    relations: arrows
      .filter(({ from }) => from === id)
      .map(({ to, label, many }) => {
        const amount = many ? ` (${many.map((end) => t(amounts[end])).join(t(" a "))})` : "";
        return `${label} → ${nameOf(to)}${amount}`;
      }),
  }));
}
