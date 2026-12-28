// Una lámina: un diagrama listo para dibujar, con el lugar de cada caja y el camino de cada
// conexión. Hay de dos orígenes: las que escribí a mano (diagram.ts) y los paquetes de
// DonaTrack (data/diagrams/). Las dos se dibujan acá, igual en el servidor que en el navegador.
import type { Card } from "./card";
import type { Label } from "./labels";
import type { Area } from "./router";
import { wordsOf } from "./text.ts";

export interface SheetClass extends Area, Card {
  id: string;
  name: string;
  kind?: string; // qué es, para el color: abstract, enum o external
}

/** Una punta: triángulo si hereda, rombo si contiene, anillo si está adentro, o flecha. */
export interface Head {
  at: "from" | "to";
  kind: "triangle" | "diamond" | "ring" | "arrow";
  isFull?: boolean;
}

export interface SheetLink {
  from: string;
  to: string;
  isDashed?: boolean;
  heads: Head[];
  points: [number, number][]; // dónde empieza, dónde dobla y dónde termina
  labels: Omit<Label, "link">[];
}

/** Una clase de otro paquete, del lado de afuera del borde. Al tocarla se abre ese paquete. */
export interface SheetTag extends Area {
  id: string;
  name: string;
  title: string[]; // el nombre, en los renglones que ocupa
  package: string;
  place: string; // el nombre del otro paquete
}

export interface Sheet {
  id: string;
  name: string;
  width: number;
  height: number;
  groups?: ({ id?: string; name: string } & Area)[];
  classes: SheetClass[];
  links: SheetLink[];
  tags: SheetTag[];
}

const MARGIN = 16; // aire alrededor de todo, para que no se corten los bordes

const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

/** Lo que ocupa la lámina entera, con las etiquetas de afuera. */
export function boundsOf({ width, height, tags, links }: Sheet): Area {
  const points = links.flatMap(({ points }) => points);
  const left = Math.min(0, ...tags.map(({ x }) => x), ...points.map(([x]) => x)) - MARGIN;
  const top = Math.min(0, ...tags.map(({ y }) => y), ...points.map(([, y]) => y)) - MARGIN;
  const right = Math.max(width, ...tags.map((tag) => tag.x + tag.width), ...points.map(([x]) => x));
  const bottom = Math.max(
    height,
    ...tags.map((tag) => tag.y + tag.height),
    ...points.map(([, y]) => y),
  );
  return { x: left, y: top, width: right + MARGIN - left, height: bottom + MARGIN - top };
}

/** El nombre en grande, para leerlo cuando el diagrama se ve de lejos. */
function drawSign({ name, width, height }: SheetClass) {
  const words = wordsOf(name).map((word) => word.trim());
  const longest = Math.max(...words.map((word) => word.length));
  const size = Math.min(44, (width - 16) / (longest * 0.66), (height - 12) / (words.length * 1.1));
  const top = height / 2 - (words.length * size * 1.1) / 2 + size * 0.88;
  return words
    .map((word, i) => {
      const y = top + i * size * 1.1;
      return `<text x="${width / 2}" y="${y}" font-size="${size}">${escape(word)}</text>`;
    })
    .join("");
}

function drawClass(box: SheetClass) {
  const { id, name, kind = "", x, y, width, height, title, titles, rules, lines } = box;
  const [header = height] = rules;
  return `<g class="class ${kind}" role="button" tabindex="0"
    data-class="${id}" data-name="${escape(name)}"
    data-box="${x} ${y} ${width} ${height}" transform="translate(${x} ${y})">
    <rect class="paper" width="${width}" height="${height}"/>
    <rect class="header" width="${width}" height="${header}"/>
    <g class="near">
      ${title.map((text, i) => `<text class="title" x="${width / 2}" y="${titles[i]}">${escape(text)}</text>`).join("")}
      ${rules.map((rule) => `<path class="line" d="M0 ${rule}H${width}"/>`).join("")}
      ${lines.map(({ x, y, text, isItalic }) => `<text class="${isItalic ? "italic" : ""}" x="${x}" y="${y}">${escape(text)}</text>`).join("")}
    </g>
    <g class="far">${drawSign(box)}</g>
    <rect class="edge" width="${width}" height="${height}"/>
  </g>`;
}

