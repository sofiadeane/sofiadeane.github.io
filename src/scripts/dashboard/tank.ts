// Los pull requests de la única nadan en una pecera: van y vienen de lado a lado, despacio.
// Con el mouse en la tarjeta, o al llegar con el teclado, se ordenan en la grilla que arma
// el CSS: ahí se cuentan y se tocan mejor. Sin este script, están siempre en la grilla.

const SPEED = { far: 7, near: 15 }; // píxeles por segundo
const SIZE = { far: 0.72, near: 1.08 }; // los de atrás se ven más chicos y nadan más lento
const GAP = 12; // entre los peces y el borde de la pecera, en píxeles
const SWAY = 3; // cuánto suben y bajan mientras nadan, en píxeles
const TURN = 0.99; // qué tan de golpe pegan la vuelta: con 1, en un instante
const ORDER_TIME = 0.9; // segundos en llegar a la grilla

interface Fish {
  item: HTMLElement;
  home: { x: number; y: number }; // su lugar en la grilla
  lane: number; // a qué altura nada, de 0 (arriba) a 1
  depth: number; // qué tan cerca está, de 0 (atrás) a 1
  start: number; // desde dónde arranca, en ángulo
}

const mix = (from: number, to: number, share: number) => from + (to - from) * share;
const smooth = (share: number) => share * share * (3 - 2 * share); // arranca y frena suave

/** Reparte los peces sin dejar huecos ni amontonarlos: los decimales de i × paso. */
const spread = (i: number, step: number) => (i * step) % 1;

/** Un pez que va y viene. `at` es dónde está y `facing`, hacia dónde mira: de -1 a 1. */
function swim(angle: number): { at: number; facing: number } {
  const sine = TURN * Math.sin(angle);
  return {
    at: Math.asin(sine) / Math.asin(TURN),
    facing: (TURN * Math.cos(angle)) / Math.sqrt(1 - sine * sine),
  };
}

export function fillTank(card: HTMLElement) {
  const list = card.querySelector<HTMLElement>(".dots")!;
  const text = list.previousElementSibling as HTMLElement; // el agua empieza debajo del texto
  const school = [...list.children].map((item, i): Fish => ({
    item: item as HTMLElement,
    home: { x: 0, y: 0 },
    lane: spread(i, 0.7549),
    depth: spread(i, 0.618),
    start: Math.PI * (spread(i, 0.5698) - 0.5) * (i % 2 ? 1 : -1) + (i % 2 ? 0 : Math.PI),
  }));
  let water = { left: 0, top: 0, width: 1, height: 1 };

  function measure(): void {
    const { offsetWidth: width, offsetHeight: height } = school[0].item;
    const top = text.offsetTop + text.offsetHeight;
    water = {
      left: GAP,
      top,
      width: card.clientWidth - width - 2 * GAP,
      height: card.clientHeight - height - GAP - top,
    };
    for (const fish of school) {
      fish.home = { x: fish.item.offsetLeft, y: fish.item.offsetTop };
    }
  }

  let clock = 0; // segundos nadados: en pausa no avanza
  let order = 0; // de 0 (nadando) a 1 (en la grilla)

  function draw(): void {
    const share = smooth(order);
    for (const { item, home, lane, depth, start } of school) {
      const pace = (Math.PI * mix(SPEED.far, SPEED.near, depth)) / water.width;
      const { at, facing } = swim(start + pace * clock);
      const x = water.left + ((at + 1) / 2) * water.width;
      const y = water.top + lane * water.height + SWAY * Math.sin(clock * 0.8 + start * 6);
      const size = mix(mix(SIZE.far, SIZE.near, depth), 1, share);
      const turn = mix(facing, 1, share); // en la grilla, todos miran para el mismo lado
      item.style.transform =
        `translate(${mix(x - home.x, 0, share).toFixed(2)}px, ${mix(y - home.y, 0, share).toFixed(2)}px)` +
        ` scale(${(turn * size).toFixed(3)}, ${size.toFixed(3)})`;
    }
  }

  let isMoving = false;
  let frame = 0;
  let lastTime = 0;
  function step(time: number): void {
    frame = requestAnimationFrame(step);
    const seconds = Math.min((time - lastTime) / 1000, 0.1);
    lastTime = time;
    if (isMoving) clock += seconds;
    const direction = card.matches(":hover, :focus-within") ? 1 : -1;
    order = Math.min(Math.max(order + (direction * seconds) / ORDER_TIME, 0), 1);
    draw();
  }

  const observer = new ResizeObserver(measure);
  observer.observe(card);
  observer.observe(text);
  new IntersectionObserver(([{ isIntersecting }]) => {
    cancelAnimationFrame(frame);
    if (isIntersecting) frame = requestAnimationFrame(step);
  }).observe(card);

  return {
    setMoving(moving: boolean): void {
      isMoving = moving;
    },
  };
}
