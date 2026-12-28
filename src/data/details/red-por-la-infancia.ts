// Rediseño Red por la Infancia: las decisiones salen de la investigación (docs/ del
// repositorio) y los diagramas, del código del sitio que cuenta el caso.
import { redesign } from "../projects";
import type { Detail } from "./types";

const repo = "https://github.com/sofiadeane/redesign-Red-por-la-Infancia";
const doc = (label: string, path: string) => ({ label, href: `${repo}/blob/main/docs/${path}` });
const implications = doc("Implicancias de diseño", "03-ideate/3.4-design-implications.md");

export const redPorLaInfancia: Detail = {
  screens: [
    {
      file: "red-por-la-infancia-caso.png",
      alt: "El caso de estudio: un título grande y la portada actual comparada con el concepto.",
      caption: "El sitio que cuenta el caso.",
    },
    {
      file: "red-por-la-infancia-auditoria.png",
      alt: "La auditoría: cuatro carpetas con capturas de celular, tablet, computadora y navegación.",
      caption: "La auditoría, con 21 problemas documentados.",
    },
    {
      file: "red-por-la-infancia-datos.png",
      alt: "Gráficos de visitas por dispositivo, por página y por país.",
      caption: "Doce meses de Google Analytics.",
    },
    {
      file: "red-por-la-infancia-personas.png",
      alt: "Fichas de las personas a las que les habla el sitio, con lo que busca cada una.",
      caption: "Las personas que llegan al sitio.",
    },
  ],
  summary: {
    does: "Es una propuesta para que cada persona encuentre rápido lo que vino a buscar: la ayuda siempre a la vista, primero el celular y una entrada para cada público.",
    did: "Es un trabajo individual de investigación y diseño. Audité el sitio, analicé 12 meses de datos de uso y entrevisté a la directora ejecutiva. Con eso diseñé el concepto de la portada nueva.",
  },
  journey: {
    title: "De los datos al concepto",
    lead: "Lo que hice en cada etapa, y las decisiones que propuse.",
    steps: [
      {
        title: "Escuchar",
        did: "Audité el sitio, analicé 12 meses de Google Analytics, entrevisté a la directora ejecutiva y comparé el sitio con otras 18 organizaciones.",
        evidence: [{ label: "Proceso", href: `${redesign}proceso.html` }],
        decisions: [],
        image: {
          file: "red-por-la-infancia-datos.png",
          alt: "De dónde llegan las visitas: dispositivos, páginas y países.",
          caption: "Lo que dicen los números.",
        },
      },
      {
        title: "Entender quién llega",
        did: "Escribí más de 30 historias de usuario. La entrevista sumó dos públicos nuevos.",
        decisions: [
          {
            title: "Una entrada para cada público: “Yo soy…”",
            instead: "Un menú con las áreas de la institución.",
            why: "Una familia, una escuela y un donante buscan cosas distintas. De los sitios que comparé, casi todos ordenan el menú según la institución y no según quien llega.",
            evidence: implications,
          },
        ],
        image: {
          file: "red-por-la-infancia-personas.png",
          alt: "Una ficha por persona: qué busca, qué la frena y desde dónde entra.",
          caption: "Las personas que llegan al sitio.",
        },
      },
      {
        title: "Acercar la ayuda",
        did: "Diseñé el concepto de la portada nueva: primero el celular, y la ayuda siempre a la vista.",
        decisions: [
          {
            title: "“Necesito ayuda” fijo en todas las pantallas",
            instead: "Una página más dentro del menú.",
            why: "Salió de las historias de quienes llegan en una urgencia: no pueden ponerse a buscar. Explica a qué línea llamar según el caso.",
            evidence: implications,
          },
          {
            title: "Un botón para salir rápido",
            instead: "Confiar en que alcanza con cerrar la página.",
            why: "Quien pide ayuda puede no estar a solas. Ningún sitio en español de los que comparé lo tiene.",
            evidence: implications,
          },
        ],
        image: {
          file: "red-por-la-infancia-despues.png",
          alt: "La portada nueva, con el menú “Yo soy…” y el botón de ayuda.",
          caption: "El concepto de la portada nueva.",
        },
      },
      {
        title: "Contarlo",
        did: "Programé el sitio que cuenta el proceso, sin frameworks.",
        evidence: [{ label: "Caso de estudio", href: redesign }],
        decisions: [
          {
            title: "Dos páginas: un resumen y el proceso completo",
            instead: "Una sola página con todo, que medía hasta 68 pantallas en el celular.",
            why: "Quien tiene dos minutos entiende el caso; quien quiere la evidencia la encuentra a un clic.",
            evidence: doc("Estructura en dos páginas", "04-portfolio/2-estructura-dos-paginas.md"),
          },
          {
            title: "HTML, CSS y JavaScript, sin frameworks",
            instead: "React o un generador de sitios.",
            why: "Es un sitio de lectura: no necesita más. Los contenidos están separados del código que los muestra, así se corrigen sin tocarlo.",
            evidence: { label: "Código", href: repo },
          },
        ],
        image: {
          file: "red-por-la-infancia-caso.png",
          alt: "La primera pantalla del caso de estudio.",
          caption: "El sitio que cuenta el caso.",
        },
        spot: { sheet: "clases", name: "main.js" },
      },
    ],
  },
  decisions: {
    title: "Otra decisión que propuse",
    list: [
      {
        title: "Nada que se abra solo en las páginas de ayuda",
        instead: "Ventanas de donación, chats o suscripciones.",
        why: "Compiten con quien llega en crisis.",
        evidence: implications,
      },
    ],
  },
  classes: {
    title: "Diagrama de módulos",
    lead: "El sitio no tiene clases: está hecho con módulos, que cumplen el mismo papel. Cada página carga un archivo que enciende sus secciones, y cada sección toma sus textos de un archivo de datos.",
    source: { label: "Los módulos en el código", href: `${repo}/tree/main/js` },
    drawing: {
      columns: [
        [
          {
            id: "index",
            name: "index.html",
            kind: "página",
            fields: ["El resumen del caso"],
          },
          {
            id: "proceso",
            name: "proceso.html",
            kind: "página",
            fields: ["El proceso completo"],
          },
        ],
        [
          {
            id: "landing",
            name: "landing.js",
            fields: ["Compara hoy y concepto", "Calcula el estado"],
          },
          {
            id: "main",
            name: "main.js",
            fields: ["Enciende cada sección"],
          },
        ],
        [
          {
            id: "comunes",
            name: "Comunes",
            kind: "modules/",
            fields: ["site", "navigation", "reveal", "closing"],
          },
          {
            id: "secciones",
            name: "Una por sección",
            kind: "modules/",
            fields: [
              "audit, pain-points",
              "analytics",
              "personas, empathy",
              "stories, journeys",
              "define",
              "value-propositions",
              "ideate",
            ],
          },
        ],
        [
          {
            id: "datos",
            name: "Contenidos",
            kind: "data/",
            fields: [
              "stages",
              "audit, analytics",
              "people, personas",
              "empathy, stories",
              "journeys",
              "define, ideate",
            ],
          },
          {
            id: "utils",
            name: "Ayudas",
            kind: "utils/",
            fields: ["dom", "math"],
          },
        ],
      ],
      arrows: [
        {
          from: "index",
          to: "landing",
          label: "carga",
        },
        {
          from: "proceso",
          to: "main",
          label: "carga",
        },
        {
          from: "landing",
          to: "comunes",
          label: "usa",
        },
        {
          from: "main",
          to: "comunes",
          label: "enciende",
        },
        {
          from: "main",
          to: "secciones",
          label: "enciende",
        },
        {
          from: "comunes",
          to: "datos",
          label: "lee",
        },
        {
          from: "secciones",
          to: "datos",
          label: "lee",
        },
        {
          from: "secciones",
          to: "utils",
          label: "usa",
        },
      ],
    },
  },
  deployment: {
    title: "Diagrama de despliegue",
    lead: "Es un sitio estático: no hay servidor propio ni base de datos. Cada cambio se prueba solo, y GitHub Pages publica la rama principal.",
    source: { label: "Código", href: repo },
    drawing: {
      columns: [
        [
          {
            id: "compu",
            name: "Mi computadora",
            kind: "dispositivo",
            fields: ["Código y contenidos"],
          },
        ],
        [
          {
            id: "repo",
            name: "Repositorio",
            fields: ["Rama principal", "Sin paso de armado"],
          },
          {
            id: "actions",
            name: "GitHub Actions",
            fields: ["Accesibilidad", "Teclado y enlaces"],
          },
        ],
        [
          {
            id: "pages",
            name: "GitHub Pages",
            fields: ["Sirve los archivos"],
          },
        ],
        [
          {
            id: "navegador",
            name: "Navegador",
            kind: "dispositivo",
            fields: ["index.html", "proceso.html"],
            isExternal: true,
          },
        ],
      ],
      groups: [
        {
          name: "GitHub",
          boxes: ["repo", "actions", "pages"],
        },
      ],
      arrows: [
        {
          from: "compu",
          to: "repo",
          label: "git push",
        },
        {
          from: "repo",
          to: "actions",
          label: "prueba",
        },
        {
          from: "repo",
          to: "pages",
          label: "publica",
        },
        {
          from: "navegador",
          to: "pages",
          label: "HTTPS",
        },
      ],
    },
  },
};
