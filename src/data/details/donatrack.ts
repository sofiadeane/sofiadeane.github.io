// DonaTrack: las decisiones salen de los registros del repositorio (docs/adr) y los
// diagramas, de la documentación de la entrega final.
import { commit, donaTrack, pullRequest } from "../projects";
import type { Decision, Detail } from "./types";

const record = (file: string) => ({
  label: "Registro de la decisión",
  href: `https://github.com/${donaTrack}/blob/main/docs/adr/${file}.md`,
});

const team: Decision[] = [
  {
    title: "Cuatro microservicios: Donaciones, Logística, Incentivos y Notificaciones",
    instead: "Un único sistema dividido en módulos.",
    why: "Logística se tenía que poder desplegar aparte, y una falla en un servicio no tenía que frenar a los demás.",
    evidence: record("20261009-estilo-de-microservicios-con-capas-y-puertos-y-adaptadores"),
  },
  {
    title: "Una base por servicio, en un mismo PostgreSQL",
    instead: "Una base compartida, o un motor por servicio.",
    why: "Cada servicio es dueño de sus datos, sin tener que mantener varios motores.",
    evidence: record("20261028-base-de-datos-por-servicio-en-el-mismo-motor-postgresql"),
  },
  {
    title: "Logística guarda en MongoDB",
    instead: "Couchbase o una base en la nube.",
    why: "La entrega pedía una base de documentos, y MongoDB es la que se ve en la materia.",
    evidence: record("logistica-service/20261025-persistencia-documental-de-logistica-en-mongodb"),
  },
  {
    title: "Los servicios se avisan con mensajes, por RabbitMQ",
    instead: "Que Donaciones le pregunte a Logística cada tanto.",
    why: "Si un servicio está caído, los mensajes lo esperan en la cola.",
    evidence: record(
      "logistica-service/20260703-uso-de-rabbitmq-para-la-comunicacion-entre-logistica-y-los-demas-servicios",
    ),
  },
  {
    title: "El mensaje se guarda junto con el cambio y se envía después (Outbox)",
    instead: "Enviarlo en el momento y deshacer a mano si algo falla.",
    why: "Nunca queda un cambio guardado sin su mensaje, ni un mensaje de algo que no se guardó.",
    evidence: record("20260901-patron-transactional-outbox-para-consistencia-eventual"),
  },
  {
    title: "Las pantallas se arman en el servidor, con Thymeleaf y HTMX",
    instead: "Una aplicación en React o Vue.",
    why: "La entrega pedía un motor de plantillas. Además, el token de la sesión nunca llega al navegador.",
    evidence: record(
      "cliente-liviano/20261030-stack-del-cliente-liviano-thymeleaf-htmx-pico-tokens-y-mapas",
    ),
  },
  {
    title: "Keycloak para las cuentas y los permisos",
    instead: "Un servidor de autenticación propio.",
    why: "Es más rápido y más seguro que programar uno.",
    evidence: record("auth-service/20261104-proveedor-de-identidad-keycloak"),
  },
  {
    title: "El token se valida en la entrada y otra vez en cada servicio",
    instead: "Validarlo solo en la entrada.",
    why: "Si alguien llega a un servicio sin pasar por la entrada, tampoco puede usarlo.",
    evidence: record("20261107-api-gateway-validacion-jwt-en-doble-capa-y-rutas-publicas"),
  },
  {
    title: "Docker Swarm en un servidor, con dos copias de los servicios",
    instead: "Kubernetes.",
    why: "Si se cae una copia, la otra sigue atendiendo, sin la complejidad de Kubernetes.",
    evidence: record("20261118-despliegue-en-docker-swarm-de-un-nodo-con-replicas"),
  },
];

