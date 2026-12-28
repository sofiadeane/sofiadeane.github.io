// Una clase por dentro: su nombre, sus atributos y sus métodos, con el lugar de cada renglón.
// La caja se agranda o el texto sigue abajo: nada se sale del borde.
import { STEP } from "./router.ts";
import { widthOf, wrapLine, wrapName } from "./text.ts";

export interface CardLine {
  text: string;
  isItalic?: boolean; // un método abstracto, como en UML
}
export interface CardText {
  name: string;
  stereotype?: string; // «Enum», «módulo»…
  sections: CardLine[][]; // los atributos y los métodos
}

/** Lo que se escribe en una caja: cada renglón, con su altura. */
export interface Card {
  width: number;
  height: number;
  title: string[]; // el estereotipo y el nombre, que puede seguir en otro renglón
  titles: number[]; // la altura de cada renglón del título
  rules: number[]; // a qué altura van las líneas que separan las partes
  lines: ({ x: number; y: number } & CardLine)[];
}

export const TEXT = 12;
export const TITLE = 13;
const LINE = 18; // alto de un renglón
const SIDE = 10; // aire a los costados
const PAD = 7; // aire arriba y abajo de cada parte
const INDENT = 14; // lo que sigue de un renglón largo
const LONGEST = 290; // un renglón más largo se parte
const LEAST = 126;

const even = 2 * STEP; // con medidas pares, el medio de cada lado cae en la grilla
const snap = (size: number) => Math.ceil(size / even) * even;

/** El ancho que necesita una caja. El nombre puede ocupar dos renglones. */
export function narrowest({ name, stereotype = "", sections }: CardText) {
  const lines = sections.flat().map(({ text }) => Math.min(widthOf(text, TEXT), LONGEST));
  let title = widthOf(name, TITLE, true);
  for (let limit = title / 2; limit < title; limit += 4) {
    if (wrapName(name, limit, TITLE).length <= 2) title = limit;
  }
  return snap(Math.max(LEAST, title, widthOf(stereotype, TITLE, true), ...lines) + 2 * SIDE);
}

export function createCard({ name, stereotype, sections }: CardText, width: number): Card {
  const room = width - 2 * SIDE;
  const title = [...(stereotype ? [stereotype] : []), ...wrapName(name, room, TITLE)];
  const parts = sections
    .filter((section) => section.length > 0)
    .map((section) =>
      section.flatMap(({ text, isItalic }) => {
        if (widthOf(text, TEXT) <= room) return [{ x: SIDE, text, isItalic }];
        return wrapLine(text, room - INDENT, TEXT).map((text, i) => ({
          x: i > 0 ? SIDE + INDENT : SIDE,
          text,
          isItalic,
        }));
      }),
    );
  const counts = [title.length, ...parts.map((part) => part.length)];
  const needed = counts.reduce((sum, count) => sum + count * LINE + 2 * PAD, 0);
  const height = snap(needed);
  // Lo que sobra al redondear se reparte: el aire queda parejo.
  const pad = PAD + (height - needed) / (2 * counts.length);

  let top = 0;
  const tops = counts.map((count) => {
    const start = top;
    top += count * LINE + 2 * pad;
    return start;
  });
  const baseline = (part: number, i: number) => tops[part] + pad + i * LINE + 13;
  return {
    width,
    height,
    title,
    titles: title.map((_, i) => baseline(0, i)),
    rules: tops.slice(1),
    lines: parts.flatMap((part, p) => part.map((line, i) => ({ ...line, y: baseline(p + 1, i) }))),
  };
}

/** Una etiqueta del borde: el nombre de la otra clase y, abajo, el de su paquete. */
export interface TagText {
  name: string;
  place: string;
}
export const PLACE = 11;
const TAG = 170; // un nombre más largo ocupa dos renglones

export function narrowestTag({ name, place }: TagText) {
  const lines = wrapName(name, TAG, TITLE);
  const widths = lines.map((line) => widthOf(line, TITLE, true));
  return snap(Math.max(...widths, widthOf(place, PLACE)) + 2 * SIDE + 8);
}

export function createTag({ name }: TagText, width: number) {
  const title = wrapName(name, width - 2 * SIDE - 8, TITLE);
  return { title, height: Math.ceil((title.length * 16 + 24) / STEP) * STEP };
}
