// El panel de ajustes: un slider por cada valor de settings.ts. Es una
// herramienta de trabajo: no forma parte del sitio publicado.
import GUI from "three/examples/jsm/libs/lil-gui.module.min.js";
import { settings } from "./settings";

export function openPanel(depths: HTMLElement): void {
  const panel = new GUI({ title: "Ajustes de la zambullida" });

  panel
    .add(settings, "height", 40, 110, 1)
    .name("Alto de la sección (%)")
    .onChange((height: number) => {
      depths.style.minHeight = `${height}svh`;
      dispatchEvent(new Event("resize")); // la animación vuelve a medir la página
    });
  panel.add(settings, "sway", 0, 12, 0.5).name("Vaivén del agua");
  panel.add(settings, "swaySpeed", 0, 2, 0.1).name("Velocidad del vaivén");
  panel.add(settings, "impact", 0, 3, 0.1).name("Ola del pez");
  panel.add(settings, "splash", 0, 1.5, 0.1).name("Fuerza de las gotas");
  panel.add(settings, "drops", 0, 1, 0.05).name("Cantidad de gotas");
  panel.add(settings, "touch", 0, 1.5, 0.1).name("Olas del mouse");
  panel.add(settings, "friction", 0.9, 0.995, 0.005).name("Cuánto duran las olas");
  panel.add(settings, "jump", 0, 0.6, 0.05).name("Altura del salto");

  const actions = {
    reset: () => panel.reset(),
    copy: () => navigator.clipboard.writeText(JSON.stringify(settings, null, 2)),
  };
  panel.add(actions, "reset").name("Volver a los valores originales");
  panel.add(actions, "copy").name("Copiar valores");
}
