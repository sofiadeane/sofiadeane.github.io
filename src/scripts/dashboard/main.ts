// Une el tablero: hay una sola elección (los cuatro filtros) y todos los gráficos la leen.
// Elegir en cualquiera de ellos cambia los filtros, y los filtros cambian todo.
import { periodName } from "../../data/dashboard/dates";
import { count, total, type Scope } from "../../data/dashboard/filter";
import { updateCharts } from "./charts";
import { find, findAll, months, rows, write } from "./facts";
import { updateFigures } from "./figures";
import { onPeriod, previewTimeline, updateTimeline } from "./timeline";
import { refreshTooltip } from "./tooltip";

const form = find<HTMLFormElement>("[data-filters]");
const selects = findAll<HTMLSelectElement>("select", form);
const selectOf = (name: string) => selects.find((select) => select.name === name)!;
const reset = find<HTMLButtonElement>("[data-reset]");
const marks = findAll<HTMLButtonElement>("[data-choose]");

/** Lo elegido. Los filtros de la frase son el único lugar donde se guarda. */
function readScope(): Scope {
  const [from, to] = selectOf("periodo").value.split("..");
  return {
    project: selectOf("proyecto").value || undefined,
    tech: selectOf("tecnologia").value || undefined,
    type: selectOf("tipo").value || undefined,
    from: from || undefined,
    to: to || undefined,
  };
}

/** Un período que no está en la lista (elegido en un gráfico) se suma como una opción más. */
function setPeriod(value: string) {
  const select = selectOf("periodo");
  const [from, to] = value.split("..");
  const isValid = months.includes(from) && months.includes(to) && from <= to;
  const isAll = from === months[0] && to === months.at(-1);
  if (isValid && !isAll && ![...select.options].some((option) => option.value === value)) {
    find("[data-custom]", select)?.remove();
    const option = new Option(periodName(from, to), value);
    option.dataset.custom = "";
    select.append(option);
  }
  select.value = isValid && !isAll ? value : "";
}

/** Cambia un filtro. Un valor que no existe equivale a no filtrar. */
function setFilter(name: string, value: string) {
  if (name === "periodo") return setPeriod(value);
  const select = selectOf(name);
  select.value = value;
  if (select.selectedIndex === -1) select.value = "";
}

function update() {
  const scope = readScope();
  for (const { name, value, selectedOptions } of selects) {
    const shown = find<HTMLElement>(`[data-value="${name}"]`, form);
    write(shown, selectedOptions[0].text);
    shown.classList.toggle("chosen", Boolean(value));
  }
  reset.hidden = selects.every(({ value }) => !value);

  updateFigures(scope);
  updateTimeline(scope);
  updateCharts(scope);
  previewTimeline();

  // En cada gráfico, lo elegido queda marcado y lo demás se atenúa.
  for (const mark of marks) {
    const chosen = selectOf(mark.dataset.choose!).value;
    mark.ariaPressed = String(chosen === mark.value);
    const part = mark.closest<HTMLElement>("[data-project]") ?? mark;
    part.classList.toggle("dim", Boolean(chosen) && chosen !== mark.value);
    part.classList.toggle("chosen", chosen === mark.value);
  }
  refreshTooltip();
}

/** Guarda la elección en la dirección, para volver atrás o compartirla. */
function save() {
  const address = new URL(location.href);
  for (const { name, value } of selects) {
    if (value) address.searchParams.set(name, value);
    else address.searchParams.delete(name);
  }
  if (address.href !== location.href) history.pushState(null, "", address);

  const names = selects.filter(({ value }) => value).map(({ selectedOptions: [{ text }] }) => text);
  const commits = count(total(rows, "commits", readScope()), "commit");
  find("[data-status]").textContent = `${[commits, ...names].join(", ")}.`;
}

function readAddress() {
  const { searchParams } = new URL(location.href);
  for (const { name } of selects) setFilter(name, searchParams.get(name) ?? "");
  update();
}

function choose(name: string, value: string) {
  setFilter(name, value);
  update();
  save();
}

form.addEventListener("submit", (event) => event.preventDefault());
form.addEventListener("change", ({ target }) => {
  const { name, value } = target as HTMLSelectElement;
  choose(name, value);
});
reset.addEventListener("click", (event) => {
  event.preventDefault();
  for (const select of selects) select.value = "";
  update();
  save();
  selects[0].focus(); // el botón se esconde: el foco no puede quedar en él
});
onPeriod((from, to) => choose("periodo", `${from}..${to}`));

for (const mark of marks) {
  const name = mark.dataset.choose!;
  // Tocar lo que ya está elegido lo suelta.
  mark.addEventListener("click", () => {
    choose(name, selectOf(name).value === mark.value ? "" : mark.value);
  });
  if (name === "periodo") continue;
  const key = { proyecto: "project", tecnologia: "tech", tipo: "type" }[name]!;
  const preview = () => previewTimeline({ ...readScope(), [key]: mark.value });
  mark.addEventListener("pointerenter", preview);
  mark.addEventListener("focus", preview);
  mark.addEventListener("pointerleave", () => previewTimeline());
  mark.addEventListener("blur", () => previewTimeline());
}

addEventListener("popstate", readAddress);
readAddress();
