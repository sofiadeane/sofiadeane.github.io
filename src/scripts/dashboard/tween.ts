// Lleva una lista de números de donde está hasta donde tiene que ir, de a poco. Si cambia
// el destino a mitad de camino, sigue desde donde quedó.

const wantsStillness = matchMedia("(prefers-reduced-motion: reduce)");
const DURATION = 700;

export function tween(start: number[], draw: (values: number[]) => void) {
  let now = start;
  let frame = 0;
  return (target: number[]) => {
    cancelAnimationFrame(frame);
    // De una raya no se puede partir: esa cifra aparece directo.
    const from = now.map((value, i) => (Number.isNaN(value) ? target[i] : value));
    const began = performance.now();
    const step = (time: number) => {
      const spent = wantsStillness.matches ? 1 : Math.min(Math.max(time - began, 0) / DURATION, 1);
      const eased = 1 - (1 - spent) ** 4; // arranca rápido y frena suave
      now = target.map((value, i) => from[i] + (value - from[i]) * eased);
      draw(now);
      if (spent < 1) frame = requestAnimationFrame(step);
    };
    step(began);
  };
}
