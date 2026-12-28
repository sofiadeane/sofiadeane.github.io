// Las áreas en las que Sofía busca trabajo. Cada una tiene su página de proyectos, para
// enlazarla desde el CV que corresponde: /moderna/proyectos/datos/
// Qué entra en cada una se marca en projects.ts y en about.ts, con `areas`.
import { allProjects, projectsPage, type Contribution, type Project } from "./projects";

export type AreaId = "datos" | "full-stack" | "ux-ui";

export interface Area {
  id: AreaId; // también es el final de la dirección
  path: string;
  title: string;
  description: string;
  lead: string; // lo primero que se lee
}

export const areas: Area[] = [
  {
    id: "datos",
    path: `${projectsPage.path}datos/`,
    title: "Datos",
    description: "Mis proyectos, empezando por mi trabajo con datos.",
    lead: "Cada decisión sale de una necesidad real. Para Red por la Infancia, con 12 meses de datos de uso y una entrevista, escribí más de 30 historias de sus distintos públicos. De ahí sale cada sección que creo o cambio de lugar.",
  },
  {
    id: "full-stack",
    path: `${projectsPage.path}full-stack/`,
    title: "Full stack",
    description: "Mis proyectos, empezando por mi trabajo en front y backend.",
    lead: "Hago la pantalla y lo que pasa detrás. En Código a Voluntad armé casi todo el front, sumé endpoints y rehíce las pruebas del backend.",
  },
  {
    id: "ux-ui",
    path: `${projectsPage.path}ux-ui/`,
    title: "UX/UI",
    description: "Mis proyectos, empezando por mi trabajo de investigación y diseño.",
    lead: "Primero entiendo a quién le sirve. Para Red por la Infancia documenté 21 problemas, entrevisté a la directora ejecutiva y comparé otras 18 organizaciones.",
  },
];

/** Lo que hizo Sofía en un proyecto dentro de un área. */
export const contributionsIn = (area: AreaId, project: Project): Contribution[] =>
  project.contributions.filter(({ areas }) => areas?.includes(area));

/** Los proyectos de la página de un área: primero, los que tienen más de esa área. */
export const projectsBy = (area: AreaId): Project[] =>
  allProjects
    .filter(({ onlyIn }) => !onlyIn || onlyIn === area)
    .toSorted((a, b) => contributionsIn(area, b).length - contributionsIn(area, a).length);
