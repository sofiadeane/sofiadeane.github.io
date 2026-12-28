// Los números sueltos, los puntos, las líneas chicas de cada proyecto y la lista de cambios.
import { curve } from "../../charts/curve";
import {
  isInScope,
  monthOf,
  total,
  totalBy,
  yearScope,
  type Figure,
  type Scope,
} from "../../data/dashboard/filter";
import { contributions, find, findAll, months, rows, setEmpty, words, write } from "./facts";
import { tween } from "./tween";

const { format } = words;

/** Cada cifra de la página, con la porción que le toca: la elegida, la de su proyecto o la
 *  de su año. */
const figures = findAll<HTMLElement>("[data-figure]").map((element) => {
  const project = element.closest<HTMLElement>("[data-project]")?.dataset.project;
  const year = element.closest<HTMLElement>("[data-year]")?.dataset.year;
  const own: Scope = { ...(project && { project }), ...(year && yearScope(year)) };
  const name = element.dataset.figure as Figure;
  return { element, value: (scope: Scope) => total(rows, name, { ...scope, ...own }) };
});
const countTo = tween(
  figures.map(({ value }) => value({})),
  (values) => values.forEach((value, i) => write(figures[i].element, format(value))),
);

const share = find<HTMLElement>("[data-share]");
const contributionsIn = ({ from = "", to = "9999" }: Scope) => {
  const inPeriod = contributions.filter(({ month }) => month >= from && month <= to);
  const sum = (key: "total" | "private") => inPeriod.reduce((all, month) => all + month[key], 0);
  return [sum("total"), sum("total") - sum("private")];
};
const countContributions = tween(contributionsIn({}), ([all, inPublic]) => {
  write(find('[data-contributions="total"]'), format(all));
  write(find('[data-contributions="public"]'), format(inPublic));
  share.style.setProperty("--share", String(all ? inPublic / all : 0));
});

/** Los últimos doce meses de cada proyecto, cada uno en su propia escala. */
const year = months.slice(-12);
const sparks = findAll(".spark path").map((path) => {
  const { project } = path.closest<HTMLElement>("[data-project]")!.dataset;
  const values = ({ tech, type }: Scope) => {
    const commits = totalBy(rows, "commits", { project, tech, type }, monthOf);
    return year.map((month) => commits[month] ?? 0);
  };
  const highest = Math.max(...values({}), 1);
  const draw = (now: number[]) => path.setAttribute("d", curve(now, highest));
  return { values, moveTo: tween(values({}), draw) };
});

const dots = findAll<HTMLElement>(".dots [data-row]");
const changes = findAll<HTMLElement>(".changes [data-row]");
const more = find<HTMLButtonElement>("[data-more]");
const PAGE = 8;
let limit = PAGE;

const isShown = (element: HTMLElement, scope: Scope) =>
  isInScope(rows[Number(element.dataset.row)], scope);

function listChanges(scope: Scope) {
  const matches = changes.filter((change) => isShown(change, scope));
  const visible = new Set(matches.slice(0, limit));
  for (const change of changes) change.classList.toggle("shown", visible.has(change));
  more.hidden = matches.length <= limit;
  setEmpty(more, matches.length === 0);
  return matches;
}

let current: Scope = {};
more.addEventListener("click", () => {
  const next = limit;
  limit += 2 * PAGE;
  // El foco pasa al primero de los nuevos: si no, el botón se va lejos y hay que volver.
  listChanges(current)[next]?.querySelector("a")?.focus();
});

export function updateFigures(scope: Scope) {
  current = scope;
  limit = PAGE;
  countTo(figures.map(({ value }) => value(scope)));
  countContributions(contributionsIn(scope));
  for (const { values, moveTo } of sparks) moveTo(values(scope));
  for (const dot of dots) dot.classList.toggle("off", !isShown(dot, scope));
  listChanges(scope);

  // Lo que GitHub no permite separar, lo dice.
  const { project, tech, type } = scope;
  find<HTMLElement>("[data-unknown]").hidden = !(tech || type);
  find<HTMLElement>("[data-general]").hidden = !(project || tech || type);
}
