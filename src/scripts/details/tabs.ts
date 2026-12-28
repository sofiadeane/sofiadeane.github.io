// Las pestañas: una fila de botones que muestra un panel por vez. Se eligen con un clic o
// con las flechas del teclado. Un botón con data-next, adentro de un panel, pasa al
// siguiente.

const panelOf = (tab: Element) => document.getElementById(tab.getAttribute("aria-controls")!)!;

function choose(tab: HTMLElement, tabs: HTMLElement[]) {
  for (const each of tabs) {
    const isChosen = each === tab;
    each.setAttribute("aria-selected", String(isChosen));
    each.tabIndex = isChosen ? 0 : -1;
    panelOf(each).hidden = !isChosen;
  }
}

export function startTabs(list: HTMLElement) {
  const tabs = [...list.querySelectorAll<HTMLElement>("[role=tab]")];

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => choose(tab, tabs));
    panelOf(tab)
      .querySelector("[data-next]")
      ?.addEventListener("click", () => {
        choose(tabs[i + 1], tabs);
        tabs[i + 1].focus({ preventScroll: true });
        list.scrollIntoView({ block: "nearest" });
      });
  });

  list.addEventListener("keydown", ({ key }) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[key];
    if (!step) return;
    const now = tabs.findIndex((tab) => tab.ariaSelected === "true");
    const next = tabs[(now + step + tabs.length) % tabs.length];
    choose(next, tabs);
    next.focus();
  });
}
