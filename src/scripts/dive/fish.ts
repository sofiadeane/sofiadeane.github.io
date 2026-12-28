// Convierte el dibujo plano del pez en una figura 3D que nada.
//
// Nadie la modeló ni la animó cuadro por cuadro:
//   1. Se lee cada parte del SVG y se le da espesor, como una galletita.
//   2. En cada cuadro, una onda recorre el cuerpo de la cabeza a la cola.
import {
  Box3,
  Color,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  Vector2,
  Vector3,
  type BufferGeometry,
} from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { TessellateModifier } from "three/addons/modifiers/TessellateModifier.js";
import { smooth } from "./math";

// Medidas del dibujo, en las unidades del SVG.
export const WIDTH = 180.49;
export const HEIGHT = 78.14;

// Espesor de cada parte. La que va encima de otra es más gruesa, así sobresale. El ojo es
// fino y queda hundido: si se corre mucho, lo tapa el borde de su hueco, como un párpado.
const THICKNESS: Record<string, number> = { s: 14, d: 16, tail: 10, m: 18, pattern: 21, eye: 4 };

// Puntos salientes del contorno, medidos desde el centro. Alcanzan para saber cuánto
// lugar ocupa el pez al inclinarse, sin recorrer sus miles de puntos.
const OUTLINE = [
  [28, 38], // punta de arriba de la D
  [70, 24], // frente
  [90, -3], // nariz
  [75, -25], // mentón
  [41, -34], // punta de abajo de la D
  [-52, -37], // punta de abajo de la S
  [-81, -29], // cola, abajo
  [-90, 12], // cola, arriba
  [-65, 27], // curva de la S
];

const PERSPECTIVE = 1.08; // cuánto agranda la cámara lo que está más cerca
const EYE_REACH = 5; // cuánto se corre el ojo dentro de su hueco

// La boca es un corte en la D. Se abre girando lo que está cerca alrededor de la comisura:
// mucho la mandíbula de abajo, apenas la de arriba. En las unidades del SVG y en radianes.
const MOUTH = {
  x: 147.5, // la comisura
  y: 55.5,
  line: 0.12, // inclinación de la boca cerrada
  length: 23, // de la comisura al borde
  gap: 5, // cuánto se ve de la boca entre la comisura y lo que muerde
  lower: { turn: 0.72, reach: 2 }, // cuánto gira y hasta qué ángulo se estira la mejilla
  upper: { turn: -0.14, reach: 0.9 },
};

/**
 * Dónde queda el centro de lo que muerde, medido desde el centro del pez: en el medio de la
 * boca abierta, cerca de la comisura. No tapa la mejilla, así se nota que lo está mordiendo.
 */
export function findBite(radius: number) {
  const { x, y } = lip(1).multiplyScalar((radius + MOUTH.gap) / MOUTH.length);
  return { x: MOUTH.x + x - WIDTH / 2, y: MOUTH.y + y - HEIGHT / 2 };
}

const SWIM = {
  speed: 3.2,
  waves: 1.1, // cuántas ondas entran en el cuerpo
  head: 1.5, // cuánto se mueve la cabeza
  tail: 17, // cuánto se mueve la cola
};

/** Una parte del pez, con la posición que tenía cada punto antes de moverse. */
interface Part {
  geometry: BufferGeometry;
  rest: Float32Array;
}

export interface Fish {
  body: Group;
  swim: (time: number) => void;
  look: (target: Vector3 | null, amount: number) => void;
  bite: (open: number) => void; // 0 es cerrada y 1, abierta
  mouth: () => Vector3[]; // la comisura y el medio entre los labios, en el mundo 3D
}

/** Cuánto sube el pez por encima de su centro con esa inclinación, si midiera 1 de largo. */
export function topAt(angle: number): number {
  const heights = OUTLINE.map(([x, y]) => x * Math.sin(angle) + y * Math.cos(angle));
  return (Math.max(...heights) / WIDTH) * PERSPECTIVE;
}

