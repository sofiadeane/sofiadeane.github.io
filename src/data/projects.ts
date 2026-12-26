// Los proyectos del portfolio. Las tres skins leen de acá.
// Para sumar uno, se agrega a la lista: el orden se calcula solo.

interface Link {
  label: string;
  href: string;
}

export interface ProjectImage {
  file: string; // nombre del archivo en src/assets/projects/
  alt: string;
  caption: string;
  isCover?: boolean; // la que representa al proyecto; si ninguna lo dice, la primera
}

export interface Project {
  id: string; // para enlazarlo: /moderna/proyectos/#donatrack
  name: string;
  area: string;
  isOpen: boolean; // sigue en curso o en revisión
  updated: string; // último avance, en formato AAAA-MM-DD
  problem: string;
  contributionsTitle: string;
  contributions: { text: string; evidence?: Link[] }[];
  context: string;
  technologies: string[];
  links: Link[];
  images: ProjectImage[]; // una o dos
}

/** La página de proyectos, que existe en cada skin: /moderna/proyectos/ */
export const projectsPage = {
  path: "proyectos/",
  title: "Proyectos",
  description: "Qué problema resuelve cada proyecto y qué hizo Sofía en cada uno.",
};

/** Enlace a un pull request o a un cambio de un repositorio de GitHub. */
const pullRequest = (repo: string, number: number): Link => ({
  label: `PR ${number}`,
  href: `https://github.com/${repo}/pull/${number}`,
});
const commit = (repo: string, id: string): Link => ({
  label: `Cambio ${id}`,
  href: `https://github.com/${repo}/commit/${id}`,
});

const helper = "pablomatiasgomez/utn.ba-helper";
const donaTrack = "tsorren/DonaTrack-TP-DDS";
const codigo = "FMartineezz/Tp-dds-CodigoAVoluntad";
const redesign = "https://sofiadeane.github.io/redesign-Red-por-la-Infancia/";

const unordered: Project[] = [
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
        evidence: [pullRequest(helper, 125)],
      },
      {
        text: "Avisos de lo que falta para cursar una materia y de cuáles atrasarían el título.",
        evidence: [pullRequest(helper, 125)],
      },
      {
        text: "Las correlativas a la vista en cada materia, en lugar de escondidas.",
        evidence: [pullRequest(helper, 122)],
      },
      {
        text: "Lo que falta para el título intermedio y las certificaciones.",
        evidence: [pullRequest(helper, 123)],
      },
      {
        text: "El plan para descargar en PDF, imagen o Excel, sin sumar dependencias.",
        evidence: [pullRequest(helper, 124)],
      },
      {
        text: "Privacidad: lo planificado queda en el navegador y los archivos no llevan nombre ni legajo.",
        evidence: [pullRequest(helper, 124), pullRequest(helper, 125)],
      },
    ],
    context:
      "Aporte individual a una extensión de Chrome que mantiene otra persona. Los cuatro cambios esperan su revisión.",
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
      { text: "Una auditoría del sitio, con 21 problemas documentados." },
      { text: "El análisis de 12 meses de Google Analytics." },
      { text: "Una entrevista con la directora ejecutiva, que sumó dos públicos nuevos." },
      { text: "La comparación con otras 18 organizaciones." },
      {
        text: "Las decisiones de diseño: ayuda fija en todas las pantallas, primero el celular y una entrada para cada público.",
      },
      { text: "El sitio que cuenta el proceso, programado sin frameworks." },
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
        evidence: [{ label: "Demo", href: "https://sofiadeane.github.io/frontend-donatrack/" }],
      },
      {
        text: "La estética final de las pantallas, con guías para quien entra por primera vez.",
        evidence: [pullRequest(donaTrack, 979)],
      },
      {
        text: "Un almacenamiento privado para planillas y fotos. De paso, cerró una falla que permitía leer cualquier archivo del servidor.",
        evidence: [pullRequest(donaTrack, 908)],
      },
      {
        text: "El pedido de entregas: si un transporte lo rechaza, pasa al siguiente; si no responde, reintenta.",
        evidence: [commit(donaTrack, "ff4d43b")],
      },
      {
        text: "Una importación que ya no carga a todas las personas por cada fila para encontrar duplicados.",
        evidence: [commit(donaTrack, "630aba1")],
      },
      {
        text: "Una sola consulta con GraphQL en lugar de dos, que pide solo lo que la pantalla muestra.",
        evidence: [pullRequest(donaTrack, 1022)],
      },
    ],
    context:
      "Equipo de nueve personas para Diseño de Sistemas, UTN FRBA, 2026. Terminado, con ajustes en revisión.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "MinIO", "GraphQL", "Thymeleaf", "HTMX"],
    links: [{ label: "Código", href: `https://github.com/${donaTrack}` }],
    images: [
      {
        file: "donatrack.png",
        alt: "Página “Cómo funciona”, con los cinco pasos de una donación: llevás, se asigna, se prepara, viaja y la confirman.",
        caption: "El recorrido de una donación, paso a paso.",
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
        evidence: [commit(codigo, "ff966cf"), commit(codigo, "a7a4e04")],
      },
      {
        text: "La suite de pruebas del backend, rehecha para correr contra una base de datos real en memoria.",
        evidence: [pullRequest(codigo, 61)],
      },
      {
        text: "Endpoints nuevos: los proyectos de cada organización, el equipo de cada proyecto y el historial de cada persona que colabora.",
        evidence: [commit(codigo, "2abec0f")],
      },
      {
        text: "Opciones de accesibilidad que cada persona activa y guarda: texturas en los gráficos, íconos en los estados, texto más grande y menos animaciones.",
        evidence: [pullRequest(codigo, 67)],
      },
      {
        text: "Menos consultas a la base: de una por cada habilidad a una sola para todas.",
        evidence: [commit(codigo, "4cf8003")],
      },
      {
        text: "Dependencias armadas en un solo lugar y validación de datos con zod.",
        evidence: [pullRequest(codigo, 40)],
      },
    ],
    context: "Equipo de cinco personas para Desarrollo de Software, UTN FRBA, 2026. Terminado.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Keycloak", "Jest"],
    links: [{ label: "Código", href: `https://github.com/${codigo}` }],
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
];

/** Los abiertos primero y, en cada grupo, el más reciente arriba. */
export const projects = unordered.toSorted(
  (a, b) => Number(b.isOpen) - Number(a.isOpen) || b.updated.localeCompare(a.updated),
);

/** La captura que representa al proyecto, por ejemplo en su estampilla. */
export const coverOf = ({ images }: Project): ProjectImage =>
  images.find(({ isCover }) => isCover) ?? images[0];
