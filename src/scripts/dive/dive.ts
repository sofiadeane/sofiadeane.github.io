// La zambullida: junta al pez con el líquido.
//
// El avance lo marca quien baja por la página. Al bajar, el líquido sube, el pez
// salta y se hunde; al subir, vuelve a salir. No hay tiempos fijos.
import { Group, Quaternion, Vector3 } from "three";
import { createBait } from "./bait";
import { findBite, HEIGHT, loadFish, topAt, WIDTH } from "./fish";
import { createLiquid } from "./liquid";
import { clamp, mix, smooth } from "./math";
import { poseTowards } from "./pose";
import { settings } from "./settings";
import type { Stage } from "./stage";

const DIVE_END = 0.85; // el pez termina de hundirse al 85 % del recorrido
const NOSE_UP = 0.4; // inclinación al saltar, en radianes
const NOSE_DOWN = 1.45; // inclinación al caer
const STEEPEST = 35; // hacia el puntero, en grados: más parado, mete la cola en el agua
// Cuánto puede bajar para inclinarse más, en partes de su lugar. Al mirar hacia abajo es
// menos, para no meter el ojo en el agua.
const SINK = { up: 0.2, down: 0.06 };
const STRAIGHT = new Quaternion(); // sin girar: la nariz a la derecha

interface Page {
  liquid: HTMLCanvasElement;
  drawing: HTMLImageElement;
  depths: HTMLElement;
  binary: HTMLElement;
  bubble: HTMLAnchorElement; // el enlace que el pez se come
  circle: HTMLElement; // lo que tapa la página cuando se lo comió
}

