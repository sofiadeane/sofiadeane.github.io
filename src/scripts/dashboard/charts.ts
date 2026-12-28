// Los demás gráficos. Las cuentas y las formas salen de src/charts/, las mismas que usa la
// página al armarse; acá solo se mueven los elementos que ya están.
import { pack } from "../../charts/bubbles";
import { calendar } from "../../charts/calendar";
import { countChanges, LEAST, STAGE_X, stages } from "../../charts/changes-flow";
import { linkBlocks, ribbon, stackBlocks } from "../../charts/flow";
import { lineColumns } from "../../charts/lines";
import { totalBy, type Scope } from "../../data/dashboard/filter";
import { find, findAll, months, rows, setEmpty, today, words, write } from "./facts";
import { tween } from "./tween";

const { count, format } = words;
const tipWith = (value: string, name: string) => `${value}|${name}`;

// El stack

const bubbleBox = find<HTMLElement>("[data-bubbles]");
const bubbles = findAll<HTMLButtonElement>("button", bubbleBox);
let bubbleScope: Scope = {};

function updateBubbles(scope: Scope) {
  bubbleScope = scope;
  // Todas las tecnologías, aunque haya una elegida: la elegida solo se destaca.
  const commits = totalBy(rows, "commits", { ...scope, tech: undefined }, ({ tech }) => tech);
  const values = bubbles.map(({ value }) => commits[value] ?? 0);
  const { clientWidth: width, clientHeight: height } = bubbleBox;
  const spots = pack(values, width / height);
  const letterWidth = Number(getComputedStyle(bubbleBox).getPropertyValue("--letter-width"));
  bubbles.forEach((bubble, i) => {
    const { x, y, size } = spots[i];
    const place = bubble.parentElement!;
    Object.assign(place.style, { left: `${x}%`, top: `${y}%`, width: `${size}%` });
    place.classList.toggle("gone", values[i] === 0);
    // Si el nombre entraría con una letra de menos de 9 px, queda solo en el cartelito.
    const letters = Number(bubble.style.getPropertyValue("--letters"));
    const letterSize = (0.82 * (size / 100) * width) / (letters * letterWidth);
    bubble.classList.toggle("nameless", letterSize < 9);
    bubble.dataset.tip = tipWith(count(values[i], "commit"), bubble.dataset.name!);
    write(find("b", bubble), format(values[i]));
  });
  setEmpty(bubbleBox, values.every((value) => value === 0)); // prettier-ignore
}
// Si cambia el tamaño de la ventana, los círculos se vuelven a acomodar.
new ResizeObserver(() => updateBubbles(bubbleScope)).observe(bubbleBox);

// El flujo de cambios

const flow = find<HTMLElement>("[data-flow]");
const columns = findAll<HTMLElement>("[data-column]", flow).map((column) => ({
  items: findAll<HTMLElement>("li", column),
  ids: findAll<HTMLElement>("[data-id]", column).map(({ dataset }) => dataset.id!),
}));
const flowIds = columns.map(({ ids }) => ids);
const ribbons = stages.map((stage) => findAll<SVGPathElement>(`[data-stage="${stage}"]`, flow));

function flowShape(scope: Scope) {
  // Todos los tipos, aunque haya uno elegido: el elegido solo se destaca.
  const { totals, links } = countChanges(rows, { ...scope, type: undefined }, flowIds);
  const blocks = totals.map((values) => stackBlocks(values, LEAST));
  return {
    totals,
    blocks: blocks.flat().flatMap(({ top, height }) => [top, height]),
    links: stages.map((stage) => linkBlocks(links[stage], blocks[stage], blocks[stage + 1]).flat()),
  };
}

