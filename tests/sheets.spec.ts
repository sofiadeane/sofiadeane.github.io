// Que los diagramas estén prolijos: se miden las láminas, sin mirar la página. Los criterios
// (CA10) están en specs/009-detalle.
import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { toSheet, translate } from "../src/charts/diagram";
import type { Area } from "../src/charts/router";
import type { Sheet } from "../src/charts/sheet";
import { widthOf } from "../src/charts/text";
import { details } from "../src/data/details";
import { speak } from "../src/data/languages";

type Part = [number, number, number, number]; // un tramo: x1, y1, x2, y2

const folder = "src/data/diagrams/donatrack/";
const services = readdirSync(folder).map((file) => ({
  service: file.replace(".json", ""),
  packages: JSON.parse(readFileSync(folder + file, "utf8")).packages as Sheet[],
}));
const sheets = [
  ...services.flatMap(({ service, packages }) =>
    packages.map((sheet) => ({ ...sheet, name: `${service}: ${sheet.name}` })),
  ),
  ...Object.entries(details).flatMap(([id, detail]) =>
    [detail!.classes, detail!.deployment].flatMap(({ title, drawing }) =>
      drawing
        ? [
            toSheet(id, `${id}: ${title}`, drawing),
            toSheet(id, `${id}: ${title}, en inglés`, translate(drawing, speak("en").nameOf)),
          ]
        : [],
    ),
  ),
];

const partsOf = ({ points }: Sheet["links"][number]) =>
  points.slice(1).map((point, i): Part => [...points[i], ...point]);
const isRow = ([, y1, , y2]: Part) => y1 === y2;

/** Si un tramo pasa por adentro de una caja. Tocar el borde no cuenta. */
const enters = ([x1, y1, x2, y2]: Part, { x, y, width, height }: Area) =>
  Math.min(x1, x2) < x + width - 1 &&
  Math.max(x1, x2) > x + 1 &&
  Math.min(y1, y2) < y + height - 1 &&
  Math.max(y1, y2) > y + 1;

/** Si dos tramos paralelos van encimados. */
function overlap(a: Part, b: Part) {
  if (isRow(a) !== isRow(b)) return false;
  const [across, along] = isRow(a) ? [1, 0] : [0, 1];
  const [from, to] = [a, b].map((part) => [part[along], part[along + 2]].toSorted((x, y) => x - y));
  return a[across] === b[across] && from[0] < to[1] && to[0] < from[1];
}

/** Si dos tramos se cruzan en ángulo recto. */
function cross(a: Part, b: Part) {
  if (isRow(a) === isRow(b)) return false;
  const [row, col] = isRow(a) ? [a, b] : [b, a];
  const isInside = (value: number, one: number, other: number) =>
    value > Math.min(one, other) && value < Math.max(one, other);
  return isInside(col[0], row[0], row[2]) && isInside(row[1], col[1], col[3]);
}

test("CA10: ningún texto se sale de su caja", () => {
  for (const { name, classes, tags } of sheets) {
    for (const box of classes) {
      for (const text of box.title) {
        expect(widthOf(text, 13, true), `${name}: ${text}`).toBeLessThan(box.width - 8);
      }
      for (const { x, text } of box.lines) {
        expect(x + widthOf(text, 12), `${name}: ${text}`).toBeLessThan(box.width - 4);
      }
      expect(Math.max(...box.titles, ...box.lines.map(({ y }) => y))).toBeLessThan(box.height - 3);
    }
    for (const { title, place, width } of tags) {
      for (const text of title) expect(widthOf(text, 13, true), name).toBeLessThan(width - 8);
      expect(widthOf(place, 11), name).toBeLessThan(width - 8);
    }
  }
});

test("CA10: las clases no se pisan y están a distancias parejas", () => {
  for (const { name, classes, tags } of sheets) {
    const boxes = [...classes, ...tags];
    boxes.forEach((a, i) => {
      for (const b of boxes.slice(i + 1)) {
        const isApart =
          a.x + a.width <= b.x ||
          b.x + b.width <= a.x ||
          a.y + a.height <= b.y ||
          b.y + b.height <= a.y;
        expect(isApart, `${name}: ${a.name} y ${b.name}`).toBe(true);
      }
    });
    // En cada columna, las cajas tienen el mismo ancho y entre ellas queda el mismo espacio.
    const columns = Object.values(Object.groupBy(classes, ({ x }) => x));
    const gaps = columns.flatMap((column = []) => {
      const sorted = column.toSorted((a, b) => a.y - b.y);
      expect(new Set(sorted.map(({ width }) => width)).size, name).toBe(1);
      return sorted.slice(1).map((box, i) => box.y - sorted[i].y - sorted[i].height);
    });
    expect(new Set(gaps).size, `${name}: ${gaps}`).toBeLessThanOrEqual(1);
  }
});

test("CA10: las conexiones van en ángulo recto y no pasan por detrás de nada", () => {
  for (const { name, classes, tags, links } of sheets) {
    const boxes = [...classes, ...tags];
    for (const link of links) {
      const where = `${name}: ${link.from} → ${link.to}`;
      const parts = partsOf(link);
      for (const [x1, y1, x2, y2] of parts) expect(x1 === x2 || y1 === y2, where).toBe(true);
      for (const box of boxes) {
        expect(
          parts.some((part) => enters(part, box)),
          `${where} pasa por ${box.name}`,
        ).toBe(false);
      }
      // Cada punta se apoya en un lado de su caja, y llega de frente.
      for (const [id, part] of [
        [link.from, parts[0]],
        [link.to, parts.at(-1)!],
      ] as const) {
        const { x, y, width, height } = boxes.find((box) => box.id === id)!;
        const [px, py] = id === link.from && part === parts[0] ? part : part.slice(2);
        const isOnSide = px === x || px === x + width;
        const isOnTop = py === y || py === y + height;
        expect(isRow(part) ? isOnSide : isOnTop, where).toBe(true);
      }
    }
  }
});

test("CA10: las conexiones no se enciman y casi no se cruzan", () => {
  let crossings = 0;
  for (const { name, links } of sheets) {
    links.forEach((link, i) => {
      for (const other of links.slice(i + 1)) {
        for (const a of partsOf(link)) {
          for (const b of partsOf(other)) {
            expect(overlap(a, b), `${name}: ${link.from} y ${other.from}`).toBe(false);
            if (cross(a, b)) crossings++;
          }
        }
      }
    });
  }
  // Son los que quedaron al generarlas. Si sube, algo se desordenó.
  expect(crossings).toBeLessThanOrEqual(8);
});

test("CA6: cada etiqueta del borde lleva a una clase que existe", () => {
  for (const { service, packages } of services) {
    for (const { name, tags } of packages) {
      for (const tag of tags) {
        const classes = packages.find(({ id }) => id === tag.package)?.classes ?? [];
        expect(
          classes.map(({ id }) => id),
          `${service}: ${name}`,
        ).toContain(tag.id);
      }
    }
  }
});
