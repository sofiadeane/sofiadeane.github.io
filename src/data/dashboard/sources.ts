// De dónde salen los datos del tablero. Para sumar un proyecto, se agrega a la lista.

export interface Source {
  id: string; // el mismo que en projects.ts, si el proyecto está en esa página
  name: string;
  repo: string; // donde están los pull requests y las revisiones
  code?: string; // donde se leen los commits, si no es el mismo repositorio
}

export const user = "sofiadeane";

/** Los nombres con los que Sofía firmó commits, según la computadora que usaba. */
export const authorNames = ["sofiadeane", "Sofía Deane", "SofÃ­a Deane", "sdeane", "sofi"];

export const sources: Source[] = [
  { id: "donatrack", name: "DonaTrack", repo: "tsorren/DonaTrack-TP-DDS" },
  {
    id: "codigo-a-voluntad",
    name: "Código a Voluntad",
    repo: "FMartineezz/Tp-dds-CodigoAVoluntad",
    code: "sofiadeane/Tp-dds-CodigoAVoluntad", // su fork: ahí están todas las entregas en main
  },
  {
    id: "red-por-la-infancia",
    name: "Rediseño Red por la Infancia",
    repo: "sofiadeane/redesign-Red-por-la-Infancia",
  },
  { id: "am2", name: "Guía de estudio de AM2", repo: "sofiadeane/AM2-ApuntesInteractivos" },
  { id: "utn-ba-helper", name: "UTN.BA Helper", repo: "pablomatiasgomez/utn.ba-helper" },
];

/** Repositorios públicos de otras personas que suman en "Otros públicos". Los propios se buscan solos. */
export const otherRepos = ["tsorren/dds-tp-carrito-de-compras"];
export const others = { id: "otros", name: "Otros públicos" };
