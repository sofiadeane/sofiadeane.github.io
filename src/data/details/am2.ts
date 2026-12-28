// Guía de estudio de AM2: los diagramas salen de index.html y de la publicación del sitio.
import { am2 as repo, pullRequest } from "../projects";
import type { Detail } from "./types";

const code = `https://github.com/${repo}`;
const page = { label: "En el código", href: `${code}/blob/main/index.html` };

export const am2: Detail = {
  screens: [
    {
      file: "am2-stokes.png",
      alt: "El explorador del teorema de Stokes, con el cálculo al lado de la figura.",
      caption: "El explorador del teorema de Stokes.",
    },
  ],
  summary: {
    does: "Reúne las doce unidades de la materia en una página web, con ejercicios resueltos, gráficos en 3D para girar y cuestionarios que corrigen al instante.",
    did: "Es un trabajo individual. Escribí los apuntes como si se los explicara a otra persona y programé la guía. En un cuatrimestre llegó a 43 usuarios, con solo compartirla en dos grupos.",
  },
  journey: {
    title: "Una tarde de estudio",
    lead: "Lo que hice para cada momento, y las decisiones que tomé.",
    steps: [
      {
        title: "Empezar",
        did: "Junté todo en un solo lugar: las doce unidades, los apuntes para descargar y parciales de otros años. Los escribí como si se los explicara a otra persona.",
        decisions: [
          {
            title: "Una página web",
            instead: "Otro PDF para compartir.",
            why: "Un PDF no se puede girar, no corrige y no recuerda por dónde ibas. La página se abre con un enlace, sin instalar nada.",
          },
          {
            title: "Cada unidad se descarga recién cuando se abre",
            instead: "Cargar las doce juntas al entrar.",
            why: "La portada abre rápido aunque la guía crezca, y cada unidad se corrige en su propio archivo.",
            evidence: page,
          },
        ],
        image: {
          file: "am2-portada.png",
          alt: "La portada, con una tarjeta de color por unidad.",
          caption: "Una tarjeta por unidad.",
        },
        spot: { sheet: "clases", name: "Navegación" },
      },
      {
        title: "Entender",
        did: "Sumé gráficos en 3D para girar, y exploradores de los teoremas de Green, Stokes y Gauss que muestran el cálculo mientras se mueve la figura.",
        evidence: [pullRequest(repo, 3), pullRequest(repo, 12)],
        decisions: [
          {
            title: "Librerías hechas para matemática: KaTeX, GeoGebra y JSXGraph",
            instead: "Imágenes de las fórmulas y de los gráficos.",
            why: "Las fórmulas se leen bien en cualquier tamaño y los gráficos se mueven, que es lo que hacía falta para entenderlos.",
            evidence: pullRequest(repo, 3),
          },
        ],
        image: {
          file: "am2-3d.png",
          alt: "Un cuerpo dibujado en tres dimensiones, arriba de los pasos del ejercicio.",
          caption: "Un ejercicio con su gráfico en 3D.",
        },
        spot: { sheet: "clases", name: "Gráficos" },
      },
      {
        title: "Practicar",
        did: "Hice cuestionarios que corrigen al instante y un cronómetro de examen.",
        evidence: [pullRequest(repo, 3)],
        decisions: [
          {
            title: "Las preguntas falladas vuelven antes que las acertadas",
            instead: "Repetir siempre el cuestionario entero.",
            why: "Es repetición espaciada: el tiempo de estudio va a lo que todavía no sale.",
            evidence: pullRequest(repo, 3),
          },
        ],
        spot: { sheet: "clases", name: "Cuestionarios" },
      },
      {
        title: "Seguir otro día",
        did: "El avance queda guardado, para retomar donde quedaste.",
        evidence: [pullRequest(repo, 3)],
        decisions: [
          {
            title: "El avance queda guardado en el navegador",
            instead: "Pedir una cuenta.",
            why: "Se empieza a estudiar enseguida y no hay datos personales que cuidar. Para cambiar de dispositivo, el avance se puede exportar.",
            evidence: pullRequest(repo, 3),
          },
        ],
        spot: { sheet: "clases", name: "Avance" },
      },
    ],
  },
  decisions: {
    title: "Otra decisión que tomé",
    list: [
      {
        title: "Controlar que las librerías externas no cambien",
        instead: "Confiar en lo que mande el servidor de otro.",
        why: "Si alguien modifica el archivo, el navegador no lo ejecuta.",
        evidence: pullRequest(repo, 10),
      },
    ],
  },
  classes: {
    title: "Diagrama de módulos",
    lead: "La guía no tiene clases: es una página que va sumando partes. Estas son las piezas de index.html y lo que usa cada una.",
    source: page,
    drawing: {
      columns: [
        [
          {
            id: "secciones",
            name: "Las secciones",
            kind: "un archivo cada una",
            fields: ["u1.html a u12.html", "parciales.html", "recursos.html", "tips.html"],
          },
          {
            id: "guardado",
            name: "localStorage",
            kind: "navegador",
            fields: ["Notas, racha y repaso"],
            isExternal: true,
          },
        ],
        [
          {
            id: "navegacion",
            name: "Navegación",
            methods: ["navTo()", "ensureSectionLoaded()", "showPanel()"],
          },
          {
            id: "graficos",
            name: "Gráficos",
            methods: ["ensureGeoGebraMounted()", "ensureJSXMounted()"],
          },
          {
            id: "cuestionarios",
            name: "Cuestionarios",
            methods: ["renderQuizQuestion()", "selectQuizOption()", "startQuizReview()"],
          },
          {
            id: "avance",
            name: "Avance",
            methods: ["getStore(), saveStore()"],
          },
        ],
        [
          {
            id: "formulas",
            name: "KaTeX",
            kind: "librería",
            fields: ["Fórmulas"],
            isExternal: true,
          },
          {
            id: "dibujos",
            name: "GeoGebra y JSXGraph",
            kind: "librerías",
            fields: ["Gráficos en 3D y en 2D"],
            isExternal: true,
          },
        ],
      ],
      groups: [
        {
          name: "index.html",
          boxes: ["navegacion", "graficos", "cuestionarios", "avance"],
        },
      ],
      arrows: [
        {
          from: "navegacion",
          to: "secciones",
          label: "descarga",
        },
        {
          from: "navegacion",
          to: "formulas",
          label: "dibuja con",
        },
        {
          from: "navegacion",
          to: "graficos",
          label: "enciende",
        },
        {
          from: "graficos",
          to: "dibujos",
          label: "dibuja con",
        },
        {
          from: "cuestionarios",
          to: "avance",
          label: "anota",
        },
        {
          from: "avance",
          to: "guardado",
          label: "guarda",
        },
      ],
    },
  },
  deployment: {
    title: "Diagrama de despliegue",
    lead: "No hay servidor propio ni base de datos. Al integrar un cambio, GitHub Actions sube la carpeta tal cual está y GitHub Pages la publica.",
    source: { label: "La publicación", href: `${code}/blob/main/.github/workflows/deploy.yml` },
    drawing: {
      columns: [
        [
          {
            id: "repo",
            name: "Repositorio",
            fields: ["Rama principal"],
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
            fields: ["La guía", "El avance guardado"],
          },
        ],
        [
          {
            id: "cdn",
            name: "Librerías",
            kind: "servicios externos",
            fields: ["KaTeX, JSXGraph", "math.js, GeoGebra"],
            isExternal: true,
          },
          {
            id: "form",
            name: "Google Forms",
            kind: "servicio externo",
            fields: ["Comentarios"],
            isExternal: true,
          },
          {
            id: "analytics",
            name: "Google Analytics",
            kind: "servicio externo",
            fields: ["Cuántas visitas"],
            isExternal: true,
          },
        ],
      ],
      groups: [
        {
          name: "GitHub",
          boxes: ["repo", "pages"],
        },
      ],
      arrows: [
        {
          from: "repo",
          to: "pages",
          label: "Actions",
        },
        {
          from: "navegador",
          to: "pages",
          label: "HTTPS",
        },
        {
          from: "navegador",
          to: "cdn",
          label: "baja",
        },
        {
          from: "navegador",
          to: "form",
          label: "envía",
        },
        {
          from: "navegador",
          to: "analytics",
          label: "avisa",
        },
      ],
    },
  },
};
