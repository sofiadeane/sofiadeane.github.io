// La zambullida: junta al pez con el líquido.
//
// El avance lo marca quien baja por la página. Al bajar, el líquido sube, el pez
// salta y se hunde; al subir, vuelve a salir. No hay tiempos fijos.
import { Group, Quaternion, Vector3 } from "three";
import { HEIGHT, loadFish, WIDTH } from "./fish";
import { createLiquid } from "./liquid";
import { poseTowards } from "./pose";
import { settings } from "./settings";
import { createStage } from "./stage";

const DIVE_END = 0.85; // el pez termina de hundirse al 85 % del recorrido
const NOSE_UP = 0.4; // inclinación al saltar, en radianes
const NOSE_DOWN = 1.45; // inclinación al caer
const STRAIGHT = new Quaternion(); // sin girar: la nariz a la derecha

interface Stage {
  swimmer: HTMLCanvasElement;
  liquid: HTMLCanvasElement;
  drawing: HTMLImageElement;
  depths: HTMLElement;
  binary: HTMLElement;
}

/** Pone todo en marcha. Devuelve una función para pausar o seguir. */
export async function startDive({ swimmer, liquid: canvas, drawing, depths, binary }: Stage) {
  const fish = await loadFish(drawing.src);
  const liquid = createLiquid(canvas, canvas.dataset.code!);
  fish.body.rotation.set(0.12, -0.35, 0); // apenas de costado, para que se note el volumen
  const watcher = new Group().add(fish.body); // mira al puntero
  const diver = new Group().add(watcher); // salta y cae
  const stage = createStage(swimmer, draw);
  stage.scene.add(diver);
  let pointer: { x: number; y: number } | null = null; // null si no hay mouse en la página
  let facing = 1; // 1 si mira a la derecha, -1 si mira a la izquierda
  let gaze = STRAIGHT; // la última postura hacia el puntero

  let home = { x: 0, y: 0, length: 0, height: 1 }; // el lugar del pez en la primera pantalla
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
    seaLevel = depths.getBoundingClientRect().top + scrollY;
    travel = Math.max(1, seaLevel + depths.offsetHeight - innerHeight);
    diver.scale.setScalar(home.length / WIDTH);
    stage.paint();
  }

  function draw(time: number, delta: number): void {
    const surface = depths.getBoundingClientRect().top;
    const progress = clamp((seaLevel - surface) / travel / DIVE_END);

    // 1. Dónde va el pez, según cuánto se bajó.
    const x = home.x + progress * innerWidth * 0.08;
    const submerged = surface + home.length * 0.7;
    const y =
      mix(home.y, submerged, smooth(0.35, 1, progress)) -
      Math.sin(progress * Math.PI) * innerHeight * settings.jump +
      Math.sin(time * 1.3) * home.length * 0.015;
    const tiltDown =
      Math.sin(clamp(progress / 0.5) * Math.PI) * NOSE_UP - smooth(0.25, 0.7, progress) * NOSE_DOWN;

    // Al subir se da vuelta y hace el mismo camino de frente, no marcha atrás.
    if (progress !== lastProgress) way = Math.sign(progress - lastProgress);
    lastProgress = progress;
    heading += (way - heading) * (1 - Math.exp(-7 * delta));
    const tilt = tiltDown * heading;

    diver.position.set(x - innerWidth / 2, innerHeight / 2 - y, 0);
    diver.rotation.z = tilt;

    // 2. El cuerpo nada y sigue al puntero en todas las direcciones. Al zambullirse
    //    deja de mirarlo: ahí manda el salto.
    fish.swim(time);
    const attention = 1 - smooth(0, 0.25, progress);
    const target = STRAIGHT.clone().slerp(lookFrom(x, y), attention);
    watcher.quaternion.slerp(target, 1 - Math.exp(-5 * delta));
    watcher.scale.setScalar(fitHeight());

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

    // 4. El líquido se dibuja encima: lo que queda debajo no se ve.
    liquid.step(delta, surface);
    liquid.draw(surface);
  }

  /** La postura para mirar al puntero desde ese lugar. Sin mouse, mira derecho. */
  function lookFrom(x: number, y: number): Quaternion {
    if (!pointer) return STRAIGHT;
    const toX = pointer.x - x;
    const toY = y - pointer.y;
    // Muy cerca, cualquier temblor del mouse lo haría dar vueltas: sigue como estaba.
    if (Math.hypot(toX, toY) < home.length * 0.15) return gaze;
    if (Math.abs(toX) > home.length * 0.1) facing = Math.sign(toX);
    gaze = poseTowards(toX, toY, facing);
    return gaze;
  }

  /** Cuanto más vertical está, más se achica: así nunca tapa el título. */
  function fitHeight(): number {
    const steepness = Math.abs(new Vector3(1, 0, 0).applyQuaternion(watcher.quaternion).y);
    const height = home.length * mix(HEIGHT / WIDTH, 1, steepness);
    return Math.min(1, home.height / height);
  }

  let moving = true;
  function setMoving(value: boolean): void {
    moving = value;
    stage.setMoving(moving);
  }

  addEventListener("pointermove", ({ clientX, clientY, movementY, pointerType }) => {
    // Un dedo en la pantalla está bajando la página, no llamando al pez.
    if (pointerType !== "touch") pointer = { x: clientX, y: clientY };
    // Pasar el puntero por el líquido también hace olas.
    const isTouching = clientY > depths.getBoundingClientRect().top;
    const force = clamp(movementY / 20, -1) * settings.touch;
    if (moving && isTouching) liquid.push(clientX, 48, force);
  });
  document.documentElement.addEventListener("pointerleave", () => (pointer = null));
  // En pausa no hay animación, pero la página se sigue pudiendo recorrer.
  addEventListener("scroll", () => !moving && stage.paint(), { passive: true });
  addEventListener("resize", resize);

  await document.fonts.ready; // la letra cambia el alto del título y, con eso, el lugar del pez
  resize();
  setMoving(true);
  return setMoving;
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

const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

/** Pasa de 0 a 1 entre `start` y `end`, arrancando y frenando suave. */
function smooth(start: number, end: number, value: number): number {
  const amount = clamp((value - start) / (end - start));
  return amount * amount * (3 - 2 * amount);
}
