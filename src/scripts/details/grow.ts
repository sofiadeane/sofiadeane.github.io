// Lo que se abre crece desde el lugar que se tocó, y al cerrarse vuelve a él. Así se
// entiende de dónde salió cada cosa.

const wantsStillness = matchMedia("(prefers-reduced-motion: reduce)");

/** Un recorte que deja ver solo el rectángulo, medido desde los bordes del elemento. */
function cropTo(element: Element, spot: DOMRect) {
  const area = element.getBoundingClientRect();
  const sides = [
    spot.top - area.top,
    area.right - spot.right,
    area.bottom - spot.bottom,
    spot.left - area.left,
  ];
  return `inset(${sides.map((side) => `${Math.max(side, 0)}px`).join(" ")})`;
}

function animate(element: Element, from: string, to: string) {
  if (wantsStillness.matches) return Promise.resolve();
  return element
    .animate({ clipPath: [from, to] }, { duration: 380, easing: "cubic-bezier(0.6, 0, 0.2, 1)" })
    .finished.then(() => {});
}

const WHOLE = "inset(0px)";
export const growFrom = (element: Element, spot: DOMRect) =>
  animate(element, cropTo(element, spot), WHOLE);
export const shrinkTo = (element: Element, spot: DOMRect) =>
  animate(element, WHOLE, cropTo(element, spot));
