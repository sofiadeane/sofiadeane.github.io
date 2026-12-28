// El cartelito con el dato de cada marca, con el mouse o con el teclado. `data-tip` trae
// "valor|aclaración".
import { find } from "./facts";

const tip = find<HTMLElement>("[data-tooltip]");
let owner: HTMLElement | null = null;

function show(target: EventTarget | null) {
  owner = target instanceof Element ? target.closest<HTMLElement>("[data-tip]") : null;
  tip.classList.toggle("shown", Boolean(owner));
  if (!owner) return;

  const [value, detail] = owner.dataset.tip!.split("|");
  const strong = document.createElement("strong");
  strong.textContent = value;
  tip.replaceChildren(strong, detail);

  // Arriba de la marca y centrado, sin salirse de la pantalla.
  const mark = owner.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = tip;
  const x = Math.min(Math.max(mark.x + mark.width / 2 - width / 2, 8), innerWidth - width - 8);
  const y = mark.top - height - 8 > 0 ? mark.top - height - 8 : mark.bottom + 8;
  tip.style.translate = `${x}px ${y}px`;
}

document.addEventListener("pointerover", ({ target }) => show(target));
document.addEventListener("focusin", ({ target }) => {
  if (target instanceof Element && target.matches(":focus-visible")) show(target);
});
document.addEventListener("focusout", () => show(null));
// Al llegar con el teclado la página puede desplazarse: el cartelito sigue a su marca.
addEventListener("scroll", () => owner && show(owner), { passive: true });
document.addEventListener("keydown", ({ key }) => {
  if (key === "Escape") show(null);
});

/** Actualiza el cartelito si el dato cambió mientras estaba a la vista. */
export const refreshTooltip = () => owner?.isConnected && show(owner);