/** Suma la zambullida al escenario. */
export async function startDive(
  stage: Stage,
  { liquid: canvas, drawing, depths, binary, bubble, circle }: Page,
): Promise<void> {
  const fish = await loadFish(drawing.src);
  const liquid = createLiquid(canvas, canvas.dataset.code!);
  const bait = createBait(bubble, circle, fish, stage);
  const watcher = new Group().add(fish.body); // mira al puntero
  const diver = new Group().add(watcher); // salta y cae
  let pointer: { x: number; y: number } | null = null; // null si no hay mouse en la página
  let facing = 1; // 1 si mira a la derecha, -1 si mira a la izquierda
  let gaze = STRAIGHT; // la última postura hacia el puntero

  let home = { x: 0, y: 0, length: 0, height: 1 }; // el lugar del pez en la primera pantalla
  let steepest = { up: 0, down: 0 }; // hasta dónde se inclina sin tapar el título
  let seaLevel = 0; // dónde está el líquido antes de bajar
  let travel = 1; // cuánto hay que bajar para ver la segunda pantalla entera
  let lastDepth = 0;
  let lastProgress = 0;
  let way = 1; // 1 si baja, -1 si sube
  let heading = 1; // sigue a `way` de a poco: es el giro

  function resize(): void {
    stage.fit();
    liquid.resize(depths.offsetHeight, binary.offsetTop);

    home = findHome(drawing);
    steepest = { up: findSteepest(1, SINK.up), down: findSteepest(-1, SINK.down) };
    seaLevel = depths.getBoundingClientRect().top + scrollY;
    travel = Math.max(1, seaLevel + depths.offsetHeight - innerHeight);
    diver.scale.setScalar(home.length / WIDTH);
    stage.paint();
  }

  function draw(time: number, delta: number): void {
    const surface = depths.getBoundingClientRect().top;
    const progress = clamp((seaLevel - surface) / travel / DIVE_END);

    // 1. Dónde va el pez, según cuánto se bajó.
    let x = home.x + progress * innerWidth * 0.08;
    const submerged = surface + home.length * 0.7;
    let y =
      mix(home.y, submerged, smooth(0.35, 1, progress)) +
      findSag() -
      Math.sin(progress * Math.PI) * innerHeight * settings.jump +
      Math.sin(time * 1.3) * home.length * 0.015;
    const tiltDown =
      Math.sin(clamp(progress / 0.5) * Math.PI) * NOSE_UP - smooth(0.25, 0.7, progress) * NOSE_DOWN;

    // Al subir se da vuelta y hace el mismo camino de frente, no marcha atrás.
    if (progress !== lastProgress) way = Math.sign(progress - lastProgress);
    lastProgress = progress;
    heading += (way - heading) * (1 - Math.exp(-7 * delta));
    const tilt = tiltDown * heading;

    // Si el puntero se acerca a la burbuja, va a morderla: la boca termina justo ahí.
    const attention = 1 - smooth(0, 0.25, progress);
    const pull = bait.step(delta, pointer, attention);
    const food = bait.place();
    const size = home.length / WIDTH; // cuántos píxeles mide cada unidad del dibujo
    const mouth = findBite(food.radius / size);
    x = mix(x, food.x - mouth.x * size, pull);
    y = mix(y, food.y - mouth.y * size, pull);

    diver.position.set(x - innerWidth / 2, innerHeight / 2 - y, 0);
    diver.rotation.z = tilt;

    // 2. El cuerpo nada y se inclina hacia el puntero hasta donde le da el lugar; el
    //    resto lo sigue el ojo. Al zambullirse, el cuerpo deja de seguirlo: manda el salto.
    fish.swim(time);
    //    Para morder se pone derecho y de perfil.
    const target = STRAIGHT.clone().slerp(lookFrom(x, y), attention * (1 - smooth(0, 0.3, pull)));
    watcher.quaternion.slerp(target, 1 - Math.exp(-(5 + 7 * pull) * delta));
    // Apenas de costado, para que se note el volumen.
    fish.body.rotation.set(0.12 * (1 - pull), -0.35 * (1 - pull), 0);
    const sight = pointer ?? (pull > 0.1 ? food : null);
    fish.look(sight && toWorld(sight), 1 - Math.exp(-12 * delta));

    // 3. Si el pez está cruzando la superficie, la empuja y salpica.
    const depth = y - surface;
    const halfHeight =
      (home.length / 2) * (Math.abs(Math.sin(tilt)) + (HEIGHT / WIDTH) * Math.cos(tilt));
    const speed = delta > 0 ? (depth - lastDepth) / delta : 0;
    lastDepth = depth;
    if (Math.abs(depth) < halfHeight && Math.abs(speed) > 60) {
      const halfWidth = home.length * 0.18;
      liquid.push(x, halfWidth * 2, clamp(speed / 1500, -1) * settings.impact);
      if (Math.random() < settings.drops) {
        const side = Math.random() < 0.5 ? -1 : 1;
        const force = Math.min(Math.abs(speed), 1100) * settings.splash;
        liquid.splash(x + side * halfWidth, surface, force);
      }
    }

    // 4. El líquido se dibuja encima: lo que queda debajo no se ve. Mientras el pez se
    //    hunde, tapa hasta el final de la ventana, porque es más largo que la sección. Ya
    //    hundido deja de dibujarse: más abajo aparece el que acompaña.
    const isDiving = progress < 1;
    diver.visible = isDiving;
    liquid.step(delta, surface);
    liquid.draw(surface, isDiving);
  }

  /** La postura para mirar al puntero desde ese lugar. Sin mouse, mira derecho. */
  function lookFrom(x: number, y: number): Quaternion {
    if (!pointer) return STRAIGHT;
    const toX = pointer.x - x;
    const toY = y - pointer.y;
    // Muy cerca, cualquier temblor del mouse lo haría dar vueltas: sigue como estaba.
    if (Math.hypot(toX, toY) < home.length * 0.15) return gaze;
    if (Math.abs(toX) > home.length * 0.1) facing = Math.sign(toX);
    const angle = clamp(Math.atan2(toY, Math.abs(toX)), -steepest.down, steepest.up);
    gaze = poseTowards(Math.cos(angle) * facing, Math.sin(angle), facing);
    return gaze;
  }

  /** La mayor inclinación que entra debajo del título, hacia arriba (1) o abajo (-1). */
  function findSteepest(direction: 1 | -1, sink: number): number {
    const room = home.height * (0.5 + sink);
    let degrees = STEEPEST;
    while (degrees > 0 && topAt(direction * radians(degrees)) * home.length > room) degrees--;
    return radians(degrees);
  }

  /** Cuánto baja, en este momento, para que la parte más alta no llegue al título. */
  function findSag(): number {
    const nose = new Vector3(1, 0, 0).applyQuaternion(watcher.quaternion);
    return Math.max(0, topAt(Math.asin(clamp(nose.y, -1))) * home.length - home.height / 2);
  }

  addEventListener("pointermove", ({ clientX, clientY, movementY, pointerType }) => {
    // Un dedo en la pantalla está bajando la página, no llamando al pez.
    if (pointerType !== "touch") pointer = { x: clientX, y: clientY };
    // Pasar el puntero por el líquido también hace olas.
    const isTouching = clientY > depths.getBoundingClientRect().top;
    const force = clamp(movementY / 20, -1) * settings.touch;
    if (stage.isMoving() && isTouching) liquid.push(clientX, 48, force);
  });
  document.documentElement.addEventListener("pointerleave", () => (pointer = null));
  addEventListener("resize", resize);

  await document.fonts.ready; // la letra cambia el alto del título y, con eso, el lugar del pez
  stage.add(diver, draw, bait.cover);
  resize();
}

/** El dibujo plano marca el lugar: el pez 3D aparece justo donde estaba. */
function findHome(drawing: HTMLImageElement) {
  const { left, top, width, height } = drawing.getBoundingClientRect();

  return {
    x: left + width / 2,
    y: top + scrollY + height / 2,
    height,
    length: Math.min(width, (height * WIDTH) / HEIGHT) * 0.9, // deja lugar para girar
  };
}

/** De un punto de la ventana al mundo 3D, que tiene el centro en el medio. */
const toWorld = ({ x, y }: { x: number; y: number }) =>
  new Vector3(x - innerWidth / 2, innerHeight / 2 - y, 0);

const radians = (degrees: number) => (degrees * Math.PI) / 180;
