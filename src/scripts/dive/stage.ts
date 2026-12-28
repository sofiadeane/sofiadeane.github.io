// El escenario del pez: un lienzo que ocupa la ventana, la cámara y el reloj.
// En este mundo 3D, una unidad mide un píxel y el centro es el de la ventana.
import { PerspectiveCamera, Scene, Timer, WebGLRenderer, type Object3D, type Vector3 } from "three";

type Act = (time: number, delta: number) => void;

export type Stage = ReturnType<typeof createStage>;

export function createStage(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(30);
  const timer = new Timer();
  const acts: Act[] = [];
  const finishes: (() => void)[] = [];
  let moving = false;

  /** Suma un pez y lo que hace en cada cuadro. `finish` corre con el cuadro ya dibujado. */
  function add(actor: Object3D, act: Act, finish?: () => void): void {
    scene.add(actor);
    acts.push(act);
    if (finish) finishes.push(finish);
  }

  /** En qué lugar de la ventana se ve un punto del mundo 3D. */
  function locate(point: Vector3) {
    const { x, y } = point.clone().project(camera);
    return { x: ((1 + x) / 2) * innerWidth, y: ((1 - y) / 2) * innerHeight };
  }

  /** Adapta el lienzo al tamaño de la ventana. */
  function fit(): void {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.position.z = innerHeight / 2 / Math.tan((camera.fov * Math.PI) / 360);
    camera.near = camera.position.z / 4;
    camera.far = camera.position.z * 2;
    camera.updateProjectionMatrix();
  }

  /** Dibuja un cuadro. Sin tiempo transcurrido, queda la misma pose. */
  function paint(delta = 0): void {
    for (const act of acts) act(timer.getElapsed(), delta);
    renderer.render(scene, camera);
    for (const finish of finishes) finish();
  }

  function setMoving(value: boolean): void {
    moving = value;
    timer.setTimescale(moving ? 1 : 0);
    renderer.setAnimationLoop(moving ? tick : null);
  }

  function tick(now: number): void {
    timer.update(now);
    paint(timer.getDelta());
  }

  // En pausa no hay animación, pero la página se sigue pudiendo recorrer.
  addEventListener("scroll", () => !moving && paint(), { passive: true });

  return { canvas, add, locate, fit, paint, setMoving, isMoving: () => moving };
}