/** Una punta apoyada en el borde de una caja, mirando hacia ella. */
function drawHead({ at, kind, isFull }: Head, points: SheetLink["points"]) {
  const [[x, y], [nextX, nextY]] = at === "from" ? points : points.toReversed();
  const [dx, dy] = [Math.sign(nextX - x), Math.sign(nextY - y)];
  if (kind === "ring") {
    const [cx, cy] = [x + dx * 8, y + dy * 8];
    return `<circle cx="${cx}" cy="${cy}" r="8"/><path class="line" d="M${cx - 8} ${cy}h16M${cx} ${cy - 8}v16"/>`;
  }
  const shapes = {
    arrow: [0, 0, 11, 5, 8, 0, 11, -5],
    triangle: [0, 0, 14, 8, 14, -8],
    diamond: [0, 0, 8, 5, 16, 0, 8, -5],
  };
  const shape = shapes[kind];
  const corners = [];
  for (let i = 0; i < shape.length; i += 2) {
    const [away, aside] = [shape[i], shape[i + 1]];
    corners.push(`${x + dx * away - dy * aside},${y + dy * away + dx * aside}`);
  }
  return `<polygon class="${isFull ? "full" : ""}" points="${corners.join(" ")}"/>`;
}

function drawLink({ from, to, isDashed, heads, points }: SheetLink) {
  const path = `M${points.map((point) => point.join(" ")).join("L")}`;
  // Debajo va un trazo del color del papel: en un cruce se ve cuál pasa por arriba.
  return `<g class="link" data-from="${from}" data-to="${to}">
    <path class="gap" d="${path}"/>
    <path class="line ${isDashed ? "dashed" : ""}" d="${path}"/>
    ${heads.map((head) => drawHead(head, points)).join("")}
  </g>`;
}

const drawLabels = ({ from, to, labels }: SheetLink) =>
  labels.length === 0
    ? ""
    : `<g class="label" data-from="${from}" data-to="${to}">
        ${labels.map(({ x, y, text }) => `<text x="${x}" y="${y}">${escape(text)}</text>`).join("")}
      </g>`;

function drawTag({ id, title, place, x, y, width, height, ...tag }: SheetTag) {
  const middle = x + width / 2;
  const top = y + (height - title.length * 16 - 14) / 2 + 12;
  return `<g class="tag" role="button" tabindex="0" data-to="${id}" data-package="${tag.package}"
      data-name="${escape(tag.name)}">
    <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="14"/>
    ${title.map((text, i) => `<text class="title" x="${middle}" y="${top + i * 16}">${escape(text)}</text>`).join("")}
    <text class="place" x="${middle}" y="${top + title.length * 16}">${escape(place)}</text>
  </g>`;
}

const drawGroup = ({ id = "", name, x, y, width, height }: NonNullable<Sheet["groups"]>[number]) =>
  `<g class="group" data-class="${id}" data-name="${escape(name)}">
    <rect x="${x}" y="${y}" width="${width}" height="${height}"/>
    <text class="title start" x="${x + 14}" y="${y + 24}">${escape(name)}</text>
  </g>`;

/** El dibujo entero, como texto. El orden importa: lo último queda arriba. */
export function drawSheet(sheet: Sheet) {
  const { x, y, width, height } = boundsOf(sheet);
  const { name, groups = [], classes, links, tags } = sheet;
  const frame = `<rect class="frame" width="${sheet.width}" height="${sheet.height}"/>`;
  return `<svg class="sheet" viewBox="${x} ${y} ${width} ${height}" role="group" aria-label="${escape(name)}">
    ${links.map(drawLink).join("")}
    ${tags.length > 0 ? frame : ""}
    ${groups.map(drawGroup).join("")}
    ${classes.map(drawClass).join("")}
    ${links.map(drawLabels).join("")}
    ${tags.map(drawTag).join("")}
  </svg>`;
}
