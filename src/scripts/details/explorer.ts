// El explorador: abre un diagrama a pantalla completa. Tocar una clase muestra con quién se
// conecta. Tocar una etiqueta del borde lleva al paquete de esa clase, y la flecha de
// retorno vuelve al anterior, tal como estaba.
import { drawSheet, type Sheet } from "../../charts/sheet";
import { growFrom, shrinkTo } from "./grow";
import { createViewer, type View } from "./viewer";

// Los paquetes de cada servicio: se descargan recién al abrir el primero.
const services = import.meta.glob<{ packages: Sheet[] }>("../../data/diagrams/donatrack/*.json", {
  import: "default",
});

interface Place {
  sheet: string; // "clases" o "donaciones/P_ALG"
  svg: SVGSVGElement;
  title: string;
  service: string;
  chosen?: string; // el id de la clase elegida
}

/** Busca una lámina: las hechas a mano ya están en la página; los paquetes se dibujan. */
async function load(sheet: string): Promise<Place> {
  const [service, id] = sheet.split("/");
  if (!id) {
    const drawing = document.querySelector<HTMLElement>(`[data-drawing="${sheet}"]`)!;
    const svg = drawing.querySelector("svg")!.cloneNode(true) as SVGSVGElement;
    return { sheet, svg, title: drawing.dataset.name!, service: "" };
  }
  const { packages } = await services[`../../data/diagrams/donatrack/${service}.json`]();
  const found = packages.find((each) => each.id === id)!;
  const holder = document.createElement("div");
  holder.innerHTML = drawSheet(found);
  return {
    sheet,
    svg: holder.querySelector("svg")!,
    title: found.name,
    service: `Parte de ${document.getElementById(`servicio-${service}`)!.dataset.name}`,
  };
}

const list = (names: string[]) => new Intl.ListFormat("es").format(names);

