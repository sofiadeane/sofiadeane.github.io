// El líquido negro: una superficie con olas, gotas y código binario en el fondo.
//
// La superficie es una fila de resortes, uno cada pocos píxeles. Si algo empuja
// uno, ese tira de sus vecinos y la ola se propaga sola, como en el agua.
import { settings } from "./settings";

const GAP = 8; // píxeles entre un resorte y el siguiente
const STEP = 1 / 60; // el cálculo avanza siempre de a un sesentavo de segundo
const MAX_WAVE = 80;

const SPRING = {
  pull: 0.012, // fuerza con la que cada punto vuelve a su lugar
  spread: 0.24, // cuánto arrastra a sus vecinos
};

interface Drop {
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  size: number;
}

export function createLiquid(canvas: HTMLCanvasElement, code: string) {
  const context = canvas.getContext("2d")!;
  const color = getComputedStyle(document.documentElement);
  const liquidColor = color.getPropertyValue("--color-liquid");
  const codeColor = color.getPropertyValue("--color-accent");

  let width = 0;
  let height = 0;
  let depth = 0; // alto de toda la sección líquida
  let codeTop = 0; // a qué profundidad empieza el código
  let swayTime = 0;
  let waves = new Float32Array();
  let speeds = new Float32Array();
  let drops: Drop[] = [];
  let codeImage = document.createElement("canvas");
  let pending = 0;

  function resize(sectionHeight: number, codeStart: number): void {
    const ratio = Math.min(devicePixelRatio, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    depth = sectionHeight;
    codeTop = codeStart;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const points = Math.ceil(width / GAP) + 1;
    waves = new Float32Array(points);
    speeds = new Float32Array(points);
    codeImage = drawCode(code, width, depth, codeTop, ratio, codeColor);
  }

  /** Empuja la superficie: con toda la fuerza en el centro y cada vez menos hacia los lados. */
  function push(center: number, reach: number, force: number): void {
    const last = Math.min(waves.length - 1, Math.floor((center + reach) / GAP));
    for (let i = Math.max(0, Math.ceil((center - reach) / GAP)); i <= last; i++) {
      const distance = (i * GAP - center) / reach; // de -1 a 1
      speeds[i] += force * Math.cos((distance * Math.PI) / 2) ** 2;
    }
  }

  function splash(x: number, y: number, force: number): void {
    drops.push({
      x,
      y,
      speedX: (Math.random() - 0.5) * force,
      speedY: -force * (0.4 + Math.random() * 0.6),
      size: 3 + Math.random() ** 2 * 14,
    });
  }

  function moveWaves(): void {
    for (let i = 0; i < waves.length; i++) {
      const left = waves[Math.max(0, i - 1)];
      const right = waves[Math.min(waves.length - 1, i + 1)];
      const towardsNeighbours = (left + right - 2 * waves[i]) * SPRING.spread;
      speeds[i] = (speeds[i] + towardsNeighbours - waves[i] * SPRING.pull) * settings.friction;
    }
    let highest = 0;
    for (let i = 0; i < waves.length; i++) {
      waves[i] += speeds[i];
      highest = Math.max(highest, Math.abs(waves[i]));
    }
    // Si una ola se pasa del máximo, bajan todas en proporción: la cresta queda
    // redonda. Cortarla a esa altura dejaría un borde plano.
    if (highest > MAX_WAVE) {
      for (let i = 0; i < waves.length; i++) waves[i] *= MAX_WAVE / highest;
    }
  }

  function moveDrops(surface: number): void {
    for (const drop of drops) {
      drop.speedY += 2200 * STEP; // gravedad
      drop.x += drop.speedX * STEP;
      drop.y += drop.speedY * STEP;
      const isBack = drop.speedY > 0 && drop.y > surface;
      if (isBack) push(drop.x, drop.size * 2, drop.size * 0.12);
    }
    drops = drops.filter((drop) => drop.speedY < 0 || drop.y <= surface);
  }

  function step(delta: number, surface: number): void {
    swayTime += delta * settings.swaySpeed;
    pending = Math.min(pending + delta, STEP * 4);
    for (; pending >= STEP; pending -= STEP) {
      moveWaves();
      moveDrops(surface);
    }
  }

  /**
   * `surface` es la altura del líquido en la pantalla, en píxeles desde arriba. Con `isDeep`
   * llega hasta abajo de todo; si no, hasta donde termina su sección.
   */
  function draw(surface: number, isDeep: boolean): void {
    // Aunque nadie lo toque, el líquido se mece un poco.
    const waveAt = (i: number) =>
      waves[i] +
      (Math.sin(i * 0.05 + swayTime * 1.4) + Math.sin(i * 0.021 - swayTime)) * settings.sway;

    context.clearRect(0, 0, width, height);
    if (surface + depth < 0) return; // ya quedó arriba
    context.fillStyle = liquidColor;
    const bottom = isDeep ? height : Math.min(height, surface + depth);
    context.beginPath();
    context.moveTo(0, bottom);
    for (let i = 0; i < waves.length; i++) context.lineTo(i * GAP, surface + waveAt(i));
    context.lineTo(width, bottom);
    context.fill();

    for (const { x, y, size, speedY } of drops) {
      const stretch = 1 + Math.min(Math.abs(speedY) / 1200, 0.8);
      context.beginPath();
      context.ellipse(x, y, size / stretch, size * stretch, 0, 0, Math.PI * 2);
      context.fill();
    }

    // El código se dibuja en tiras finitas, y cada una sube y baja con su ola.
    if (surface + codeTop > height) return; // todavía está fuera de la pantalla
    const ratio = codeImage.width / width;
    for (let i = 0; i < waves.length - 1; i++) {
      const y = surface + waveAt(i);
      context.drawImage(
        codeImage,
        i * GAP * ratio,
        0,
        GAP * ratio,
        codeImage.height,
        i * GAP,
        y,
        GAP,
        depth,
      );
    }
  }

  return { resize, push, splash, step, draw };
}

/** Dibuja una sola vez el código binario: apenas visible arriba, pleno en el fondo. */
function drawCode(
  code: string,
  width: number,
  height: number,
  top: number,
  ratio: number,
  color: string,
) {
  const image = document.createElement("canvas");
  image.width = width * ratio;
  image.height = height * ratio;
  const context = image.getContext("2d")!;
  context.scale(ratio, ratio);

  const size = Math.max(14, Math.min(28, width * 0.016));
  const row = size * 1.5;
  context.font = `700 ${size}px ui-monospace, Menlo, Consolas, monospace`;
  context.fillStyle = color;
  const perRow = Math.ceil(width / context.measureText("0").width) + 1;
  const text = `${code} `;

  for (let y = height, line = 0; y > top + row; y -= row, line++) {
    const start = (line * perRow) % text.length;
    const digits = text.repeat(Math.ceil((start + perRow) / text.length));
    context.globalAlpha = (y - top) / (height - top);
    context.fillText(digits.slice(start, start + perRow), 0, y - size * 0.4);
  }
  return image;
}