export const donatrack: Detail = {
  video: { id: "DBoPJlJHL2M", label: "La demo en video", poster: "donatrack-portada.png" },
  screens: [
    {
      file: "donatrack-inicio.png",
      alt: "Inicio de quien dona, con tres columnas: para tener en cuenta, en camino y ya llegó.",
      caption: "Quien dona ve en qué anda cada donación.",
    },
    {
      file: "donatrack-misiones.png",
      alt: "Un invernadero dibujado, con una planta por cada misión y las insignias abajo.",
      caption: "Las misiones: cada una hace crecer una planta.",
    },
    {
      file: "donatrack-asignaciones.png",
      alt: "Pendientes: una tabla con las donaciones propuestas para cada necesidad y los botones para aprobar o descartar.",
      caption: "La administración aprueba o descarta cada propuesta.",
    },
    {
      file: "donatrack-mapa.png",
      alt: "Mapa de Buenos Aires con un número en cada lugar donde se confirmaron entregas.",
      caption: "El mapa público de las entregas confirmadas.",
    },
  ],
  summary: {
    does: "Acompaña cada donación desde que se carga hasta que llega: propone a qué organización le sirve, organiza el viaje y le muestra a quien donó en qué anda.",
    did: "Trabajé en el backend y el diseño, en un equipo de nueve. Programé el cálculo que propone a quién asignar cada donación y el pedido de entregas a los transportes. También hice la estética final de las pantallas.",
  },
  journey: {
    title: "El camino de una donación",
    lead: "Lo que hice en cada parada y las decisiones que registré: tres las tomamos en equipo y dos las tomé yo.",
    steps: [
      {
        title: "Se carga",
        did: "Quienes donan se pueden cargar desde una planilla. Hice que el sistema reconozca a quien ya estaba, sin traer a todas las personas por cada fila. También guardé las planillas y las fotos en un lugar privado: antes se podía leer cualquier archivo del servidor.",
        evidence: [commit(donaTrack, "630aba1"), pullRequest(donaTrack, 908)],
        decisions: [
          {
            title: "Repetir algunos datos a propósito en la base de Donaciones",
            instead: "Una base sin ningún dato repetido.",
            why: "El algoritmo busca todos los días las donaciones en depósito. Con el estado actual guardado, no tiene que reconstruirlo desde el historial. Cada dato repetido se escribe en un solo lugar, para que no se contradiga.",
            evidence: record(
              "donaciones-service/20261022-desnormalizaciones-del-modelo-relacional-de-donaciones",
            ),
          },
        ],
        image: {
          file: "donatrack-importaciones.png",
          alt: "Importaciones de donantes: una planilla terminada, con tres personas actualizadas.",
          caption: "La importación de donantes.",
        },
        spot: { sheet: "donaciones/P_DONANTES", name: "DonanteParser" },
      },
      {
        title: "Se asigna",
        did: "Programé el cálculo que propone qué donación asignar a cada necesidad. Una persona aprueba o descarta cada propuesta.",
        evidence: [pullRequest(donaTrack, 574)],
        decisions: [
          {
            title: "Un mismo recorrido para todos los algoritmos de asignación (Template Method)",
            instead: "Que cada algoritmo repitiera el recorrido entero.",
            why: "Lo único que cambia entre algoritmos es qué donaciones sirven para cada necesidad. El resto está escrito una sola vez, y sumar uno nuevo es escribir solo ese filtro.",
            evidence: record("donaciones-service/20260615-template-method-algoritmo-asignacion"),
          },
          {
            title: "Una lista de algoritmos, cada uno con su nombre (Strategy)",
            instead: "Llamar a cada clase a mano o por su posición en la lista.",
            why: "El código dice qué algoritmo corre en cada paso, y se puede agregar otro sin tocar a quien los usa.",
            evidence: record("donaciones-service/20260615-strategy-gestor-algoritmos"),
          },
        ],
        image: {
          file: "donatrack-asignaciones.png",
          alt: "Las propuestas de asignación, con los botones para aprobar o descartar.",
          caption: "Las propuestas del algoritmo.",
        },
        spot: { sheet: "donaciones/P_ALG", name: "AlgoritmoAsignacion" },
      },
      {
        title: "Viaja",
        did: "Programé el pedido de entregas: si un transporte lo rechaza, pasa al siguiente; si no responde, reintenta.",
        evidence: [commit(donaTrack, "ff4d43b")],
        decisions: [
          {
            title: "Un intermediario que elige a qué servicio de logística pedirle cada entrega",
            instead: "Avisar a todos los que escuchan y que cada uno decida.",
            why: "Si dos servicios escuchaban el mismo aviso, los dos creaban la entrega. Ahora el pedido va a uno solo: si lo rechaza, pasa al siguiente; si no responde, se reintenta con el mismo, porque pudo haberle llegado.",
            evidence: record("20261007-broker-de-integracion-con-logistica"),
          },
        ],
        image: {
          file: "donatrack-flota.png",
          alt: "Un camión en ruta, con las donaciones que lleva y su chofer.",
          caption: "Un camión en viaje.",
        },
        spot: { sheet: "donaciones/P_LOG", name: "SolicitudEntrega" },
      },
      {
        title: "Se ve",
        did: "Hice el prototipo navegable y la estética final, con guías para quien entra por primera vez. La lista de organizaciones pide todo en una sola consulta en lugar de dos.",
        evidence: [
          { label: "Prototipo", href: "https://sofiadeane.github.io/frontend-donatrack/" },
          pullRequest(donaTrack, 979),
          pullRequest(donaTrack, 1022),
        ],
        decisions: [
          {
            title: "Una clave propia para elegir de dónde lee sus datos la pantalla con GraphQL",
            instead: "Usar la clave que ya compartían tres pantallas.",
            why: "Así cambia una sola pantalla, la configuración dice la verdad y volver a REST es cambiar una línea.",
            evidence: record(
              "cliente-liviano/20261130-adaptador-graphql-de-entidades-y-necesidades-con-clave-propia-y-armado-compartido",
            ),
          },
        ],
        image: {
          file: "donatrack-inicio.png",
          alt: "Las donaciones de una persona, separadas en pendientes, en camino y entregadas.",
          caption: "Lo que ve quien dona.",
        },
        spot: { sheet: "cliente-liviano/P_REST", name: "PublicoEntidadesGraphQl" },
      },
    ],
  },
  decisions: { title: "Otras decisiones que tomamos en equipo", list: team },
  classes: {
    title: "Diagrama de clases",
    lead: "Cada servicio, separado en paquetes. Tocá uno para abrirlo.",
    services: [
      { id: "donaciones", name: "Donaciones" },
      { id: "logistica", name: "Logística" },
      { id: "incentivos", name: "Incentivos" },
      { id: "notificaciones", name: "Notificaciones" },
      { id: "cliente-liviano", name: "Pantallas" },
      { id: "gateway", name: "Gateway" },
      { id: "auth", name: "Autenticación" },
      { id: "common-lib", name: "Biblioteca común" },
    ],
    source: {
      label: "Los hicimos en equipo y están en el repositorio",
      href: `https://github.com/${donaTrack}/tree/main/docs/arquitectura/diagramas`,
    },
  },
  deployment: {
    title: "Diagrama de componentes",
    lead: "Es el que hicimos en equipo para la entrega. El navegador entra a dos lugares: las pantallas y el inicio de sesión.",
    source: {
      label: "Está en el repositorio, con los demás",
      href: `https://github.com/${donaTrack}/tree/main/docs/arquitectura/diagramas`,
    },
    original: {
      file: "donatrack-componentes.svg",
      width: 2780,
      height: 1900,
      alt: "Diagrama de componentes de DonaTrack: el navegador, las pantallas, el gateway, la autenticación, los cuatro servicios de negocio y las bases, la mensajería y los archivos que usan.",
      pieces: [
        {
          name: "Navegador Web",
          relations: [
            "HTTPS vía túnel → Servicio de Vistas",
            "HTTPS vía túnel, para iniciar sesión → Servicio de Autenticación",
          ],
        },
        {
          name: "Servicio de Vistas",
          content: "el Cliente Liviano; guarda en una base propia de PostgreSQL",
          relations: [
            "HTTP → API Gateway",
            "OIDC → Servicio de Autenticación",
            "métricas → Observabilidad",
          ],
        },
        {
          name: "Servicio de Autenticación",
          content:
            "Keycloak con una extensión propia; guarda en su base de PostgreSQL y publica sus correos por AMQP",
          relations: [],
        },
        {
          name: "API Gateway",
          relations: [
            "HTTP/REST → Servicios de negocio",
            "RESP → Rate limiting",
            "usa las claves (JWKS) → Servicio de Autenticación",
            "métricas, trazas y registros → Observabilidad",
          ],
        },
        { name: "Rate limiting", content: "Redis", relations: [] },
        {
          name: "Servicios de negocio",
          content: "Donaciones, Notificaciones, Logística e Incentivos",
          relations: [
            "usan las claves (JWKS) → Servicio de Autenticación",
            "AMQP → Message Broker",
            "métricas, trazas y registros → Observabilidad",
          ],
        },
        {
          name: "Servicio de Donaciones",
          content: "con un broker para la integración logística; además de REST, atiende GraphQL",
          relations: [
            "JDBC → PostgreSQL",
            "S3 → MinIO",
            "HTTP, opcional y solo en la demo → Proveedor de Logística Externo",
          ],
        },
        {
          name: "Servicio de Notificaciones",
          content: "con adapters simulados de SMS, WhatsApp y correo",
          relations: ["JDBC → PostgreSQL"],
        },
        {
          name: "Servicio de Logística",
          content: "con un planificador de rutas simulado",
          relations: ["TCP/IP → MongoDB", "S3 → MinIO", "HTTP, con el resultado → a sí mismo"],
        },
        {
          name: "Servicio de Incentivos",
          relations: ["JDBC → PostgreSQL", "S3 → MinIO", "HTTP (webhooks) → N8N"],
        },
        { name: "N8N", content: "automatización", relations: ["HTTPS → Red Social"] },
        { name: "Red Social", content: "simulada con httpbin.org", relations: [] },
        { name: "Proveedor de Logística Externo", relations: [] },
        { name: "PostgreSQL", content: "una base por servicio", relations: [] },
        { name: "MongoDB", content: "solo de Logística", relations: [] },
        { name: "Message Broker", content: "RabbitMQ", relations: [] },
        { name: "MinIO", content: "almacenamiento de archivos", relations: [] },
        { name: "Observabilidad", content: "Grafana otel-lgtm", relations: [] },
      ],
    },
  },
};
