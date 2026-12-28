// El fondo de la tarjeta de commits en la única. No son cifras al azar: son los cambios
// de la lista del final, escritos en hexadecimal. Al filtrar cambia la lista, y entonces
// cambia lo que se escribe. Con el mouse encima de la tarjeta, se detiene.
import { findAll, words } from "./facts";

const SIZE = 15; // el alto de una cifra, en píxeles
const ROW = 1.6 * SIZE;
const PENS = 6; // cuántos textos se escriben a la vez
const RHYTHM = 70; // milisegundos entre una letra y la siguiente
const FADE = 2600; // cuánto tarda una letra nueva en apagarse
const FAINT = 0.04; // la opacidad de una letra vieja
const FRESH = 0.12; // y la de una recién escrita

interface Byte {
  digits: string;
  writtenAt: number;
}

/** Pasa una letra a su número en hexadecimal, con dos cifras. */
const toHex = (letter: string) =>
  letter.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0").slice(-2);

const toByte = (letter: string, writtenAt: number): Byte => ({
  digits: toHex(letter),
  writtenAt,
});

/** El texto de uno de los cambios que están a la vista en la lista. */
function pickText(): string {
  const texts = findAll(".changes .shown a").map((link) => link.textContent!.trim());
  return `${texts[Math.floor(Math.random() * texts.length)] ?? words.noCommits} `;
}

export function createHex(canvas: HTMLCanvasElement) {
  const brush = canvas.getContext("2d")!;
  const pens = Array.from({ length: PENS }, () => ({ place: 0, text: "" }));
  let bytes: Byte[] = [];
  let columns = 1;
  let byteWidth = 1;

  function fit(): void {
    const { clientWidth: width, clientHeight: height } = canvas;
    canvas.width = width * devicePixelRatio;
    canvas.height = height * devicePixelRatio;
    brush.scale(devicePixelRatio, devicePixelRatio);
    const { color, fontFamily } = getComputedStyle(canvas);
    brush.fillStyle = color;
    brush.font = `700 ${SIZE}px ${fontFamily}`;
    byteWidth = brush.measureText("00 ").width;
    columns = Math.ceil(width / byteWidth);

    const length = columns * Math.ceil(height / ROW);
    let text = "";
    while (text.length < length) text += pickText();
    bytes = Array.from({ length }, (_, i) => bytes[i] ?? toByte(text[i], -FADE));
    draw(performance.now());
  }

  function draw(time: number): void {
    brush.clearRect(0, 0, canvas.width, canvas.height);
    bytes.forEach(({ digits, writtenAt }, i) => {
      const freshness = Math.max(1 - (time - writtenAt) / FADE, 0);
      brush.globalAlpha = FAINT + (FRESH - FAINT) * freshness;
      brush.fillText(digits, (i % columns) * byteWidth, Math.floor(i / columns) * ROW + SIZE);
    });
  }

  function write(time: number): void {
    for (const pen of pens) {
      if (!pen.text) {
        pen.text = pickText();
        pen.place = Math.floor(Math.random() * bytes.length);
      }
      bytes[pen.place] = toByte(pen.text[0], time);
      pen.text = pen.text.slice(1);
      pen.place = (pen.place + 1) % bytes.length;
    }
  }

  let frame = 0;
  let lastTime = 0;
  function step(time: number): void {
    frame = requestAnimationFrame(step);
    if (time - lastTime < RHYTHM) return;
    lastTime = time;
    write(time);
    draw(time);
  }

  // Solo escribe si está a la vista y sin el mouse encima.
  let isMoving = false;
  let isSeen = false;
  let isHovered = false;
  function run(): void {
    cancelAnimationFrame(frame);
    if (isMoving && isSeen && !isHovered) frame = requestAnimationFrame(step);
  }
  new IntersectionObserver(([{ isIntersecting }]) => {
    isSeen = isIntersecting;
    run();
  }).observe(canvas);
  new ResizeObserver(fit).observe(canvas);

  const card = canvas.parentElement!;
  const setHovered = (hovered: boolean) => {
    isHovered = hovered;
    run();
  };
  card.addEventListener("pointerenter", () => setHovered(true));
  card.addEventListener("pointerleave", () => setHovered(false));

  return {
    setMoving(moving: boolean): void {
      isMoving = moving;
      run();
    },
  };
}
