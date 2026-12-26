// Convierte el dibujo plano del pez en una figura 3D que nada.
//
// Nadie la modeló ni la animó cuadro por cuadro:
//   1. Se lee cada parte del SVG y se le da espesor, como una galletita.
//   2. En cada cuadro, una onda recorre el cuerpo de la cabeza a la cola.
import {
  Color,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  type BufferGeometry,
} from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { TessellateModifier } from "three/addons/modifiers/TessellateModifier.js";

// Medidas del dibujo, en las unidades del SVG.
export const WIDTH = 180.49;
export const HEIGHT = 78.14;

// Espesor de cada parte. La que va encima de otra es más gruesa, así sobresale.
const THICKNESS: Record<string, number> = { s: 14, d: 16, tail: 10, m: 18, pattern: 21, eye: 18 };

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
}

/** `ink` reemplaza al negro del dibujo, para cuando el fondo también es negro. */
export async function loadFish(url: string, ink = "#000000"): Promise<Fish> {
  const drawing = await new SVGLoader().loadAsync(url);
  // Parte los triángulos grandes: con más puntos, el cuerpo se curva suave.
  const subdivide = new TessellateModifier(12, 9);
  const material = new MeshBasicMaterial({ vertexColors: true, side: DoubleSide });
  const body = new Group();
  const parts: Part[] = [];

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
      body.add(new Mesh(geometry, material));
      parts.push({ geometry, rest: Float32Array.from(geometry.attributes.position.array) });
    }
  }

  body.scale.y = -1; // en un SVG, el eje vertical apunta hacia abajo
  return { body, swim: (time) => swim(parts, time) };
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
