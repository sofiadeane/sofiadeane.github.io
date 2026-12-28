// UTN.BA Helper: los diagramas salen del código de la extensión, con el planificador incluido.
import { helper, pullRequest } from "../projects";
import type { Detail } from "./types";

export const utnBaHelper: Detail = {
  summary: {
    does: "Es una extensión de Chrome que suma herramientas al sitio de la facultad y tiene 10.000 usuarios. Lo que propongo agrega un planificador: cada estudiante elige cuándo cursar cada materia y ve cómo queda su carrera.",
    did: "Es un aporte individual. Propuse cuatro cambios, que esperan revisión: el planificador, las correlativas a la vista, lo que falta para cada título y el plan para descargar.",
  },
  journey: {
    title: "Planificar una carrera",
    lead: "Lo que sumé en cada momento, y las decisiones que tomé. Son cuatro cambios que esperan revisión.",
    steps: [
      {
        title: "Ver qué falta",
        did: "Puse a la vista las correlativas de cada materia, y lo que falta para el título intermedio y las certificaciones.",
        evidence: [pullRequest(helper, 122), pullRequest(helper, 123)],
        decisions: [
          {
            title: "Las correlativas a la vista, con siglas",
            instead: "Mostrarlas solo al pasar el mouse.",
            why: "En el celular no hay mouse. Con siglas como AM1 entran en la tarjeta, y al señalar una se resalta la materia.",
            evidence: pullRequest(helper, 122),
          },
        ],
        image: {
          file: "utn-ba-helper-antes.png",
          alt: "Las materias por nivel. Las correlativas no se ven.",
          caption: "Antes: las correlativas estaban escondidas.",
        },
        spot: { sheet: "clases", name: "CoursePlan" },
      },
      {
        title: "Elegir cuándo",
        did: "Hice un planificador para elegir cuándo cursar cada materia. Avisa qué falta para cursarla y cuáles atrasarían el título.",
        evidence: [pullRequest(helper, 125)],
        decisions: [
          {
            title: "Se puede planificar sin las correlativas, pero queda en rojo",
            instead: "No dejar hacerlo.",
            why: "Un plan se arma probando. El aviso dice qué falta, y quien planifica decide.",
            evidence: pullRequest(helper, 125),
          },
        ],
        image: {
          file: "utn-ba-helper-despues.png",
          alt: "Una materia se arrastra de 2027 a 2028. Las que tienen problemas están en rojo.",
          caption: "El planificador, con una carrera inventada.",
        },
        spot: { sheet: "clases", name: "CoursePlanner" },
      },
      {
        title: "Cambiar de idea",
        did: "Lo planificado queda en el navegador y cada paso se puede deshacer.",
        evidence: [pullRequest(helper, 125)],
        decisions: [
          {
            title: "Actualizar el historial nunca mueve ni borra lo planificado",
            instead: "Reacomodar el plan solo.",
            why: "Lo que alguien planificó es suyo. La extensión cuenta qué cambió, y cada paso se puede deshacer.",
            evidence: pullRequest(helper, 125),
          },
          {
            title: "Lo planificado se guarda en el navegador",
            instead: "Mandarlo al servidor de la extensión.",
            why: "Son datos personales y nadie más los necesita. Tampoco hizo falta pedir permisos nuevos.",
            evidence: pullRequest(helper, 125),
          },
        ],
        spot: { sheet: "clases", name: "Store" },
      },
      {
        title: "Llevárselo",
        did: "El plan se descarga en PDF, imagen o Excel, sin nombre ni legajo.",
        evidence: [pullRequest(helper, 124)],
        decisions: [
          {
            title: "Los archivos PDF y Excel se arman sin librerías",
            instead: "Sumar una que los genere.",
            why: "Solo la del PDF pesaba 344 KB, contra los 577 KB de todo el código que corre en el sitio. Para una tabla no hacía falta.",
            evidence: pullRequest(helper, 124),
          },
        ],
        spot: { sheet: "despliegue", name: "Código en la página" },
      },
    ],
  },
  decisions: {
    title: "Otra decisión que tomé",
    list: [
      {
        title: "Cuatro cambios independientes",
        instead: "Uno solo con todo junto.",
        why: "Quien mantiene la extensión puede revisar de a uno, y aceptar unos sin los otros, en cualquier orden.",
        evidence: { label: "La propuesta", href: `https://github.com/${helper}/issues/126` },
      },
    ],
  },
  classes: {
    title: "Diagrama de clases",
    lead: "Las piezas del planificador. Las punteadas ya eran parte de la extensión. CoursePlan sabe las reglas de la carrera y no dibuja nada; CoursePlanner dibuja y no sabe las reglas. Así, las reglas se prueban solas.",
    source: pullRequest(helper, 125),
    drawing: {
      columns: [
        [
          {
            id: "pagina",
            name: "PlanTrackingCustomPage",
            kind: "ya existía",
            fields: ["La página del plan"],
            isExternal: true,
          },
          {
            id: "store",
            name: "Store",
            kind: "ya existía",
            fields: ["Guarda en el navegador"],
            methods: ["readCoursePlan()", "saveCoursePlan()"],
            isExternal: true,
          },
          {
            id: "history",
            name: "CourseHistory",
            kind: "módulo",
            methods: ["readHistory()"],
          },
          {
            id: "offerings",
            name: "CourseOfferings",
            fields: ["Cuándo se dicta cada una"],
            methods: ["getPeriods()"],
          },
        ],
        [
          {
            id: "board",
            name: "PlanBoard",
            kind: "módulo",
            methods: ["arrangeByYear()"],
          },
          {
            id: "planner",
            name: "CoursePlanner",
            fields: ["Arma la pantalla", "Recibe cada cambio", "Guarda y deshace"],
            methods: ["init()"],
          },
          {
            id: "plan",
            name: "CoursePlan",
            fields: ["Las reglas de la carrera"],
            methods: [
              "getCourses()",
              "getStatus()",
              "getPlanned()",
              "canPlan()",
              "getMissing()",
              "getConflicts()",
            ],
          },
        ],
        [
          {
            id: "drag",
            name: "PlanDragAndDrop",
            kind: "módulo",
            methods: ["enablePlanDragAndDrop()"],
          },
          {
            id: "keyboard",
            name: "PlanKeyboard",
            kind: "módulo",
            methods: ["createPlanKeyboard()"],
          },
          {
            id: "projection",
            name: "PlanProjection",
            kind: "módulo",
            methods: ["getHistoryAt()", "getHistoryBefore()"],
          },
          {
            id: "priorities",
            name: "PlanPriorities",
            kind: "módulo",
            methods: ["getPriorities()"],
          },
          {
            id: "news",
            name: "PlanNews",
            kind: "módulo",
            methods: ["getNews()", "getStatuses()"],
          },
        ],
      ],
      arrows: [
        {
          from: "pagina",
          to: "planner",
          label: "crea",
          many: ["1", "1"],
        },
        {
          from: "planner",
          to: "store",
          label: "guarda",
        },
        {
          from: "planner",
          to: "plan",
          label: "consulta",
          many: ["1", "1"],
        },
        {
          from: "planner",
          to: "board",
          label: "ordena por año",
        },
        {
          from: "planner",
          to: "drag",
          label: "escucha",
        },
        {
          from: "planner",
          to: "keyboard",
          label: "escucha",
        },
        {
          from: "planner",
          to: "projection",
          label: "proyecta",
        },
        {
          from: "planner",
          to: "priorities",
          label: "demoras",
        },
        {
          from: "planner",
          to: "news",
          label: "avisos",
        },
        {
          from: "plan",
          to: "history",
          label: "lee",
        },
        {
          from: "plan",
          to: "offerings",
          label: "pregunta",
          many: ["1", "1"],
        },
      ],
    },
  },
  deployment: {
    title: "Diagrama de despliegue",
    lead: "Una extensión se instala desde la tienda y corre en el navegador de cada estudiante, sobre el sitio de la facultad. Mis cambios viven ahí: no agregan pedidos a ningún servidor.",
    source: { label: "Código", href: `https://github.com/${helper}` },
    drawing: {
      columns: [
        [
          {
            id: "store",
            name: "Chrome Web Store",
            kind: "servicio externo",
            fields: ["Publica la extensión"],
            isExternal: true,
          },
          {
            id: "guarani",
            name: "SIU Guaraní",
            kind: "sitio de la UTN",
            fields: ["Notas y materias"],
            isExternal: true,
          },
        ],
        [
          {
            id: "content",
            name: "Código en la página",
            kind: "extensión",
            fields: [
              "Lee el historial de la página",
              "Dibuja el plan de estudios",
              "Planificador y descargas",
            ],
          },
          {
            id: "worker",
            name: "Código de fondo",
            kind: "extensión",
            fields: ["Hace los pedidos"],
          },
        ],
        [
          {
            id: "storage",
            name: "chrome.storage.local",
            kind: "base de datos",
            fields: ["El plan guardado"],
          },
        ],
        [
          {
            id: "api",
            name: "Servidor de la extensión",
            kind: "ya existía",
            fields: ["Planes y correlativas"],
            isExternal: true,
          },
        ],
      ],
      groups: [
        {
          name: "Navegador Chrome",
          boxes: ["content", "worker", "storage"],
        },
      ],
      arrows: [
        {
          from: "store",
          to: "content",
          label: "instala",
        },
        {
          from: "content",
          to: "guarani",
          label: "lee",
        },
        {
          from: "content",
          to: "worker",
          label: "le pide",
        },
        {
          from: "content",
          to: "storage",
          label: "guarda",
        },
        {
          from: "worker",
          to: "api",
          label: "HTTPS",
        },
      ],
    },
  },
};
