// Dashboard de actividad en GitHub: las decisiones salen de specs/005-dashboard/plan.md y los
// diagramas, de lo que importa cada archivo y de la tarea diaria.
import type { Detail } from "./types";

const code = "https://github.com/sofiadeane/sofiadeane.github.io";
const file = (label: string, path: string) => ({ label, href: `${code}/blob/main/${path}` });
const plan = file("Registro de la decisión", "specs/005-dashboard/plan.md");
const daily = file("Tarea diaria", ".github/workflows/publish.yml");
const data = "src/data/dashboard";

export const dashboard: Detail = {
  screens: [
    {
      file: "dashboard-filtro.png",
      alt: "El tablero filtrado por DonaTrack: 135 commits, 15 pull requests integrados y 9 revisiones.",
      caption: "Con un proyecto elegido, todas las cifras hablan de él.",
    },
    {
      file: "dashboard-tabla.png",
      alt: "La tabla de proyectos, con sus commits, pull requests y revisiones. Al lado, un círculo con un punto por día.",
      caption: "Los proyectos, uno por uno, y los días con commits.",
    },
  ],
  summary: {
    does: "Junta en un solo tablero mis commits, pull requests y revisiones de distintos repositorios. Se filtra por proyecto, tecnología, período o tipo de cambio.",
    did: "Es un trabajo individual. Hice el proceso que trae los datos todos los días, el modelo que los ordena y los gráficos, programados sin librerías.",
  },
  journey: {
    title: "Un commit, de GitHub al gráfico",
    lead: "Lo que hice en cada paso, y las decisiones que tomé.",
    steps: [
      {
        title: "Traer",
        did: "Hice un script que le pide a GitHub mis pull requests, mis revisiones y mis contribuciones, y que lee los commits de cada repositorio.",
        evidence: [file("Script", "scripts/update-activity.mjs")],
        decisions: [
          {
            title: "Los commits se leen de una copia del repositorio",
            instead: "Pedirle a GitHub cada commit por separado.",
            why: "Eran cientos de pedidos, y GitHub no separa los archivos nuevos de los que ya existían.",
            evidence: plan,
          },
          {
            title: "Los repositorios se copian sin usar mi clave",
            instead: "Entrar con mi cuenta.",
            why: "Si uno es privado, el script falla en lugar de publicar sus datos.",
            evidence: plan,
          },
        ],
        spot: { sheet: "clases", name: "update-activity.mjs" },
      },
      {
        title: "Reconocer",
        did: "Escribí las reglas que detectan qué tecnologías usa cada commit. Qué cambió en cada caso lo clasifiqué con ayuda de IA, y cada cambio lleva a su código.",
        evidence: [file("Reglas", `${data}/technologies.ts`)],
        decisions: [
          {
            title: "Una tecnología cuenta si el commit tocó un archivo que la usa",
            instead: "Contar líneas de código.",
            why: "Las líneas favorecen a los lenguajes que escriben más para decir lo mismo.",
            evidence: plan,
          },
          {
            title: "Lo que dice GitHub y lo que se clasificó van en dos archivos",
            instead: "Guardar todo junto.",
            why: "El primero se reescribe todos los días. Juntos, una actualización podría pisar la clasificación.",
            evidence: plan,
          },
        ],
        spot: { sheet: "clases", name: "technologies.ts" },
      },
      {
        title: "Ordenar",
        did: "Junté todo en una sola tabla: cada commit, pull request, revisión o cambio es una fila, con su proyecto, su fecha, sus tecnologías y su tipo.",
        evidence: [file("La tabla", `${data}/summary.ts`)],
        decisions: [
          {
            title: "Un modelo estrella, como en Power BI",
            instead: "Una lista distinta para cada gráfico.",
            why: "Los cuatro filtros son las dimensiones, y todos los gráficos suman las mismas filas. Por eso no se pueden contradecir.",
            evidence: plan,
          },
        ],
        spot: { sheet: "clases", name: "summary.ts" },
      },
      {
        title: "Explorar",
        did: "Hice los gráficos y los cuatro filtros. Cada gráfico también filtra, y el enlace guarda lo que se está mirando.",
        evidence: [file("Filtros", `${data}/filter.ts`), file("Gráficos", "src/charts")],
        decisions: [
          {
            title: "La página y el navegador suman con la misma función",
            instead: "Una cuenta al armar la página y otra al filtrar.",
            why: "Las cifras dan igual en los dos lados, y sin JavaScript se ve el tablero completo.",
            evidence: plan,
          },
          {
            title: "Filtros propios, sin React",
            instead: "Sumar React.",
            why: "Lo elegido son cuatro valores guardados en un solo lugar. Todo el tablero pesa 12,7 KB; React solo, 65,6 KB.",
            evidence: plan,
          },
          {
            title: "Gráficos propios, sin D3 ni ECharts",
            instead: "Una librería que dibuja en el navegador.",
            why: "Son siete formas simples que tienen que verse distintas en cada diseño, recorrerse con el teclado y estar aunque no haya JavaScript.",
            evidence: plan,
          },
        ],
        spot: { sheet: "clases", name: "filter.ts" },
      },
      {
        title: "Publicar",
        did: "Hice una tarea que todos los días trae los datos, corre las pruebas y publica el tablero.",
        evidence: [daily],
        decisions: [
          {
            title: "Si algo falla, queda en línea lo del día anterior",
            instead: "Publicar lo que se haya podido traer.",
            why: "Un dato de ayer es mejor que uno incompleto.",
            evidence: daily,
          },
          {
            title: "Los datos de cada día no se guardan en el repositorio",
            instead: "Un commit por día.",
            why: "Serían 365 commits por año que no dicen nada, y me obligarían a bajar cambios antes de cada subida.",
            evidence: plan,
          },
        ],
        spot: { sheet: "despliegue", name: "Verificar" },
      },
    ],
  },
  decisions: {
    title: "Otras decisiones que tomé",
    list: [
      {
        title: "El estado de cada cambio sale de GitHub",
        instead: "Escribirlo a mano.",
        why: "El día que se integra un pull request, sus cambios pasan solos de “en revisión” a “integrados”.",
        evidence: plan,
      },
      {
        title: "Las pruebas calculan las cifras con los datos del día",
        instead: "Comparar con un número escrito.",
        why: "Con una cifra fija, el primer commit nuevo habría frenado la actualización.",
        evidence: plan,
      },
    ],
  },
  classes: {
    title: "Diagrama de módulos",
    lead: "El tablero no tiene clases: son archivos que se pasan los datos, de izquierda a derecha.",
    source: { label: "En el código", href: `${code}/tree/main/${data}` },
    drawing: {
      columns: [
        [
          {
            id: "sources",
            name: "sources.ts",
            kind: "configuración",
            fields: ["Qué repositorios se miran"],
          },
          {
            id: "technologies",
            name: "technologies.ts",
            kind: "configuración",
            fields: ["Cómo se reconoce", "cada tecnología"],
          },
        ],
        [
          {
            id: "update",
            name: "update-activity.mjs",
            kind: "script",
            methods: [
              "fetchCalendar()",
              "fetchPullRequests()",
              "readCommits()",
              "addTechnologies()",
              "readStandards()",
            ],
          },
        ],
        [
          {
            id: "activity",
            name: "activity.json",
            kind: "datos",
            fields: ["Lo que dice GitHub"],
          },
          {
            id: "changes",
            name: "changes.json",
            kind: "datos",
            fields: ["Qué cambió en cada caso"],
          },
        ],
        [
          {
            id: "index",
            name: "index.ts",
            kind: "módulo",
            fields: ["Cruza los dos archivos"],
          },
          {
            id: "summary",
            name: "summary.ts",
            kind: "módulo",
            fields: ["La tabla de filas", "Las opciones de los filtros"],
          },
          {
            id: "filter",
            name: "filter.ts",
            kind: "módulo",
            methods: ["isInScope()", "total()", "totalBy()"],
          },
        ],
        [
          {
            id: "page",
            name: "dashboard.astro",
            kind: "página",
            fields: ["Sale con todo calculado"],
          },
          {
            id: "main",
            name: "main.ts",
            kind: "en el navegador",
            methods: ["readScope()", "update()", "save()"],
          },
        ],
      ],
      arrows: [
        { from: "update", to: "sources", label: "lee" },
        { from: "update", to: "technologies", label: "lee" },
        { from: "update", to: "activity", label: "escribe" },
        { from: "index", to: "activity", label: "lee" },
        { from: "index", to: "changes", label: "lee" },
        { from: "summary", to: "index", label: "usa" },
        { from: "summary", to: "filter", label: "suma con" },
        { from: "page", to: "summary", label: "muestra" },
        { from: "main", to: "filter", label: "suma con" },
      ],
    },
  },
  deployment: {
    title: "Diagrama de despliegue",
    lead: "No hay servidor ni base de datos. Todos los días a las 6:17, GitHub trae los datos, los prueba y publica la página ya armada.",
    source: daily,
    drawing: {
      columns: [
        [
          {
            id: "api",
            name: "API de GitHub",
            kind: "servicio externo",
            fields: ["Pull requests, revisiones", "y contribuciones"],
            isExternal: true,
          },
          {
            id: "repos",
            name: "Repositorios públicos",
            kind: "servicio externo",
            fields: ["Los commits de cada proyecto"],
            isExternal: true,
          },
        ],
        [
          {
            id: "verify",
            name: "Verificar",
            kind: "tarea",
            fields: ["Trae los datos", "Arma la página", "Corre las pruebas"],
          },
        ],
        [
          {
            id: "save",
            name: "Guardar",
            kind: "tarea",
            fields: ["Una vez por mes, si", "no hubo otros cambios"],
          },
          {
            id: "publish",
            name: "Publicar",
            kind: "tarea",
            fields: ["Solo si todo salió bien"],
          },
        ],
        [
          {
            id: "browser",
            name: "Navegador",
            kind: "dispositivo",
            fields: ["Filtra y dibuja"],
            isExternal: true,
          },
          {
            id: "pages",
            name: "GitHub Pages",
            fields: ["Sirve los archivos"],
          },
        ],
      ],
      groups: [
        {
          name: "GitHub Actions",
          boxes: ["verify", "save", "publish"],
        },
      ],
      arrows: [
        {
          from: "verify",
          to: "api",
          label: "GraphQL",
        },
        {
          from: "verify",
          to: "repos",
          label: "git fetch",
        },
        {
          from: "verify",
          to: "publish",
          label: "pasa la página",
        },
        {
          from: "publish",
          to: "save",
          label: "sigue",
        },
        {
          from: "publish",
          to: "pages",
          label: "publica",
        },
        {
          from: "browser",
          to: "pages",
          label: "HTTPS",
        },
      ],
    },
  },
};
