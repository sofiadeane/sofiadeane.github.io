// Los proyectos del portfolio. Las tres skins leen de acá.
// Para sumar uno, se agrega a la lista: el orden se calcula solo.

import type { AreaId } from "./areas";

export interface Link {
  label: string;
  href: string;
}

export interface ProjectImage {
  file: string; // nombre del archivo en src/assets/projects/
  alt: string;
  caption: string;
  isCover?: boolean; // la que representa al proyecto; si ninguna lo dice, la primera
}

export interface Contribution {
  text: string;
  areas?: AreaId[]; // en qué páginas por área se destaca
  evidence?: Link[];
}

export interface Project {
  id: string; // para enlazarlo: /moderna/proyectos/#donatrack
  name: string;
  area: string;
  isOpen: boolean; // sigue en curso o en revisión
  updated: string; // último avance, en formato AAAA-MM-DD
  problem: string;
  contributionsTitle: string;
  contributions: Contribution[];
  context: string;
  technologies: string[];
  links: Link[];
  images: ProjectImage[]; // una o dos; ninguna solo si va con onlyIn
  onlyIn?: AreaId; // sale solo en la página de esa área
}

/** La página de proyectos, que existe en cada skin: /moderna/proyectos/ */
export const projectsPage = {
  path: "proyectos/",
  title: "Proyectos",
  description: "Qué problema resuelve cada proyecto y qué hice en cada uno.",
};

/** La página con el detalle de un proyecto: /moderna/proyectos/donatrack/ */
export const detailPath = (id: string) => `${projectsPage.path}${id}/`;

/** Enlace a un pull request o a un cambio de un repositorio de GitHub. */
export const pullRequest = (repo: string, number: number): Link => ({
  label: `PR ${number}`,
  href: `https://github.com/${repo}/pull/${number}`,
});
export const commit = (repo: string, id: string): Link => ({
  label: `Cambio ${id}`,
  href: `https://github.com/${repo}/commit/${id}`,
});

export const helper = "pablomatiasgomez/utn.ba-helper";
export const donaTrack = "tsorren/DonaTrack-TP-DDS";
export const codigo = "FMartineezz/Tp-dds-CodigoAVoluntad";
export const am2 = "sofiadeane/AM2-ApuntesInteractivos";
export const redesign = "https://sofiadeane.github.io/redesign-Red-por-la-Infancia/";

