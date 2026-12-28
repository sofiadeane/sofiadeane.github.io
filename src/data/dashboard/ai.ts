// Cómo usa la IA, contado en dos casos.
// Los textos vienen de specs/005-dashboard/spec.md, aprobados por Sofía.

interface AiStory {
  project: string;
  title: string;
  parts: { label: string; text: string }[];
  evidence: { label: string; href: string }[];
}

const donaTrack = "https://github.com/tsorren/DonaTrack-TP-DDS/blob/main";
const codigo = "https://github.com/FMartineezz/Tp-dds-CodigoAVoluntad";

export const aiStories: AiStory[] = [
  {
    project: "codigo-a-voluntad",
    title: "Las pruebas que nunca fallaban",
    parts: [
      {
        label: "Qué pasó",
        text: "Con una entrega encima, la primera suite de pruebas se hizo con IA. En lugar de la base de datos, usaba reemplazos.",
      },
      {
        label: "Qué noté",
        text: "Yo cambiaba bastante código y ninguna prueba se rompía. Me pareció sospechoso, las abrí y vi que probaban los reemplazos, no el sistema.",
      },
      {
        label: "Qué decidí",
        text: "Rehacer la suite, también con IA, contra una base de datos real en memoria. Cuando llegó la autenticación la rehíce de nuevo: un servidor de prueba firma credenciales reales y el control de acceso no se simula.",
      },
      {
        label: "Cómo lo verifiqué",
        text: "Hoy pasan más de 790 pruebas del backend. Antes de rehacerla fallaban 417. Solo se simulan dos servicios externos: el captcha y el envío de mails.",
      },
    ],
    evidence: [
      { label: "Primera suite", href: `${codigo}/commit/fd7e763` },
      { label: "PR 61", href: `${codigo}/pull/61` },
      { label: "PR 70", href: `${codigo}/pull/70` },
      {
        label: "Las pruebas, corridas en GitHub",
        href: "https://github.com/sofiadeane/Tp-dds-CodigoAVoluntad/actions/workflows/tests.yml",
      },
    ],
  },
  {
    project: "donatrack",
    title: "Reglas antes que velocidad",
    parts: [
      {
        label: "Qué pasó",
        text: "El proyecto era muy grande y en el equipo sabíamos que íbamos a necesitar IA para llegar.",
      },
      {
        label: "Qué decidimos en equipo",
        text: "Nos reunimos a acordar reglas para los agentes y un protocolo para las personas: primero se piensa el diseño, después se desarrolla con IA comparando alternativas, queda una bitácora que se puede auditar y alguien revisa el código a mano.",
      },
      {
        label: "Qué hice",
        text: "Trabajé con ese protocolo: dejé registradas mis decisiones y las alternativas que descarté, y en varias pantallas comparé tres versiones antes de elegir.",
      },
      {
        label: "Cómo se verifica",
        text: "Las reglas están en el repositorio y, en cada cambio, una verificación automática revisa que no queden desactualizadas.",
      },
    ],
    evidence: [
      { label: "Reglas del equipo", href: `${donaTrack}/AGENTS.md` },
      { label: "Verificación", href: `${donaTrack}/.github/workflows/agent-governance.yml` },
      {
        label: "Bitácora del almacenamiento",
        href: `${donaTrack}/docs/entrega-4/donaciones/bitacora-minio.md`,
      },
      {
        label: "Comparaciones de pantallas",
        href: `${donaTrack}/docs/interfaz/pulido-2026-12-12.md`,
      },
    ],
  },
];
