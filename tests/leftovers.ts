// Al lado de las capturas, los puntos que no entran quedan en una segunda columna que no se ve.
import type { Page } from "@playwright/test";

/** Saca los puntos que no se ven, para probar solo lo que ve una persona. */
export function removeLeftovers(page: Page) {
  return page.evaluate(() => {
    for (const summary of document.querySelectorAll(".summary.limited")) {
      const end = summary.getBoundingClientRect().right;
      const leftovers = [...summary.querySelectorAll("li, dl")].filter(
        (element) => element.getBoundingClientRect().left >= end,
      );
      for (const element of leftovers) element.remove();
    }
  });
}