const flowItems = columns.flatMap(({ items }) => items);
const linkCounts = ribbons.map((paths) => paths.length);
const flowNumbers = ({ blocks, links }: ReturnType<typeof flowShape>) => [
  ...blocks,
  ...links.flat(2),
];
const flowTo = tween(flowNumbers(flowShape({})), (now) => {
  flowItems.forEach((item, i) => {
    item.style.top = `${now[2 * i]}%`;
    item.style.height = `${now[2 * i + 1]}%`;
  });
  let next = 2 * flowItems.length;
  for (const stage of stages) {
    for (let i = 0; i < linkCounts[stage]; i++, next += 4) {
      const shape = ribbon(now.slice(next, next + 4), STAGE_X[stage], STAGE_X[stage + 1]);
      ribbons[stage][i].setAttribute("d", shape);
      ribbons[stage][i].classList.toggle("gone", now[next + 1] < 0.02);
    }
  }
});

/** Atenúa las cintas que no pasan por un bloque. */
function highlightRibbons(id?: string) {
  for (const path of ribbons.flat()) {
    const { from, to } = path.dataset;
    path.classList.toggle("dim", Boolean(id) && from !== id && to !== id);
  }
}
let chosenType: string | undefined;
for (const block of findAll<HTMLElement>(".block", flow)) {
  block.addEventListener("pointerenter", () => highlightRibbons(block.dataset.id));
  block.addEventListener("pointerleave", () => highlightRibbons(chosenType));
}

function updateFlow(scope: Scope) {
  const shape = flowShape(scope);
  flowTo(flowNumbers(shape));
  shape.totals.flat().forEach((value, i) => {
    const block = find<HTMLElement>(".block", flowItems[i]);
    flowItems[i].classList.toggle("gone", value === 0);
    block.dataset.tip = tipWith(count(value, "change"), block.dataset.name!);
    write(find("b", block), format(value));
  });
  chosenType = scope.type;
  highlightRibbons(chosenType);
  setEmpty(flow, shape.totals[0].every((value) => value === 0)); // prettier-ignore
}

// Las líneas de código

const lineBox = find<HTMLElement>("[data-lines]");
const bars = findAll<HTMLButtonElement>("button", lineBox);

function updateLines(scope: Scope) {
  const { columns, upShare, isEmpty } = lineColumns(rows, months, scope, words);
  lineBox.style.setProperty("--up", String(upShare));
  columns.forEach(({ month, name, isShown, isOut, heights, tip }, i) => {
    const bar = bars[i];
    bar.hidden = !isShown;
    bar.value = `${month}..${month}`;
    bar.classList.toggle("out", isOut);
    bar.dataset.tip = tip;
    for (const part of ["new", "old", "gone"] as const) {
      find<HTMLElement>(`[data-line="${part}"]`, bar).style.height = `${heights[part]}%`;
    }
    write(find("[data-month]", bar), name);
    write(find("[data-text]", bar), tip.replace("|", ", "));
  });
  setEmpty(lineBox, isEmpty);
}

// Los días

const dayBox = find<HTMLElement>("[data-calendar]");
const cells = findAll<HTMLElement>("i", dayBox);
const labels = findAll<HTMLElement>(".label", dayBox);
const daysTo = tween([calendar(rows, today, {}, words).days], ([days]) => {
  write(find("[data-days]"), format(days));
});

function updateCalendar(scope: Scope) {
  const year = calendar(rows, today, scope, words);
  year.cells.forEach(({ level, tip, isOut }, i) => {
    cells[i].style.setProperty("--level", String(level));
    cells[i].classList.toggle("out", isOut);
    cells[i].dataset.tip = tip;
  });
  year.labels.forEach((label, i) => write(labels[i], label));
  write(find("[data-busiest]"), year.busiest);
  daysTo([year.days]);
}

// Los casos de IA

const cases = findAll<HTMLElement>("[data-only]");

function updateCases({ project }: Scope) {
  for (const one of cases) one.hidden = Boolean(project) && one.dataset.only !== project;
  setEmpty(cases[0], cases.every((one) => one.hidden)); // prettier-ignore
}

export function updateCharts(scope: Scope) {
  updateBubbles(scope);
  updateFlow(scope);
  updateLines(scope);
  updateCalendar(scope);
  updateCases(scope);
}
