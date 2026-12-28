// La linterna de las revisiones, en la única: ilumina el código que se revisó. Sigue al mouse
// o al foco del teclado, y sin ninguno de los dos recorre el código sola. La luz la dibuja
// el CSS: acá solo se decide dónde está.
import { find } from "./facts";
import { whileSeen } from "./loop";

const HASTE = 9; // qué tan rápido llega a donde tiene que ir: más alto, más pegada al mouse
const RADIUS = 48; // lo que ocupa la luz desde su centro, en píxeles: es --light, en el CSS

interface Point {
  x: number;
  y: number;
}

export function lightLantern(card: HTMLElement) {
  const code = find<HTMLElement>(".dots", card);
  const light: Point = { x: 0, y: 0 };
  let pointed: Point | undefined; // lo que alguien está señalando, si hay
  let isMoving = false;
  let clock = 0; // segundos recorridos sola: en pausa no avanza

  card.addEventListener("pointermove", ({ clientX, clientY }) => {
    const { left, top } = code.getBoundingClientRect();
    pointed = { x: clientX - left, y: Math.max(clientY - top, 0) }; // arriba está el texto
  });
  card.addEventListener("focusin", ({ target }) => {
    const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = target as HTMLElement;
    pointed = { x: offsetLeft + offsetWidth / 2, y: offsetTop + offsetHeight / 2 };
  });
  for (const event of ["pointerleave", "focusout"]) {
    card.addEventListener(event, () => (pointed = undefined));
  }

  /** El paseo: una curva que pasa por todo el código, sin salirse ni repetirse enseguida. */
  function wander(): Point {
    const { clientWidth: width, clientHeight: height } = code;
    return {
      x: width / 2 + (width / 2 - RADIUS) * Math.sin(clock * 0.6 - 0.8),
      y: height / 2 + (height / 2 - RADIUS) * Math.sin(clock * 0.95),
    };
  }

  function moveTo({ x, y }: Point, share: number): void {
    light.x += (x - light.x) * share;
    light.y += (y - light.y) * share;
    code.style.setProperty("--x", `${light.x.toFixed(1)}px`);
    code.style.setProperty("--y", `${light.y.toFixed(1)}px`);
  }

  moveTo(wander(), 1);
  whileSeen(card, (seconds) => {
    if (isMoving) clock += seconds;
    moveTo(pointed ?? wander(), 1 - Math.exp(-HASTE * seconds));
  });

  return {
    setMoving(moving: boolean): void {
      isMoving = moving;
    },
  };
}