export function startExplorer(dialog: HTMLDialogElement) {
  const find = <T extends HTMLElement>(name: string) => dialog.querySelector<T>(`[data-${name}]`)!;
  const [stage, title, service, status, back] = [
    find("stage"),
    find("title"),
    find("service"),
    find("status"),
    find("back"),
  ];
  const viewer = createViewer(stage);
  let now: Place;
  let past: { place: Place; view: View; tag: string }[] = [];
  let opener: Element | null = null;
  let isMoving = false; // mientras una lámina se abre o se cierra, los toques no cuentan

  /** Señala una clase y sus conexiones; sin id, vuelve todo a la normalidad. */
  function choose(id?: string) {
    const { svg } = now;
    now.chosen = id;
    const near = new Set([id]);
    for (const link of svg.querySelectorAll<SVGElement>("[data-from]")) {
      const { from, to } = link.dataset;
      const isNear = id !== undefined && (from === id || to === id);
      link.classList.toggle("is-near", isNear);
      if (isNear) near.add(from).add(to);
    }
    const names = [];
    for (const node of svg.querySelectorAll<SVGElement>("[data-class]")) {
      const isNear = near.has(node.dataset.class);
      node.classList.toggle("is-near", isNear);
      node.classList.toggle("is-chosen", node.dataset.class === id);
      if (isNear && node.dataset.class !== id) names.push(node.dataset.name!);
    }
    for (const tag of svg.querySelectorAll<SVGElement>(".tag")) {
      const isNear = near.has(tag.dataset.to);
      tag.classList.toggle("is-near", isNear);
      if (isNear) names.push(tag.dataset.name!);
    }
    svg.classList.toggle("has-choice", id !== undefined);
    const name = svg.querySelector<SVGElement>(".is-chosen")?.dataset.name;
    status.textContent = name
      ? `${name} ${names.length ? `se conecta con ${list([...new Set(names)])}` : "no tiene conexiones en este diagrama"}.`
      : svg.querySelector(".class")
        ? status.dataset.hint!
        : "Arrastrá para recorrerlo y acercate con los botones.";
  }

  function center(id: string) {
    const node = now.svg.querySelector<SVGElement>(`[data-class="${id}"][data-box]`);
    if (!node) return;
    const [x, y, width, height] = node.dataset.box!.split(" ").map(Number);
    viewer.center({ x, y, width, height });
  }

  function put(place: Place, view?: View) {
    now = place;
    title.textContent = place.title;
    service.textContent = place.service;
    back.hidden = past.length === 0;
    stage.prepend(place.svg); // debajo de la anterior, mientras se va
    viewer.show(place.svg, view);
    choose(place.chosen);
  }

  async function open(sheet: string, spot: DOMRect, name?: string) {
    isMoving = true;
    const place = await load(sheet);
    const last = dialog.open ? now : undefined;
    if (!last) dialog.showModal();
    put(place);
    if (last) stage.append(place.svg); // arriba: crece por encima de la anterior
    const node = [...place.svg.querySelectorAll<SVGElement>(".class")].find(
      ({ dataset }) => name && (dataset.class === name || dataset.name === name),
    );
    if (node) {
      choose(node.dataset.class);
      center(node.dataset.class!);
    }
    stage.focus({ preventScroll: true });
    await growFrom(last ? place.svg : dialog, spot);
    last?.svg.remove();
    isMoving = false;
  }

  /** Vuelve al paquete anterior: el actual se achica hasta la etiqueta que lo abrió. */
  async function goBack() {
    if (isMoving) return;
    isMoving = true;
    const { svg } = now;
    const { place, view, tag } = past.pop()!;
    put(place, view);
    if (back.hidden) stage.focus({ preventScroll: true });
    const from = place.svg.querySelector(`.tag[data-to="${tag}"]`)!;
    await shrinkTo(svg, from.getBoundingClientRect());
    svg.remove();
    isMoving = false;
  }

  async function close() {
    if (opener?.isConnected) await shrinkTo(dialog, opener.getBoundingClientRect());
    dialog.close();
  }

  function act(target: Element) {
    if (isMoving) return;
    const tag = target.closest<SVGElement>(".tag");
    if (tag) {
      past.push({ place: now, view: viewer.now(), tag: tag.dataset.to! });
      const [current] = now.sheet.split("/");
      open(`${current}/${tag.dataset.package}`, tag.getBoundingClientRect(), tag.dataset.to);
      return;
    }
    const id = target.closest<SVGElement>(".class")?.dataset.class;
    choose(id === now.chosen ? undefined : id);
    if (now.chosen) center(now.chosen);
  }

  stage.addEventListener("click", ({ target }) => act(target as Element));
  stage.addEventListener("keydown", (event) => {
    if (event.target === stage || !["Enter", " "].includes(event.key)) return;
    event.preventDefault();
    act(event.target as Element);
  });
  back.addEventListener("click", goBack);
  find("close").addEventListener("click", close);
  find("closer").addEventListener("click", () => viewer.zoom(1.5));
  find("farther").addEventListener("click", () => viewer.zoom(1 / 1.5));
  find("all").addEventListener("click", () => viewer.seeAll());
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault(); // con Esc también se achica
    close();
  });
  dialog.addEventListener("close", () => {
    past = [];
    stage.replaceChildren();
  });

  // Lo que abre un diagrama desde la página: un paquete, un paso del recorrido o una caja.
  for (const button of document.querySelectorAll<HTMLElement>("[data-open]")) {
    button.addEventListener("click", () => {
      opener = button;
      open(button.dataset.open!, button.getBoundingClientRect(), button.dataset.name);
    });
  }
  for (const drawing of document.querySelectorAll<HTMLElement>("[data-drawing]")) {
    const openAt = ({ target }: Event) => {
      const node = (target as Element).closest<SVGElement>(".class");
      opener = drawing;
      open(drawing.dataset.drawing!, drawing.getBoundingClientRect(), node?.dataset.class);
    };
    drawing.addEventListener("click", openAt);
    drawing.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key)) return;
      event.preventDefault();
      openAt(event);
    });
  }
}
