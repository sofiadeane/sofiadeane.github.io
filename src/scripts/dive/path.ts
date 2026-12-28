// Un camino para el pez. Se recorre según la altura de la página que se está leyendo.

export interface Path {
  start: number; // a qué altura de lectura empieza y a cuál termina, en píxeles
  end: number;
  find: (depth: number) => Place;
}

/** Dónde está el pez a esa altura de lectura y hacia dónde va. */
export interface Place {
  x: number;
  y: number;
  dx: number; // cuánto avanza por cada píxel que se baja
  dy: number;
  fall: number; // 1 si la nariz sigue al camino; baja a 0 al llegar al nido: se endereza
}

export const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));
