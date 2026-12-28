// El pez que acompaña las páginas internas de la única.
//
// Nada por un camino que va de arriba a abajo de la página y termina en su nido: un hueco de
// su tamaño, junto al título de los públicos. El avance lo marca quien baja o sube: al
// subir, el pez se da vuelta. El camino depende de la página: en "Sobre mí" recorre los
// espacios vacíos (route.ts), en el detalle de un proyecto va por la derecha (detail.ts) y en
// las demás se esconde detrás de las capturas (crossings.ts).
import { Group } from "three";
import { planCrossings } from "./crossings";
import { planDetail } from "./detail";
import { loadFish, WIDTH } from "./fish";
import { clamp, type Path } from "./path";
import { poseTowards } from "./pose";
import { planRoute } from "./route";
import type { Stage } from "./stage";

const INK = "#ffffff"; // sobre fondo negro, las letras negras del pez no se verían
const TWO_COLUMNS = "(orientation: landscape) and (min-width: 50rem)"; // como en el CSS
const LEVEL = 0.5; // cuánto levanta la nariz respecto del camino: con 0 nadaría en picada

interface Page {
  waters?: HTMLElement[]; // los tramos de agua libre, de arriba hacia abajo
  titles?: HTMLElement[]; // los títulos que tienen una columna libre abajo, si hay
  detail?: HTMLElement | null; // el detalle de un proyecto, si es esa página
  nest: HTMLElement; // donde termina. Su ancho, que está en el CSS, es el largo del pez
}

/** Suma al escenario el pez que acompaña. Sin tramos de agua, solo va a su nido. */
export async function startGuide(
  stage: Stage,
  { waters = [], titles = [], detail, nest }: Page,
): Promise<void> {
  const fish = await loadFish("/fish.svg", INK);
  fish.body.rotation.y = -0.3; // apenas de costado, para que se note el volumen
  const guide = new Group().add(fish.body);

  const plan = (): Path => {
    const isNarrow = !matchMedia(TWO_COLUMNS).matches;
    if (isNarrow) return planCrossings(waters, nest, isNarrow);
    if (detail) return planDetail(detail, nest);
    return titles.length > 0 ? planRoute(titles, nest) : planCrossings(waters, nest, isNarrow);
  };

  let path = plan();
  let depth = findTarget(); // a qué altura de la página está el pez, en píxeles
  let way = 1; // 1 si baja, -1 si sube

  function measure(): void {
    guide.scale.setScalar(nest.offsetWidth / WIDTH);
    path = plan();
    stage.fit();
    stage.paint();
  }

  /** Hasta dónde tiene que nadar: el centro de la ventana, sin salir del camino. */
  function findTarget(): number {
    // Lo que falta bajar. Así llega al nido aunque la ventana sea muy alta.
    const left = document.documentElement.scrollHeight - innerHeight - scrollY;
    return clamp(Math.max(scrollY + innerHeight / 2, path.end - left), path.start, path.end);
  }

  function draw(time: number, delta: number): void {
    // Nada hacia donde está quien lee, sin apuro.
    const left = findTarget() - depth;
    depth += left * (1 - Math.exp(-3 * delta));
    if (Math.abs(left) > 4) way = Math.sign(left);

    const { x, y, dx, dy, fall } = path.find(depth);
    const bob = Math.sin(time * 1.1) * 4;
    guide.position.set(x - innerWidth / 2, innerHeight / 2 - (y - scrollY) + bob, 0);

    // La nariz sigue el camino. Si quien lee cambia de sentido, el pez se da vuelta.
    const side = Math.sign(dx); // 1 si va a la derecha, -1 a la izquierda
    const pose = poseTowards((dx + side * LEVEL) * way, -dy * way * fall, side * way);
    guide.quaternion.slerp(pose, 1 - Math.exp(-5 * delta));
    fish.swim(time);
  }

  addEventListener("resize", measure);
  // El alto también cambia al cargar la letra o al desplegar un proyecto.
  const sizes = new ResizeObserver(measure);
  sizes.observe(document.body);
  // En el detalle, dos pasos pueden medir lo mismo de alto y dejar libre otro lugar.
  detail?.querySelectorAll("[role=tabpanel], details").forEach((element) => sizes.observe(element));
  stage.add(guide, draw);
  measure();
}
