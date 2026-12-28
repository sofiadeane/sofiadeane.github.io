// La curva de commits: cambia con los filtros, muestra cada mes al pasar por encima y
// deja elegir un período arrastrando o con las manijas.
import { area, curve, xOf, yOf } from "../../charts/curve";
import { monthTable } from "../../charts/months";
import { monthOf, totalBy, type Scope } from "../../data/dashboard/filter";
import { find, findAll, months, rows, words, write } from "./facts";
import { tween } from "./tween";

const { count, monthName } = words;
const plot = find<HTMLElement>("[data-timeline]");
const point = find<HTMLElement>("[data-point]");
const [fromVeil, toVeil] = findAll<HTMLElement>("[data-veil]", plot);
const [fromHandle, toHandle] = findAll<HTMLInputElement>("input", plot);
const tableRows = findAll<HTMLTableRowElement>("[data-months] tr");
const last = months.length - 1;

const valuesIn = (scope: Scope) => {
  const commits = totalBy(rows, "commits", { ...scope, from: undefined, to: undefined }, monthOf);
  return months.map((month) => commits[month] ?? 0);
};
let values = valuesIn({});
const highest = Math.max(...values);

const lineTo = tween(values, (now) => {
  find(".line", plot).setAttribute("d", curve(now, highest));
  find(".area", plot).setAttribute("d", area(now, highest));
});
const previewTo = tween(values, (now) =>
  find(".preview", plot).setAttribute("d", curve(now, highest)),
);

/** El período a la vista, como posiciones en la lista de meses. */
let range = [0, last];

function showRange([from, to]: number[]) {
  fromVeil.style.width = `${xOf(from, months.length)}%`;
  toVeil.style.width = `${100 - xOf(to, months.length)}%`;
  [fromHandle, toHandle].forEach((handle, i) => {
    handle.value = String([from, to][i]);
    handle.ariaValueText = monthName(months[[from, to][i]]);
  });
}

function pointAt(i: number) {
  const x = xOf(i, months.length);
  point.style.left = `${x}%`;
  point.style.top = `${yOf(values[i], highest)}%`;
  point.style.setProperty("--shift", `${-x}%`); // la etiqueta no se sale por los costados
  write(
    point.firstElementChild!,
    words.commitsIn(count(values[i], "commit"), monthName(months[i])),
  );
}

/** Sin nadie señalando, marca el mes con más commits de lo elegido. */
function pointAtPeak() {
  const inRange = values.map((value, i) => (i >= range[0] && i <= range[1] ? value : -1));
  pointAt(inRange.indexOf(Math.max(...inRange)));
}

export function updateTimeline(scope: Scope) {
  values = valuesIn(scope);
  range = [scope.from ?? months[0], scope.to ?? months[last]].map((month) => months.indexOf(month));
  lineTo(values);
  showRange(range);
  pointAtPeak();
  monthTable(rows, months, scope, words).forEach(({ cells, isShown }, i) => {
    tableRows[i].hidden = !isShown;
    cells.forEach((cell, j) => write(tableRows[i].cells[j + 1], cell));
  });
}

/** Adelanta cómo quedaría la curva con otra elección. Sin elección, la esconde. */
export function previewTimeline(scope?: Scope) {
  plot.classList.toggle("previewing", Boolean(scope));
  if (scope) previewTo(valuesIn(scope));
}

export function onPeriod(choose: (from: string, to: string) => void) {
  const chooseRange = (a: number, b: number) => {
    const [from, to] = [Math.min(a, b), Math.max(a, b)];
    choose(months[from], months[to]);
  };

  // Arrastrar: desde donde se apoya hasta donde se suelta.
  let start: number | undefined;
  const monthAt = ({ clientX }: PointerEvent) => {
    const { left, width } = plot.getBoundingClientRect();
    return Math.min(Math.max(Math.round(((clientX - left) / width) * last), 0), last);
  };
  plot.addEventListener("pointerdown", (event) => {
    if (event.target instanceof HTMLInputElement || event.button !== 0) return;
    start = monthAt(event);
    plot.setPointerCapture(event.pointerId);
  });
  plot.addEventListener("pointermove", (event) => {
    const month = monthAt(event);
    pointAt(month);
    if (start !== undefined) showRange([Math.min(start, month), Math.max(start, month)]);
  });
  plot.addEventListener("pointerup", (event) => {
    if (start === undefined) return;
    chooseRange(start, monthAt(event));
    start = undefined;
  });
  plot.addEventListener("pointercancel", () => {
    start = undefined;
    showRange(range);
  });
  plot.addEventListener("pointerleave", pointAtPeak);

  // Las manijas: mientras se mueven muestran el período; al soltarlas, lo eligen.
  for (const handle of [fromHandle, toHandle]) {
    handle.addEventListener("input", () => {
      const isFrom = handle === fromHandle;
      const other = Number((isFrom ? toHandle : fromHandle).value);
      const own = isFrom
        ? Math.min(Number(handle.value), other)
        : Math.max(Number(handle.value), other);
      showRange(isFrom ? [own, other] : [other, own]);
      pointAt(own);
    });
    handle.addEventListener("change", () => {
      chooseRange(Number(fromHandle.value), Number(toHandle.value));
    });
  }
}
