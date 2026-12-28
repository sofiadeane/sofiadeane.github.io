// El mapa de paquetes: al pasar por uno se marcan sus conexiones y se apagan las demás.

export function startMap(map: HTMLElement) {
  const buttons = [...map.querySelectorAll<HTMLElement>("[data-package]")];
  const lines = [...map.querySelectorAll<SVGElement>("[data-from]")];

  function mark(id?: string) {
    const near = new Set([id]);
    for (const line of lines) {
      const { from, to } = line.dataset;
      const isNear = from === id || to === id;
      line.classList.toggle("is-near", isNear);
      if (isNear) near.add(from).add(to);
    }
    for (const button of buttons) {
      button.classList.toggle("is-near", near.has(button.dataset.package));
    }
    map.classList.toggle("has-choice", id !== undefined);
  }

  const markFrom = ({ target }: Event) =>
    mark((target as Element).closest<HTMLElement>("[data-package]")?.dataset.package);
  map.addEventListener("pointerover", markFrom);
  map.addEventListener("focusin", markFrom);
  map.addEventListener("pointerleave", () => mark());
  map.addEventListener("focusout", () => mark());
}
