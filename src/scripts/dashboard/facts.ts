// Los datos que la página ya trae adentro. No se pide nada más a la red.
import type { Row } from "../../data/dashboard/filter";
import { wordsIn } from "../../data/dashboard/words";

interface Facts {
  rows: Row[];
  contributions: { month: string; total: number; private: number }[];
  months: string[];
  today: string;
}

export const facts: Facts = JSON.parse(document.querySelector("[data-facts]")!.textContent!);
export const { rows, contributions, months, today } = facts;

/** Las palabras en el idioma de la página. */
export const words = wordsIn(document.documentElement.lang.startsWith("en") ? "en" : "es");

export const find = <T extends Element>(selector: string, inside: ParentNode = document) =>
  inside.querySelector<T>(selector)!;

/** Cambia un texto sin reemplazar su nodo. Reemplazarlo obliga al navegador a revisar los
 *  `:has()` de toda la página, y en una animación eso pasa en cada cuadro. */
export function write(element: Element, text: string) {
  if (element.firstChild) element.firstChild.nodeValue = text;
  else element.textContent = text;
}

export const findAll = <T extends Element>(selector: string, inside: ParentNode = document) => [
  ...inside.querySelectorAll<T>(selector),
];

/** Muestra u oculta el aviso de que no hay datos en la tarjeta de un gráfico. */
export function setEmpty(chart: Element, isEmpty: boolean) {
  const card = chart.closest(".card")!;
  card.classList.toggle("is-empty", isEmpty);
  find<HTMLElement>("[data-empty]", card).hidden = !isEmpty;
}
