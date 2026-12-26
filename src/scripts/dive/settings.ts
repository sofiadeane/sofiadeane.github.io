// Los valores que cambian el carácter de la zambullida. Para probarlos con
// sliders: `npm run dev` y abrir /unica/?ajustes

export const settings = {
  height: 74, // alto de la segunda pantalla, en % de la ventana
  sway: 4, // vaivén del agua cuando nadie la toca, en píxeles
  swaySpeed: 2, // velocidad de ese vaivén
  impact: 3, // fuerza con la que el pez empuja el agua
  splash: 1.5, // fuerza de las gotas
  drops: 0.25, // cantidad de gotas: con 1, salta una en cada cuadro
  touch: 0.7, // olas que hace el puntero
  friction: 0.935, // impulso que conserva cada ola: con menos, se calma antes
  jump: 0.6, // altura del salto, en partes de la ventana
};
