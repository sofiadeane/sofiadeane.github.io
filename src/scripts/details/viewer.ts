// Una lámina que se recorre: se arrastra, se acerca con la rueda, dos dedos, los botones o
// el teclado. Lo que se mueve es el viewBox: el dibujo siempre se ve nítido.
import { tween } from "../dashboard/tween";

/** Qué punto del dibujo está en el centro y a qué escala. */
export interface View {
  x: number;
  y: number;
  scale: number;
}
interface Area {
  x: number;
  y: number;
  width: number;
  height: number;
}

const BIGGEST = 2.5;
const READABLE = 0.55; // más chico no se leen los renglones: se ven solo los nombres
const DRAG = 5; // píxeles que hay que mover para que sea un arrastre y no un clic

export function createViewer(stage: HTMLElement) {
  let svg: SVGSVGElement;
  let whole: Area;
  let view: View;
  const wholes = new WeakMap<SVGSVGElement, Area>(); // el viewBox original: al recorrerla, cambia
  let moves = 0; // un movimiento nuevo cancela al que estaba en curso

  const fitting = () => {
    const { clientWidth, clientHeight } = stage;
    return Math.min(clientWidth / whole.width, clientHeight / whole.height, 1);
  };
  const clamp = (value: number, from: number, to: number) => Math.min(Math.max(value, from), to);

  function draw({ x, y, scale }: View) {
    view = {
      x: clamp(x, whole.x, whole.x + whole.width),
      y: clamp(y, whole.y, whole.y + whole.height),
      scale: clamp(scale, fitting(), BIGGEST),
    };
    const width = stage.clientWidth / view.scale;
    const height = stage.clientHeight / view.scale;
    svg.setAttribute("viewBox", `${view.x - width / 2} ${view.y - height / 2} ${width} ${height}`);
    svg.classList.toggle("is-far", view.scale < READABLE);
  }

  function goTo(target: View) {
    const move = ++moves;
    const values = ({ x, y, scale }: View) => [x, y, scale];
    tween(values(view), ([x, y, scale]) => move === moves && draw({ x, y, scale }))(values(target));
  }

  const everything = (): View => ({
    x: whole.x + whole.width / 2,
    y: whole.y + whole.height / 2,
    scale: fitting(),
  });

  /**
   * Cómo se abre: entera, salvo en el celular, donde los nombres quedarían diminutos. En una
   * lámina se agrandan solos (is-far); en un diagrama original hay que acercarse más.
   */
  const start = (): View => {
    const readable = svg.matches(".sheet") ? 0.4 : READABLE;
    const isNarrow = stage.clientWidth < 640;
    return { ...everything(), scale: isNarrow ? Math.max(fitting(), readable) : fitting() };
  };

  /** Acerca o aleja sin que se mueva el punto que está debajo del puntero. */
  function zoomAt(factor: number, clientX: number, clientY: number) {
    const area = stage.getBoundingClientRect();
    const [dx, dy] = [clientX - area.x - area.width / 2, clientY - area.y - area.height / 2];
    const scale = clamp(view.scale * factor, fitting(), BIGGEST);
    const shift = 1 / view.scale - 1 / scale;
    moves++;
    draw({ x: view.x + dx * shift, y: view.y + dy * shift, scale });
  }
  const pan = (dx: number, dy: number) => {
    moves++;
    draw({ ...view, x: view.x - dx / view.scale, y: view.y - dy / view.scale });
  };

  // La rueda desplaza, y con Ctrl (o el pellizco de un trackpad) acerca.
  stage.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      const { deltaX, deltaY, clientX, clientY } = event;
      if (event.ctrlKey || event.metaKey) zoomAt(Math.exp(-deltaY * 0.01), clientX, clientY);
      else pan(-deltaX, -deltaY);
    },
    { passive: false },
  );

  // Un puntero arrastra; dos, además, acercan.
  const pointers = new Map<number, { x: number; y: number }>();
  let traveled = 0;
  const middleOf = () => {
    const all = [...pointers.values()];
    const x = all.reduce((sum, point) => sum + point.x, 0) / all.length;
    const y = all.reduce((sum, point) => sum + point.y, 0) / all.length;
    return { x, y, spread: Math.hypot(all[0].x - x, all[0].y - y) };
  };

  stage.addEventListener("pointerdown", ({ pointerId, clientX: x, clientY: y }) => {
    if (pointers.size === 0) traveled = 0;
    pointers.set(pointerId, { x, y });
  });
  stage.addEventListener("pointermove", ({ pointerId, clientX: x, clientY: y }) => {
    if (!pointers.has(pointerId)) return;
    const before = middleOf();
    pointers.set(pointerId, { x, y });
    const after = middleOf();
    traveled += Math.hypot(after.x - before.x, after.y - before.y);
    if (pointers.size > 1) traveled = DRAG;
    if (traveled < DRAG) return;
    stage.setPointerCapture(pointerId);
    pan(after.x - before.x, after.y - before.y);
    if (before.spread > 0) zoomAt(after.spread / before.spread, after.x, after.y);
  });
  for (const end of ["pointerup", "pointercancel"] as const) {
    stage.addEventListener(end, ({ pointerId }) => pointers.delete(pointerId));
  }
  // El clic que llega al final de un arrastre no elige nada.
  stage.addEventListener("click", (event) => traveled >= DRAG && event.stopPropagation(), true);

  const zoom = (factor: number) => goTo({ ...view, scale: view.scale * factor });
  const keys: Record<string, () => void> = {
    ArrowLeft: () => pan(80, 0),
    ArrowRight: () => pan(-80, 0),
    ArrowUp: () => pan(0, 80),
    ArrowDown: () => pan(0, -80),
    "+": () => zoom(1.4),
    "-": () => zoom(1 / 1.4),
    "0": () => goTo(everything()),
  };
  stage.addEventListener("keydown", (event) => {
    if (!keys[event.key] || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    keys[event.key]();
  });

  new ResizeObserver(() => svg?.isConnected && stage.clientWidth > 0 && draw(view)).observe(stage);

  return {
    zoom,
    seeAll: () => goTo(everything()),
    now: () => view,
    /** Muestra otra lámina, entera o como estaba la última vez. */
    show(next: SVGSVGElement, last?: View) {
      const { x, y, width, height } = next.viewBox.baseVal;
      whole = wholes.get(next) ?? { x, y, width, height };
      wholes.set(next, whole);
      svg = next;
      moves++;
      draw(last ?? start());
    },
    /** Lleva una clase al centro, a un tamaño que se lea. */
    center({ x, y, width, height }: Area) {
      goTo({ x: x + width / 2, y: y + height / 2, scale: Math.max(view.scale, 0.8) });
    },
  };
}
