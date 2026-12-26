// El pez que acompaña la página de proyectos.
//
// Nada por un camino en forma de S que va de arriba a abajo de la página: sale de atrás
// de una captura, cruza el agua en diagonal y se mete detrás de la siguiente. En el
// celular cruza de un borde al otro y sale de la pantalla. El avance lo marca quien
// baja o sube: al subir, el pez se da vuelta.
import { Group } from "three";
import { loadFish, WIDTH } from "./fish";
import { poseTowards } from "./pose";
import { createStage } from "./stage";

const INK = "#ffffff"; // sobre fondo negro, las letras negras del pez no se verían
const SPREAD = 1.3; // largo de cada curva según el ancho que cruza: más alto, más vertical
const LEVEL = 0.5; // cuánto levanta la nariz respecto del camino: con 0 nadaría en picada

interface Page {
  swimmer: HTMLCanvasElement;
  waters: HTMLElement[]; // los tramos de agua libre, de arriba hacia abajo
  images: HTMLElement[]; // la columna de capturas de cada proyecto
}

/** Un cruce: a qué altura empieza y termina, y de qué x a qué x lleva al pez. */
interface Crossing {
  top: number;
  bottom: number;
  from: number;
  to: number;
}

/** Pone todo en marcha. Devuelve una función para pausar o seguir. */
export async function startGuide({ swimmer, waters, images }: Page) {
  const fish = await loadFish("/fish.svg", INK);
  fish.body.rotation.y = -0.3; // apenas de costado, para que se note el volumen
  const guide = new Group().add(fish.body);
  const stage = createStage(swimmer, draw);
  stage.scene.add(guide);

  let crossings: Crossing[] = [];
  let depth = -1; // a qué altura de la página está el pez, en píxeles
  let way = 1; // 1 si baja, -1 si sube

  function measure(): void {
    // En una sola columna, las capturas ocupan todo el ancho.
    const isNarrow = images[0].offsetWidth > innerWidth * 0.6;
    const length = isNarrow
      ? Math.min(innerWidth * 0.5, innerHeight * 0.4)
      : Math.min(images[0].offsetWidth * 0.55, innerHeight * 0.45);
    guide.scale.setScalar(length / WIDTH);

    const stops = isNarrow ? findEdges(length) : findColumns();
    crossings = waters.map((water, i) => {
      const { top, height } = water.getBoundingClientRect();
      const [from, to] = [stops[i], stops[i + 1]];
      // La curva es más alta que el agua: empieza y termina detrás de los proyectos. Así
      // es una diagonal larga y no un giro de noventa grados.
      const reach = isNarrow ? height * 1.6 : Math.max(height, Math.abs(to - from) * SPREAD);
      const middle = top + scrollY + height / 2;
      return { top: middle - reach / 2, bottom: middle + reach / 2, from, to };
    });

    if (depth < 0) depth = findTarget();
    stage.fit();
    stage.paint();
  }

  /** El centro de cada columna de capturas. Antes y después, el lado contrario. */
  function findColumns(): number[] {
    const centers = images.map((column) => {
      const { left, width } = column.getBoundingClientRect();
      return left + width / 2;
    });
    return [innerWidth - centers[0], ...centers, innerWidth - centers.at(-1)!];
  }

  /** Afuera de la pantalla, de un lado y del otro. */
  function findEdges(length: number): number[] {
    return [...waters, null].map((_, i) => (i % 2 === 0 ? -length : innerWidth + length));
  }

  /** Hasta dónde tiene que nadar: el centro de la ventana, sin salir del camino. */
  function findTarget(): number {
    const { top, bottom } = crossings[0];
    return clamp(scrollY + innerHeight / 2, (top + bottom) / 2, crossings.at(-1)!.bottom);
  }

  /** En qué x está el camino a esa altura, y cuánto avanza hacia el costado por píxel. */
  function findPath(y: number) {
    const { top, bottom, from, to } =
      crossings.find((crossing) => y <= crossing.bottom) ?? crossings.at(-1)!;
    const amount = clamp((y - top) / (bottom - top), 0, 1);
    return {
      x: from + (to - from) * amount * amount * (3 - 2 * amount),
      slope: ((to - from) / (bottom - top)) * 6 * amount * (1 - amount),
      side: Math.sign(to - from), // hacia dónde va: 1 a la derecha, -1 a la izquierda
    };
  }

  function draw(time: number, delta: number): void {
    // Nada hacia donde está quien lee, sin apuro.
    const left = findTarget() - depth;
    depth += left * (1 - Math.exp(-3 * delta));
    if (Math.abs(left) > 4) way = Math.sign(left);

    const { x, slope, side } = findPath(depth);
    const bob = Math.sin(time * 1.1) * 4;
    guide.position.set(x - innerWidth / 2, innerHeight / 2 - (depth - scrollY) + bob, 0);

    // La nariz sigue el camino. Si quien lee cambia de sentido, el pez se da vuelta.
    const pose = poseTowards((slope + side * LEVEL) * way, -way, side * way);
    guide.quaternion.slerp(pose, 1 - Math.exp(-5 * delta));
    fish.swim(time);
  }

  let moving = true;
  function setMoving(value: boolean): void {
    moving = value;
    stage.setMoving(moving);
  }

  // En pausa no hay animación, pero el pez se queda en su lugar de la página.
  addEventListener("scroll", () => !moving && stage.paint(), { passive: true });
  addEventListener("resize", measure);
  // El alto también cambia al cargar la letra o al desplegar un proyecto.
  new ResizeObserver(measure).observe(document.body);
  measure();
  setMoving(true);
  return setMoving;
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
