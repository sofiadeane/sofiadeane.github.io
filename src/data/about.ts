// Quién es Sofía: la presentación, el recorrido y la formación. Las tres skins leen de acá.

import type { Area, AreaId } from "./areas";

interface Stage {
  from: string;
  to: string;
  role: string;
  place: string;
  what: string;
  areas?: AreaId[]; // en qué páginas por área aparece
}

export interface Study {
  name: string;
  place?: string;
  when?: string;
  what?: string;
  areas?: AreaId[];
}

/** La página "Sobre mí", que existe en cada skin: /moderna/sobre-mi/ */
export const aboutPage = {
  path: "sobre-mi/",
  title: "Sobre mí",
  description: "Qué me mueve, cómo llegué a sistemas y mi experiencia.",
};

export const lead = "Me mueve ayudar.";

export const story = [
  "Por eso empecé Bioingeniería. En una materia, Introducción a la Informática, me enamoré de programar y me pasé a Sistemas: encontré otra forma de hacer lo mismo.",
  "Trabajo en la Fundación Red por la Infancia desde 2019. Entré como diseñadora gráfica y hoy coordino proyectos. En el medio también di clases de matemática y fisicoquímica.",
  "Lo que más disfruto es diseñar herramientas que se entienden sin explicación.",
];

/** De lo más reciente a lo más viejo. */
export const stages: Stage[] = [
  {
    from: "2024",
    to: "hoy",
    role: "Coordinadora de proyectos",
    place: "Fundación Red por la Infancia",
    what: "Soy el puente entre las áreas de la fundación y desarrollo. Lidero el rediseño del sitio: documenté 21 problemas, analicé 12 meses de datos de uso y escribí más de 30 historias de usuario.",
  },
  {
    from: "2023",
    to: "2024",
    role: "Profesora de matemática y fisicoquímica",
    place: "Dos colegios",
    what: "Armé un seguimiento en Excel y Power BI. Mostró que una parte del curso venía bajando en las materias STEM, y por eso reforzamos los repasos antes de cada unidad.",
    areas: ["datos"],
  },
  {
    from: "2022",
    to: "2024",
    role: "Coordinadora de comunicación",
    place: "Fundación Red por la Infancia",
    what: "Coordiné la comunicación de la fundación.",
  },
  {
    from: "2019",
    to: "2022",
    role: "Diseñadora gráfica",
    place: "Fundación Red por la Infancia",
    what: "Diseñé piezas gráficas y contenidos digitales.",
    areas: ["ux-ui"],
  },
];

export const studies: Study[] = [
  {
    name: "Ingeniería en Sistemas de Información",
    place: "UTN FRBA",
    when: "Desde 2023, cursando 4.º año",
    areas: ["datos", "full-stack"],
  },
  { name: "Bioingeniería", place: "ITBA", when: "De 2019 a 2022, sin terminar" },
  { name: "Associate Data Analyst in SQL", place: "DataCamp", when: "2025", areas: ["datos"] },
  {
    name: "Inteligencia Artificial y Python",
    place: "IBM y Guayerd",
    when: "2025",
    areas: ["datos"],
  },
  { name: "Google Cybersecurity Professional Certificate", when: "2025", areas: ["full-stack"] },
  { name: "Google UX Design Professional Certificate", when: "En curso", areas: ["ux-ui"] },
  { name: "Inglés C2", place: "Certificado por Cambridge" },
];

/** La experiencia y los estudios de un área, para su página de proyectos. */
export const backgroundIn = ({ id }: Area): Study[] => {
  const jobs = stages.map(({ role, from, to, ...stage }) => ({
    ...stage,
    name: role,
    when: `${from} – ${to}`,
  }));
  return [...jobs, ...studies].filter(({ areas }) => areas?.includes(id));
};
