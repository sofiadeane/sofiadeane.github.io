// Código a Voluntad: los diagramas salen de los modelos del backend y de docker-compose.yml.
import { codigo, commit, pullRequest } from "../projects";
import type { Detail } from "./types";

const file = (label: string, path: string) => ({
  label,
  href: `https://github.com/sofiadeane/Tp-dds-CodigoAVoluntad/blob/main/${path}`,
});

export const codigoAVoluntad: Detail = {
  screens: [
    {
      file: "codigo-a-voluntad-proyectos.png",
      alt: "La lista de proyectos, con un buscador y filtros por estado, modalidad y habilidad.",
      caption: "Los proyectos que buscan ayuda.",
    },
    {
      file: "codigo-a-voluntad-panel.png",
      alt: "El panel de una organización: sus proyectos, las postulaciones por responder y la última actividad.",
      caption: "El panel de una organización.",
    },
    {
      file: "codigo-a-voluntad-accesibilidad.png",
      alt: "Las mejoras de accesibilidad para activar: texturas en los gráficos, errores con íconos, bordes y menos animaciones.",
      caption: "Las opciones de accesibilidad.",
    },
  ],
  summary: {
    does: "Cada organización publica sus proyectos y las personas de sistemas se postulan para colaborar. Se escriben y arman el equipo en el mismo lugar.",
    did: "Trabajé en el front y el backend, en un equipo de cinco. Hice casi todo el front, con sus 26 pantallas conectadas al backend, y rehíce las pruebas para que corran contra una base de datos real.",
  },
  journey: {
    title: "De la pantalla a la base de datos",
    lead: "Lo que hice en cada capa, y las decisiones que tomé.",
    steps: [
      {
        title: "Lo que se ve",
        did: "Hice casi todo el front: las 26 pantallas de la maqueta y su conexión con el backend. También las opciones de accesibilidad.",
        evidence: [commit(codigo, "ff966cf"), commit(codigo, "a7a4e04"), pullRequest(codigo, 67)],
        decisions: [
          {
            title: "Cinco niveles de piezas en las pantallas (diseño atómico)",
            instead: "Que cada pantalla tuviera sus propios botones y avisos.",
            why: "Cada nivel usa solo a los anteriores. Hay un solo botón y un solo aviso para todo el sitio: se arreglan una vez y cambian en todas partes.",
            evidence: file("Arquitectura del front", "packages/frontend/docs/ARQUITECTURA.md"),
          },
          {
            title: "La accesibilidad se elige y queda guardada en la cuenta",
            instead: "Un simulador de daltonismo, que era la primera versión.",
            why: "Un simulador muestra el problema, pero no ayuda a quien lo tiene. Ahora cada persona activa lo que necesita y lo encuentra igual en cualquier dispositivo.",
            evidence: pullRequest(codigo, 67),
          },
        ],
        image: {
          file: "codigo-a-voluntad-panel.png",
          alt: "El panel de una organización, armado con las mismas piezas que el resto del sitio.",
          caption: "El panel de una organización.",
        },
      },
      {
        title: "Lo que viaja",
        did: "Sumé los pedidos que faltaban: los proyectos de cada organización, el equipo de cada proyecto y el historial de cada persona que colabora.",
        evidence: [commit(codigo, "2abec0f"), pullRequest(codigo, 40)],
        decisions: [
          {
            title: "Una capa que traduce entre el backend y las pantallas",
            instead: "Que cada pantalla pidiera y acomodara los datos.",
            why: "Si el backend cambia el nombre de un campo, se corrige en un solo archivo.",
            evidence: file("Arquitectura del front", "packages/frontend/docs/ARQUITECTURA.md"),
          },
          {
            title: "Validar lo que llega con zod",
            instead: "Revisar cada campo a mano.",
            why: "La forma de los datos se declara una vez y los mensajes de error salen todos iguales.",
            evidence: pullRequest(codigo, 40),
          },
        ],
        spot: { sheet: "clases", name: "Colaboracion" },
      },
      {
        title: "Lo que se guarda",
        did: "Bajé las consultas a la base: de una por cada habilidad a una sola para todas.",
        evidence: [commit(codigo, "4cf8003")],
        decisions: [
          {
            title: "Todas las dependencias del backend se arman en un solo archivo",
            instead: "Que cada servicio creara por su cuenta lo que necesita.",
            why: "Cada clase recibe por constructor lo que usa. En las pruebas se le puede pasar una versión de prueba, y se ve de un vistazo quién depende de quién.",
            evidence: commit(codigo, "c6aa983"),
          },
        ],
        spot: { sheet: "clases", name: "Habilidad" },
      },
      {
        title: "Lo que se prueba",
        did: "Rehíce las pruebas del backend para que corran contra una base de datos real en memoria.",
        evidence: [pullRequest(codigo, 61)],
        decisions: [
          {
            title: "Probar contra una base de datos real, en memoria",
            instead: "Simular las respuestas de la base.",
            why: "Una simulación contesta lo que uno espera. Con MongoDB de verdad, las consultas mal escritas fallan en la prueba y no con alguien usándola.",
            evidence: pullRequest(codigo, 61),
          },
        ],
        spot: { sheet: "despliegue", name: "backend" },
      },
    ],
  },
  classes: {
    title: "Diagrama de clases",
    lead: "Lo dibujé a partir de los modelos del backend, que hicimos en equipo. Muestra el recorrido principal: una organización publica un proyecto, alguien se postula a un perfil y, si la aceptan, colabora. Dejé afuera los mensajes, las notificaciones y los reportes, que solo apuntan a estas clases.",
    source: {
      label: "Los modelos en el código",
      href: "https://github.com/sofiadeane/Tp-dds-CodigoAVoluntad/tree/main/packages/backend/src/models",
    },
    drawing: {
      isCode: true,
      columns: [
        [
          {
            id: "colectivo",
            name: "Colectivo",
            fields: ["nombre", "descripcion", "ubicacion", "tipoDeColectivo", "activo"],
            methods: ["cargarProyecto()"],
          },
          {
            id: "valoracion",
            name: "Valoracion",
            fields: ["evaluador", "puntaje", "comentario", "destinatario"],
          },
        ],
        [
          {
            id: "denuncia",
            name: "Denuncia",
            fields: ["descripcion", "fecha", "estado", "colaboracionId"],
          },
          {
            id: "colaboracion",
            name: "Colaboracion",
            fields: ["proyecto", "anonima", "activo", "fechaBaja", "bajaPor"],
          },
        ],
        [
          {
            id: "proyecto",
            name: "Proyecto",
            fields: [
              "titulo",
              "descripcion",
              "finalizado",
              "busquedaCerrada",
              "fechaLimiteBusqueda",
            ],
          },
          {
            id: "perfil",
            name: "Perfil",
            fields: [
              "descripcion",
              "horas",
              "tipoDeCompromiso",
              "modalidadDeColaboracion",
              "cantidadMaxima",
            ],
          },
          {
            id: "postulacion",
            name: "Postulacion",
            fields: ["colectivo, proyecto", "anonima", "estado", "fechaResolucion"],
          },
        ],
        [
          {
            id: "logro",
            name: "Logro",
            fields: ["descripcion", "porcentaje", "urlCodigoFuente"],
          },
          {
            id: "habilidad",
            name: "Habilidad",
            fields: ["titulo", "codigo", "descripcion"],
          },
          {
            id: "persona",
            name: "PersonaColaboradora",
            fields: ["nombreFantasia", "nombre, apellido", "presentacion", "contactos", "activo"],
          },
        ],
      ],
      arrows: [
        {
          from: "colectivo",
          to: "proyecto",
          label: "publica",
          many: ["1", "*"],
        },
        {
          from: "colectivo",
          to: "denuncia",
          label: "recibe",
          many: ["1", "*"],
          isPart: true,
        },
        {
          from: "proyecto",
          to: "logro",
          label: "suma",
          many: ["1", "*"],
          isPart: true,
        },
        {
          from: "proyecto",
          to: "perfil",
          label: "busca",
          many: ["1", "*"],
          isPart: true,
        },
        {
          from: "perfil",
          to: "habilidad",
          label: "pide",
          many: ["*", "*"],
        },
        {
          from: "postulacion",
          to: "perfil",
          label: "se anota",
          many: ["*", "1"],
        },
        {
          from: "postulacion",
          to: "persona",
          label: "la envía",
          many: ["*", "1"],
        },
        {
          from: "colaboracion",
          to: "perfil",
          label: "cubre",
          many: ["*", "1"],
        },
        {
          from: "colaboracion",
          to: "persona",
          label: "la hace",
          many: ["*", "1"],
        },
        {
          from: "persona",
          to: "habilidad",
          label: "tiene",
          many: ["*", "*"],
        },
        {
          from: "valoracion",
          to: "colaboracion",
          label: "puntúa",
          many: ["*", "1"],
        },
        {
          from: "denuncia",
          to: "colaboracion",
          label: "señala",
          many: ["*", "0..1"],
        },
      ],
    },
  },
  deployment: {
    title: "Diagrama de despliegue",
    lead: "Lo dibujé a partir de la configuración de Docker Compose del proyecto. A internet se asoma solo nginx: reparte lo que llega y ningún otro contenedor queda expuesto.",
    source: file("La configuración", "docker-compose.yml"),
    drawing: {
      columns: [
        [
          {
            id: "navegador",
            name: "Navegador",
            kind: "dispositivo",
            fields: ["Pantallas en React"],
            isExternal: true,
          },
          {
            id: "letsencrypt",
            name: "Let's Encrypt",
            kind: "servicio externo",
            fields: ["Da el certificado"],
            isExternal: true,
          },
        ],
        [
          {
            id: "mongo",
            name: "mongodb",
            kind: "contenedor",
            fields: ["MongoDB 7"],
          },
          {
            id: "nginx",
            name: "nginx",
            kind: "contenedor",
            fields: ["Puertos 80 y 443", "Sirve el front", "Reparte los pedidos"],
          },
          {
            id: "certbot",
            name: "certbot",
            kind: "contenedor",
            fields: ["Renueva el certificado"],
          },
        ],
        [
          {
            id: "backend",
            name: "backend",
            kind: "contenedor",
            fields: ["Node.js con Express", "Puerto 3000"],
          },
          {
            id: "keycloak",
            name: "keycloak",
            kind: "contenedor",
            fields: ["Cuentas y permisos", "Puerto 8080"],
          },
          {
            id: "postgres",
            name: "keycloak-db",
            kind: "contenedor",
            fields: ["PostgreSQL 16"],
          },
        ],
        [
          {
            id: "correo",
            name: "Correo",
            kind: "servicio externo",
            fields: ["Envía los avisos"],
            isExternal: true,
          },
          {
            id: "hcaptcha",
            name: "hCaptcha",
            kind: "servicio externo",
            fields: ["Frena a los bots"],
            isExternal: true,
          },
        ],
      ],
      groups: [
        {
          name: "Servidor con Docker Compose",
          boxes: ["nginx", "certbot", "backend", "keycloak", "postgres", "mongo"],
        },
      ],
      arrows: [
        {
          from: "navegador",
          to: "nginx",
          label: "HTTPS",
        },
        {
          from: "nginx",
          to: "backend",
          label: "/api/",
        },
        {
          from: "nginx",
          to: "keycloak",
          label: "/auth/",
        },
        {
          from: "backend",
          to: "mongo",
          label: "guarda",
        },
        {
          from: "backend",
          to: "keycloak",
          label: "valida el token",
        },
        {
          from: "backend",
          to: "correo",
          label: "SMTP",
        },
        {
          from: "backend",
          to: "hcaptcha",
          label: "consulta",
        },
        {
          from: "keycloak",
          to: "postgres",
          label: "guarda",
        },
        {
          from: "certbot",
          to: "nginx",
          label: "certificado",
        },
        {
          from: "certbot",
          to: "letsencrypt",
          label: "pide",
        },
      ],
    },
  },
};