/** `ink` reemplaza al negro del dibujo, para cuando el fondo también es negro. */
export async function loadFish(url: string, ink = "#000000"): Promise<Fish> {
  const drawing = await new SVGLoader().loadAsync(url);
  // Parte los triángulos grandes: con más puntos, el cuerpo se curva suave.
  const subdivide = new TessellateModifier(12, 9);
  const material = new MeshBasicMaterial({ vertexColors: true, side: DoubleSide });
  const body = new Group();
  const parts: Part[] = [];
  const eye = new Group(); // aparte, para que se mueva solo
  let face: Part; // la D
  let openness = 0;

  for (const path of drawing.paths) {
    const { id } = path.userData!.node as SVGElement;
    const depth = THICKNESS[id];
    // Las letras son grandes y piden curvas suaves; las líneas de la M son finitas.
    const curveSegments = id === "pattern" ? 5 : 24;

    for (const shape of path.toShapes()) {
      const extruded = new ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments });
      extruded.translate(-WIDTH / 2, -HEIGHT / 2, -depth / 2);
      const geometry = subdivide.modify(extruded);

      paint(geometry, path.color.getHex() === 0 ? new Color(ink) : path.color);
      (id === "eye" ? eye : body).add(new Mesh(geometry, material));
      const part = { geometry, rest: Float32Array.from(geometry.attributes.position.array) };
      parts.push(part);
      if (id === "d") face = part;
    }
  }

  const socket = new Box3().setFromObject(eye).getCenter(new Vector3());
  body.add(eye);
  body.scale.y = -1; // en un SVG, el eje vertical apunta hacia abajo

  /** Mueve el ojo hacia ese punto, de a poco. Sin punto, vuelve al centro. */
  function look(target: Vector3 | null, amount: number): void {
    const gaze = target ? body.worldToLocal(target.clone()).sub(socket).setZ(0) : new Vector3();
    eye.position.lerp(gaze.clampLength(0, EYE_REACH), amount);
  }

  function bite(open: number): void {
    if (open === openness) return;
    openness = open;
    const { position } = face.geometry.attributes;
    for (let i = 0; i < face.rest.length; i += 3) {
      const [x, y] = [face.rest[i] + WIDTH / 2, face.rest[i + 1] + HEIGHT / 2];
      const moved = openMouth(x, y, open);
      position.array[i] = moved.x - WIDTH / 2;
      position.array[i + 1] = moved.y - HEIGHT / 2;
    }
    position.needsUpdate = true;
  }

  function mouth(): Vector3[] {
    return [new Vector2(), lip(openness)].map(({ x, y }) => {
      const front = THICKNESS.d / 2; // la cara que se ve
      const point = [MOUTH.x + x - WIDTH / 2, MOUTH.y + y - HEIGHT / 2, front] as const;
      return body.localToWorld(new Vector3(...point));
    });
  }

  return { body, swim: (time) => swim(parts, time), look, bite, mouth };
}

/** Desde la comisura, hacia dónde queda el medio entre los dos labios. */
function lip(open: number): Vector2 {
  const angle = MOUTH.line + ((MOUTH.lower.turn + MOUTH.upper.turn) / 2) * open;
  return new Vector2(Math.cos(angle), Math.sin(angle)).multiplyScalar(MOUTH.length);
}

/** A dónde va un punto de la D con la boca así de abierta. Cuanto más lejos, menos gira. */
function openMouth(x: number, y: number, open: number): Vector2 {
  const point = new Vector2(x - MOUTH.x, y - MOUTH.y);
  const angle = Math.atan2(point.y, point.x) - MOUTH.line; // positivo si está debajo
  const { turn, reach } = angle > 0 ? MOUTH.lower : MOUTH.upper;
  const share = 1 - smooth(0, reach, Math.abs(angle));
  return point.rotateAround(new Vector2(), turn * share * open).add(new Vector2(MOUTH.x, MOUTH.y));
}

/** Pinta las caras con el color del dibujo y el canto en otro tono: así se nota el volumen. */
function paint(geometry: BufferGeometry, face: Color): void {
  const isBlack = face.getHex() === 0x000000;
  const edge = isBlack ? new Color("#4a4a45") : face.clone().multiplyScalar(0.35);
  const { normal } = geometry.attributes;
  const colors: number[] = [];

  for (let i = 0; i < normal.count; i++) {
    const isFace = Math.abs(normal.getZ(i)) > 0.5; // mira hacia adelante o hacia atrás
    colors.push(...(isFace ? face : edge).toArray());
  }
  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
}

function swim(parts: Part[], time: number): void {
  for (const { geometry, rest } of parts) {
    const position = geometry.attributes.position;

    // Los puntos vienen en fila: x, y, z, x, y, z… Solo se mueve la z, la profundidad.
    for (let x = 0, z = 2; x < rest.length; x += 3, z += 3) {
      const towardsTail = 0.5 - rest[x] / WIDTH; // 0 en la cabeza, 1 en la cola
      const reach = SWIM.head + SWIM.tail * towardsTail ** 2;
      const wave = Math.sin(time * SWIM.speed - towardsTail * SWIM.waves * Math.PI * 2);
      position.array[z] = rest[z] + wave * reach;
    }
    position.needsUpdate = true;
  }
}
