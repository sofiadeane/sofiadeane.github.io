// Pone en marcha la animación de una página, con su botón de pausa.

type SetMoving = (moving: boolean) => void;

export const find = <T extends HTMLElement>(name: string) =>
  document.querySelector<T>(`[data-${name}]`)!;

/** Si la persona pidió menos movimiento, no descarga nada y queda el dibujo quieto. */
export async function bringToLife(start: () => Promise<SetMoving>): Promise<void> {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  try {
    const setMoving = await start();
    document.documentElement.classList.add("is-alive");
    addPause(setMoving);
  } catch (error) {
    console.warn("El pez queda quieto:", error);
  }
}

function addPause(setMoving: SetMoving): void {
  const button = find("pause");
  let moving = true;

  button.hidden = false;
  button.addEventListener("click", () => {
    moving = !moving;
    setMoving(moving);
    button.classList.toggle("is-paused", !moving);
    button.ariaLabel = (moving ? button.dataset.pause : button.dataset.resume)!;
  });
}
