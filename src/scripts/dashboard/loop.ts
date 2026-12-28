// Lo que se dibuja cuadro por cuadro en el tablero trabaja solo mientras está a la vista.

/** Llama a `draw` en cada cuadro con los segundos que pasaron desde el anterior. */
export function whileSeen(element: Element, draw: (seconds: number) => void): void {
  let frame = 0;
  let lastTime = 0;

  function step(time: number): void {
    frame = requestAnimationFrame(step);
    const seconds = Math.min((time - lastTime) / 1000, 0.1); // al volver no pega un salto
    lastTime = time;
    draw(seconds);
  }

  new IntersectionObserver(([{ isIntersecting }]) => {
    cancelAnimationFrame(frame);
    if (isIntersecting) frame = requestAnimationFrame(step);
  }).observe(element);
}
