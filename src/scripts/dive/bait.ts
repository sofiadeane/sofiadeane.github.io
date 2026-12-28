// La carnada: la burbuja "Ver proyectos", que el pez se quiere comer.
//
// Cuanto más cerca está el puntero, más se acerca el pez y más abre la boca. Con un clic se
// la come, y desde el botón "Proyectos" del menú crece un círculo que abre esa página. Es un
// enlace común: en pausa, sin JavaScript o con menos animaciones, lleva directo.
import type { Fish } from "./fish";
import { clamp, smooth } from "./math";
import type { Stage } from "./stage";

const NEAR = 1; // a esta distancia de la burbuja, en radios, el pez ya la está mordiendo
const FAR = 3.6; // desde esta distancia le empieza a interesar
const SWALLOW = 0.18; // cuánto tarda en cerrar la boca, en segundos
const EXPAND = 450; // cuánto tarda el círculo en tapar la página, en milisegundos
const PATIENCE = 1500; // si algo frena al pez, la página se abre igual

interface Point {
  x: number;
  y: number;
}

export type Bait = ReturnType<typeof createBait>;

export function createBait(link: HTMLAnchorElement, circle: HTMLElement, fish: Fish, stage: Stage) {
  const bubble = link.firstElementChild as HTMLElement;
  const jaw = link.querySelector("canvas")!; // la mandíbula, delante de la burbuja
  const context = jaw.getContext("2d")!;
  let pull = 0; // 0 si el pez está en su lugar, 1 si tiene la burbuja en la boca
  let swallowed = 0; // 1 cuando ya se la comió
  let isEating = false;
  let isLeaving = false;
  let backup = 0; // el reloj que abre la página si el pez no llega

  function place() {
    const { left, top, width, height } = link.getBoundingClientRect();
    return { x: left + width / 2, y: top + height / 2, radius: width / 2 };
  }

  /** Cuánto le interesa ahora. Con el teclado, alcanza con que el enlace tenga el foco. */
  function findInterest(pointer: Point | null): number {
    if (isEating || link.matches(":focus-visible")) return 1;
    if (!pointer) return 0;
    const { x, y, radius } = place();
    const distance = Math.hypot(pointer.x - x, pointer.y - y) / radius;
    return 1 - smooth(NEAR, FAR, distance);
  }

  /** Avanza un cuadro y devuelve cuánto se acercó. `attention` baja a 0 al zambullirse. */
  function step(delta: number, pointer: Point | null, attention: number): number {
    const interest = findInterest(pointer) * (isEating ? 1 : attention);
    pull += (interest - pull) * (1 - Math.exp(-(isEating ? 14 : 6) * delta));
    if (isEating && pull > 0.95) swallowed = clamp(swallowed + delta / SWALLOW);
    if (swallowed === 1) void openPage();
    fish.bite(smooth(0.15, 0.8, pull) * (1 - swallowed));
    return pull;
  }

  /**
   * Pone la mandíbula de arriba delante de la burbuja, que así parece adentro de la boca.
   * Copia lo que se acaba de dibujar del pez: coincide siempre, punto por punto.
   */
  function cover(): void {
    const { left, top, width, height } = link.getBoundingClientRect();
    const scale = stage.canvas.width / innerWidth; // en pantallas finas, más de un punto por píxel
    jaw.width = Math.round(width * scale); // esto también borra lo del cuadro anterior
    jaw.height = Math.round(height * scale);
    if (pull < 0.01) return;
    bubble.style.scale = `${1 - swallowed}`;

    // Solo lo que está de la línea de la boca para arriba.
    const [corner, lip] = fish.mouth().map(stage.locate);
    context.setTransform(scale, 0, 0, scale, -left * scale, -top * scale);
    context.translate(corner.x, corner.y);
    context.rotate(Math.atan2(lip.y - corner.y, lip.x - corner.x));
    context.beginPath();
    context.rect(-innerWidth, -innerHeight, innerWidth * 2, innerHeight);
    context.clip();
    context.setTransform(1, 0, 0, 1, -left * scale, -top * scale);
    context.drawImage(stage.canvas, 0, 0);
  }

  async function openPage(): Promise<void> {
    if (isLeaving) return;
    isLeaving = true;
    clearTimeout(backup); // si no, al volver con "atrás" abriría la página otra vez
    // Con el menú plegado no se ve "Proyectos": el círculo sale del botón del menú.
    const origin =
      [`.menu a[href="${link.pathname}"]`, ".menu summary"]
        .flatMap((selector) => [...document.querySelectorAll(selector)])
        .find((element) => element.checkVisibility()) ?? link;
    const { left, top, width, height } = origin.getBoundingClientRect();
    const [x, y] = [`${left + width / 2}px`, `${top + height / 2}px`];

    circle.hidden = false;
    circle.style.setProperty("--x", x);
    circle.style.setProperty("--y", y);
    await circle.animate(
      { clipPath: [`circle(0 at ${x} ${y})`, `circle(150vmax at ${x} ${y})`] },
      { duration: EXPAND, easing: "ease-in" },
    ).finished;
    location.assign(link.href);
  }

  link.addEventListener("click", (event) => {
    // Abrir en otra pestaña funciona como en cualquier enlace.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!stage.isMoving()) return;
    event.preventDefault();
    if (isEating) return;
    isEating = true;
    backup = window.setTimeout(openPage, PATIENCE);
  });

  // Al volver con el botón "atrás", el navegador puede mostrar la página como quedó.
  addEventListener("pageshow", ({ persisted }) => {
    if (!persisted) return;
    pull = swallowed = 0;
    isEating = isLeaving = false;
    circle.hidden = true;
    bubble.style.scale = "";
  });

  return { place, step, cover };
}