const unordered: Project[] = [
  {
    id: "seguimiento-de-estudiantes",
    name: "Seguimiento de estudiantes y tablero en Power BI",
    area: "Datos",
    onlyIn: "datos",
    isOpen: true,
    updated: "2026-12-27",
    problem:
      "En un aula es difícil ver a tiempo quién necesita ayuda. El seguimiento lo muestra con datos.",
    contributionsTitle: "Qué hice",
    contributions: [
      {
        text: "Un seguimiento del rendimiento en Excel y Power BI, para detectar dificultades a tiempo.",
        areas: ["datos"],
      },
      {
        text: "Con esos datos vi que el rendimiento de una parte del curso venía bajando en las materias STEM. Por eso le dimos más lugar al repaso de temas anteriores antes de empezar cada unidad.",
        areas: ["datos"],
      },
      {
        text: "En curso: anonimizar los datos del tablero para poder publicarlo.",
        areas: ["datos"],
      },
    ],
    context: "Trabajo como profesora de matemática en un colegio, 2024.",
    technologies: ["Excel", "Power BI"],
    links: [],
    images: [],
  },
  {
    id: "utn-ba-helper",
    name: "UTN.BA Helper",
    area: "Código abierto",
    isOpen: true,
    updated: "2026-12-25",
    problem:
      "Planificar la carrera en la UTN obliga a cruzar a mano el plan, las correlativas y lo aprobado.",
    contributionsTitle: "Algunas de mis contribuciones",
    contributions: [
      {
        text: "Un planificador para elegir cuándo cursar cada materia y ver cómo queda la carrera.",
        areas: ["full-stack", "ux-ui"],
        evidence: [pullRequest(helper, 125)],
      },
      {
        text: "Avisos de lo que falta para cursar una materia y de cuáles atrasarían el título.",
        areas: ["full-stack"],
        evidence: [pullRequest(helper, 125)],
      },
      {
        text: "Las correlativas a la vista en cada materia, en lugar de escondidas.",
        areas: ["ux-ui"],
        evidence: [pullRequest(helper, 122)],
      },
      {
        text: "Lo que falta para el título intermedio y las certificaciones.",
        areas: ["full-stack"],
        evidence: [pullRequest(helper, 123)],
      },
      {
        text: "El plan para descargar en PDF, imagen o Excel, sin sumar dependencias.",
        areas: ["full-stack"],
        evidence: [pullRequest(helper, 124)],
      },
      {
        text: "Privacidad: lo planificado queda en el navegador y los archivos no llevan nombre ni legajo.",
        evidence: [pullRequest(helper, 124), pullRequest(helper, 125)],
      },
    ],
    context:
      "Aporte individual a una extensión de Chrome de código abierto con 10.000 usuarios, hecha y mantenida por estudiantes que la usan. Mis cuatro cambios esperan revisión.",
    technologies: ["JavaScript", "Extensiones de Chrome"],
    links: [{ label: "Código", href: `https://github.com/${helper}` }],
    images: [
      {
        file: "utn-ba-helper-antes.png",
        alt: "Las materias en columnas por nivel, cada una con su código y su estado.",
        caption: "Antes: las materias por nivel, solo para mirar.",
      },
      {
        file: "utn-ba-helper-despues.png",
        alt: "Las materias en columnas por año. El puntero arrastra Legislación de 2027 al segundo cuatrimestre de 2028.",
        caption:
          "Después: cada materia se arrastra al año en que se va a cursar. Es el prototipo, con una carrera inventada.",
        isCover: true,
      },
    ],
  },
  {
    id: "red-por-la-infancia",
    name: "Rediseño Red por la Infancia",
    area: "UX/UI",
    isOpen: true,
    updated: "2026-12-03",
    problem:
      "El sitio de la fundación no acompaña a quien llega desde el celular o necesita ayuda urgente. Solo el 4 % llega a la página “Necesito ayuda”.",
    contributionsTitle: "Qué hice",
    contributions: [
      { text: "Una auditoría del sitio, con 21 problemas documentados.", areas: ["ux-ui"] },
      { text: "El análisis de 12 meses de Google Analytics.", areas: ["datos", "ux-ui"] },
      {
        text: "Una entrevista con la directora ejecutiva, que sumó dos públicos nuevos.",
        areas: ["ux-ui"],
      },
      { text: "La comparación con otras 18 organizaciones.", areas: ["ux-ui"] },
      {
        text: "Más de 30 historias de usuario. De ahí salen las secciones nuevas y las que cambian de lugar: ayuda fija en todas las pantallas, primero el celular y una entrada para cada público.",
        areas: ["datos", "ux-ui"],
      },
      { text: "El sitio que cuenta el proceso, programado sin frameworks.", areas: ["full-stack"] },
    ],
    context: "Trabajo individual para la fundación. Prototipo en curso, etapa 4 de 5.",
    technologies: ["Figma", "Google Analytics", "HTML", "CSS", "JavaScript"],
    links: [
      { label: "Caso de estudio", href: redesign },
      { label: "Proceso", href: `${redesign}proceso.html` },
    ],
    images: [
      {
        file: "red-por-la-infancia-antes.png",
        alt: "Portada con un título, dos párrafos largos y una foto. El botón Quiero Colaborar queda cortado.",
        caption: "Antes: la portada actual.",
      },
      {
        file: "red-por-la-infancia-despues.png",
        alt: "Portada con una foto a todo el ancho, un título, un párrafo corto y el menú “Yo soy…”.",
        caption: "Después: el concepto de la portada nueva.",
        isCover: true,
      },
    ],
  },
  {
    id: "donatrack",
    name: "DonaTrack",
    area: "Backend, datos y diseño",
    isOpen: false,
    updated: "2026-12-20",
    problem:
      "Quien dona no sabe si su donación llegó, y a las organizaciones les cuesta seguirla. DonaTrack registra el recorrido completo.",
    contributionsTitle: "Algunas de mis contribuciones",
    contributions: [
      {
        text: "El prototipo navegable del sitio, con datos de ejemplo.",
        areas: ["ux-ui"],
        evidence: [{ label: "Demo", href: "https://sofiadeane.github.io/frontend-donatrack/" }],
      },
      {
        text: "La estética final de las pantallas, con guías para quien entra por primera vez.",
        areas: ["ux-ui"],
        evidence: [pullRequest(donaTrack, 979)],
      },
      {
        text: "Un almacenamiento privado para planillas y fotos. De paso, cerré una falla que permitía leer cualquier archivo del servidor.",
        areas: ["full-stack"],
        evidence: [pullRequest(donaTrack, 908)],
      },
      {
        text: "El pedido de entregas: si un transporte lo rechaza, pasa al siguiente; si no responde, reintenta.",
        areas: ["full-stack"],
        evidence: [commit(donaTrack, "ff4d43b")],
      },
      {
        text: "Una importación que ya no carga a todas las personas por cada fila para encontrar duplicados.",
        areas: ["datos", "full-stack"],
        evidence: [commit(donaTrack, "630aba1")],
      },
      {
        text: "Una sola consulta con GraphQL en lugar de dos, que pide solo lo que la pantalla muestra.",
        areas: ["datos", "full-stack"],
        evidence: [pullRequest(donaTrack, 1022)],
      },
    ],
    context:
      "Equipo de nueve personas para Diseño de Sistemas, UTN FRBA, 2026. Terminado, con ajustes en revisión.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "MinIO", "GraphQL", "Thymeleaf", "HTMX"],
    links: [
      { label: "Probar", href: "https://sofiadeane.github.io/donatrack-demo/" },
      { label: "Código", href: `https://github.com/${donaTrack}` },
    ],
    images: [
      {
        file: "donatrack.png",
        alt: "Página “Cómo funciona”, con los cinco pasos de una donación: llevás, se asigna, se prepara, viaja y la confirman.",
        caption: "El recorrido de una donación, paso a paso.",
      },
      {
        file: "donatrack-flota.png",
        alt: "Panel de camiones: la capacidad de la flota, un buscador, una tarjeta por camión y, al lado, la ficha del que está en ruta con su carga y sus paradas.",
        caption: "El panel de camiones, con datos inventados.",
      },
    ],
  },
  {
    id: "codigo-a-voluntad",
    name: "Código a Voluntad",
    area: "Full stack",
    isOpen: false,
    updated: "2026-12-11",
    problem:
      "Hay organizaciones sociales que necesitan software y no pueden pagarlo, y personas de sistemas que quieren ayudar. La plataforma las conecta.",
    contributionsTitle: "Algunas de mis contribuciones",
    contributions: [
      {
        text: "Casi todo el front: las 26 pantallas de la maqueta y su conexión con el backend.",
        areas: ["full-stack"],
        evidence: [commit(codigo, "ff966cf"), commit(codigo, "a7a4e04")],
      },
      {
        text: "La suite de pruebas del backend, rehecha para correr contra una base de datos real en memoria.",
        areas: ["full-stack"],
        evidence: [pullRequest(codigo, 61)],
      },
      {
        text: "Endpoints nuevos: los proyectos de cada organización, el equipo de cada proyecto y el historial de cada persona que colabora.",
        areas: ["full-stack"],
        evidence: [commit(codigo, "2abec0f")],
      },
      {
        text: "Opciones de accesibilidad que cada persona activa y guarda: texturas en los gráficos, íconos en los estados, texto más grande y menos animaciones.",
        areas: ["ux-ui"],
        evidence: [pullRequest(codigo, 67)],
      },
      {
        text: "Menos consultas a la base: de una por cada habilidad a una sola para todas.",
        areas: ["datos", "full-stack"],
        evidence: [commit(codigo, "4cf8003")],
      },
      {
        text: "Dependencias armadas en un solo lugar y validación de datos con zod.",
        areas: ["full-stack"],
        evidence: [pullRequest(codigo, 40)],
      },
    ],
    context: "Equipo de cinco personas para Desarrollo de Software, UTN FRBA, 2026. Terminado.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Keycloak", "Jest"],
    links: [
      { label: "Probar", href: "https://sofiadeane.github.io/codigo-a-voluntad-demo/" },
      { label: "Código", href: `https://github.com/${codigo}` },
    ],
    images: [
      {
        file: "codigo-a-voluntad-portada.png",
        alt: "Portada con el título “Tu código puede cambiar algo” y los botones para colaborar o sumar una organización.",
        caption: "La portada.",
      },
      {
        file: "codigo-a-voluntad-mensajes.png",
        alt: "Mensajería: a la izquierda, la lista de conversaciones; a la derecha, el chat con una persona que se postuló a un proyecto.",
        caption: "La mensajería entre organizaciones y colaboradores, con datos inventados.",
      },
    ],
  },
  {
    id: "am2",
    name: "Guía de estudio de AM2",
    area: "Apuntes interactivos",
    isOpen: false,
    updated: "2026-07-29",
    problem:
      "En la facultad nos compartimos los apuntes, pero cuesta estudiar de un PDF eterno. Y en Análisis Matemático 2 hay temas que un gráfico fijo no alcanza a explicar.",
    contributionsTitle: "Qué hice",
    contributions: [
      {
        text: "Los apuntes, escritos como si se los explicara a otra persona: así aprendo mejor yo y se entiende qué hay que saber en cada paso.",
        areas: ["ux-ui"],
      },
      {
        text: "Gráficos en 3D para girar y explorar, dentro de los ejercicios resueltos.",
        areas: ["ux-ui", "full-stack"],
        evidence: [pullRequest(am2, 3)],
      },
      {
        text: "Exploradores de los teoremas de Green, Stokes y Gauss, que muestran el cálculo mientras se mueve la figura.",
        areas: ["full-stack"],
        evidence: [pullRequest(am2, 12)],
      },
      {
        text: "Cuestionarios que corrigen al instante y un cronómetro de examen. El avance queda guardado en el navegador.",
        areas: ["full-stack"],
        evidence: [pullRequest(am2, 3)],
      },
      {
        text: "Todo en un solo lugar: las doce unidades, los apuntes para descargar y parciales de otros años.",
        areas: ["ux-ui"],
      },
    ],
    context:
      "Trabajo individual para Análisis Matemático 2, UTN FRBA, 2026. Terminado. En un cuatrimestre llegó a 43 usuarios de forma orgánica, con solo compartirlo en dos grupos.",
    technologies: ["HTML", "CSS", "JavaScript", "GeoGebra", "JSXGraph"],
    links: [
      { label: "Probar", href: "https://sofiadeane.github.io/AM2-ApuntesInteractivos/" },
      { label: "Código", href: `https://github.com/${am2}` },
    ],
    images: [
      {
        file: "am2-portada.png",
        alt: "Portada con el título “Resolvé cualquier ejercicio” y, abajo, una tarjeta de color por unidad.",
        caption: "La portada, con una tarjeta por unidad.",
      },
      {
        file: "am2-3d.png",
        alt: "Un ejercicio resuelto: el enunciado, un cuerpo dibujado en tres dimensiones sobre los ejes y los primeros pasos.",
        caption: "Un ejercicio con su gráfico en 3D, que se puede girar.",
      },
    ],
  },
];

/** Los abiertos primero y, en cada grupo, el más reciente arriba. */
export const allProjects = unordered.toSorted(
  (a, b) => Number(b.isOpen) - Number(a.isOpen) || b.updated.localeCompare(a.updated),
);

/** Los que van en la portada y en la página de proyectos. */
export const projects = allProjects.filter(({ onlyIn }) => !onlyIn);

/** La captura que representa al proyecto, por ejemplo en su estampilla. */
export const coverOf = ({ images }: Project): ProjectImage =>
  images.find(({ isCover }) => isCover) ?? images[0];
