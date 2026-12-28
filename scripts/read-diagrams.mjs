// Lee los diagramas de clases de DonaTrack y los guarda como datos, para que la web los
// pueda dibujar y recorrer: src/data/diagrams/donatrack/<servicio>.json
//
// Cada diagrama es un SVG que PlantUML armó en el repositorio del equipo, con todas las
// clases en una sola lámina. De ahí salen las clases, lo que tienen adentro y con quién se
// conectan. El lugar de cada una se calcula acá, paquete por paquete (arrange-sheet.mjs): lo
// que se conecta con otro paquete atraviesa el borde y termina en una etiqueta.
//
// Se corre a mano, solo si cambian los diagramas, y tarda unos minutos:
//   node scripts/read-diagrams.mjs <carpeta de DonaTrack>/docs/arquitectura/diagramas
// Al final se puede agregar qué servicios rehacer; si no, son todos.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createTag } from "../src/charts/card.ts";
import { arrangeMap } from "./arrange-map.mjs";
import { arrangeSheet } from "./arrange-sheet.mjs";

const [source, ...only] = process.argv.slice(2);
if (!source) throw new Error("Falta la carpeta con los diagramas de DonaTrack");

const services = [
  "donaciones",
  "logistica",
  "incentivos",
  "notificaciones",
  "cliente-liviano",
  "gateway",
  "auth",
  "common-lib",
];
const TRIES = 4;
const target = new URL("../src/data/diagrams/donatrack/", import.meta.url);

// Los nombres largos de los paquetes, más cortos y con sus acentos.
const names = {
  "KEYCLOAK :: org.keycloak.email(.freemarker) (externo)": "Keycloak",
  "JAVA (externo)": "Java",
  "JAVA / SPRING / OPENTELEMETRY (externo)": "Java, Spring y OpenTelemetry",
  "COMMON_LIB :: grupo5.common.seguridad (externo)": "Biblioteca común",
  "SPRING / JAKARTA (externo)": "Spring y Jakarta",
  "grupo5.auth.correo": "Correo",
  "grupo5.gateway.seguridad": "Seguridad",
  OPENAPI_SHEDLOCK_TESTING: "OpenAPI, ShedLock y pruebas",
  RESPONSES_HANDLERS: "Respuestas y errores",
  CATEGORIAS: "Categorías",
  SEGMENTACION: "Segmentación",
  ALGORITMOS_ASIGNACION: "Algoritmos de asignación",
  LOGISTICA: "Logística",
  DIRECCION: "Dirección",
  PLANIFICACION: "Planificación",
  METRICAS: "Métricas",
  LIMITE_DE_SOLICITUDES: "Límite de solicitudes",
  INTEGRACION_SESION: "Integración de la sesión",
  VISTAS_MAQUETA: "Vistas de maqueta",
  REST: "REST",
  WEB: "Web",
  EVENTS: "Eventos",
  EXCEPTIONS: "Excepciones",
  REPOSITORIES: "Repositorios",
  LOGGING: "Registros",
};
const nameOf = (raw) => names[raw] ?? (raw[0] + raw.slice(1).toLowerCase()).replaceAll("_", " ");

// El color de cada clase dice qué es (common/tema-clases.puml). El resto son comunes.
const kinds = {
  "#C9F2C7": "abstract", // o interfaz
  "#B5F3EC": "abstract", // con un método plantilla
  "#D6EBFF": "enum",
  "#E3E5E8": "external",
};
const signs = { PRIVATE: "−", PUBLIC: "+", PROTECTED: "#", PACKAGE: "~" };

const round = (number) => Math.round(number * 10) / 10;
const decode = (text) =>
  text
    .replaceAll(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&amp;", "&");
const attributes = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]),
  );

/** Los grupos de un tipo: sus atributos y lo que tienen adentro. */
const groupsOf = (svg, type) =>
  svg
    .split(/(?=<g class="(?:entity|cluster|link)")/)
    .filter((part) => part.startsWith(`<g class="${type}"`))
    .map((part) => ({ ...attributes(part.slice(0, part.indexOf(">"))), part }));

const textsOf = (part) =>
  [...part.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map(([, tag, text]) => ({
    ...attributes(tag),
    text: decode(text).trim(),
  }));

/** Una clase: su lugar en el original, su nombre y sus renglones, separados en partes. */
function readClass({ id, part, "data-qualified-name": path }) {
  const [box, ...rects] = [...part.matchAll(/<rect ([^>]*)\/>/g)].map(([, tag]) => attributes(tag));
  const [x, y, width, height] = [box.x, box.y, box.width, box.height].map(Number);
  // Antes de cada renglón, un dibujito dice si es público o privado: acá pasa a ser un signo.
  const marks = [...part.matchAll(/data-visibility-modifier="([A-Z]+)_\w+">\s*<\w+ ([^>]*)/g)].map(
    ([, name, tag]) => {
      const { y, height, cy, points } = attributes(tag);
      const middle = cy ?? (points ? points.split(",")[1].split(" ")[0] : Number(y) + height / 2);
      return { sign: signs[name], y: Number(middle) };
    },
  );
  const rules = [...part.matchAll(/<line ([^>]*)\/>/g)].map(([, tag]) =>
    Number(attributes(tag).y1),
  );
  const texts = textsOf(part).filter(({ text }) => text);
  const isTitle = (text) => text["font-weight"] === "700" && (!rules[0] || text.y < rules[0]);
  const title = texts.filter(isTitle).map(({ text }) => text);
  const stereotypes = title.filter((text) => text.startsWith("«"));
  // El tipo genérico viene aparte, en un recuadro: AbstractSegmentador y K.
  const [name, generic] = title.filter((text) => !text.startsWith("«"));
  const lines = texts
    .filter((text) => !isTitle(text))
    .map(({ y, text, ...rest }) => {
      const mark = marks.find((mark) => Math.abs(mark.y - y) < 9);
      const isItalic = Boolean(rest["font-style"]) || undefined;
      return { y: Number(y), text: `${mark ? `${mark.sign} ` : ""}${text}`, isItalic };
    });
  return {
    id,
    package: path.split(".")[0],
    name: name && (generic ? `${name}<${generic}>` : name),
    stereotype: stereotypes.join(" ").replaceAll("» «", ", ") || undefined,
    kind: kinds[box.fill] ?? kinds[rects[0]?.fill],
    area: { x, y, width, height },
    sections: rules.map((rule, i) =>
      lines
        .filter(({ y }) => y > rule && y < (rules[i + 1] ?? Infinity))
        .map(({ text, isItalic }) => ({ text, isItalic })),
    ),
  };
}

const pointsOf = (points) => points.split(/[ ,]+/).map(Number);

/** A cuánto está un punto de una caja. */
const distance = ([px, py], { x, y, width, height }) =>
  Math.hypot(Math.max(x - px, 0, px - x - width), Math.max(y - py, 0, py - y - height));

/**
 * Una conexión: quién usa a quién, qué punta lleva cada extremo y sus textos. En el original
 * algunas están escritas al revés, así que el sentido lo dicen las puntas.
 */
function readLink({ part, ...link }, find) {
  const ends = [link["data-entity-1"], link["data-entity-2"]];
  const boxes = ends.map((id) => find(id));
  if (!boxes[0] || !boxes[1]) return [];
  const type = link["data-link-type"];
  const closest = (point) =>
    distance(point, boxes[0].area) <= distance(point, boxes[1].area) ? 0 : 1;
  const heads = [...part.matchAll(/<polygon ([^>]*)\/>/g)].map(([, tag]) => {
    const { points, fill } = attributes(tag);
    const all = pointsOf(points);
    const [tip, back] = [all.slice(0, 2), all.slice(4, 6)];
    // Un rombo es más largo que una flecha, que tiene una muesca atrás.
    const isDiamond = Math.hypot(tip[0] - back[0], tip[1] - back[1]) > 8;
    const kind = type === "extension" ? "triangle" : isDiamond ? "diamond" : "arrow";
    return { end: closest(tip), kind, isFull: fill !== "none" || undefined };
  });
  const ring = part.match(/<ellipse cx="([\d.]+)" cy="([\d.]+)"/);
  if (ring) heads.push({ end: closest(ring.slice(1).map(Number)), kind: "ring" });

  const used = heads.find(({ kind }) => kind === "triangle" || kind === "arrow");
  const whole = heads.find(({ kind }) => kind === "diamond" || kind === "ring");
  const to = used ? used.end : whole ? 1 - whole.end : 1;
  const nameOf = (end) => (end === to ? "to" : "from");
  return [
    {
      from: ends[1 - to],
      to: ends[to],
      isParent: type === "extension" || undefined,
      isDashed: part.includes("stroke-dasharray:7") || undefined,
      heads: heads.map(({ end, ...head }) => ({ at: nameOf(end), ...head })),
      labels: textsOf(part)
        .filter(({ text }) => text)
        .map(({ x, y, text }) => ({
          text,
          at: /^[\d.*]+$/.test(text) ? nameOf(closest([Number(x), Number(y)])) : "middle",
        })),
    },
  ];
}

/** Un paquete ya ordenado: cada clase, cada cable y cada etiqueta en su lugar. */
function readPackage({ id, raw }, all, links, placeOf) {
  const find = (id) => all.find((entity) => entity.id === id);
  const classes = all.filter((entity) => entity.package === id);
  const isInside = (end) => find(end).package === id;
  const own = links.filter(({ from, to }) => isInside(from) || isInside(to));
  const outside = own.flatMap(({ from, to }) => [from, to]).filter((end) => !isInside(end));
  const tags = [...new Set(outside)].map((end) => {
    const { name, package: other } = find(end);
    return { id: end, name, package: other, place: placeOf(other) };
  });
  // Si algo se cruza o un texto no tiene lugar, se busca de nuevo desde otro punto de partida.
  let best;
  for (let seed = 1; seed <= TRIES; seed++) {
    const found = arrangeSheet({ classes, links: own, tags }, seed);
    if (!best || found.cost < best.cost) best = found;
    if (best.routing.crossings + best.labels.covered === 0) break;
  }
  const { sheet, routing, labels, cardOf } = best;
  const report = `${routing.crossings} cruces (${routing.tight} pegados), ${routing.clashes} encimados, ${labels.covered} textos tapados`;
  console.log(`  ${nameOf(raw)}: ${classes.length} clases, ${own.length} cables, ${report}`);
  return {
    id,
    name: nameOf(raw),
    isExternal: raw.includes("(externo)") || undefined,
    width: sheet.width,
    height: sheet.height,
    classes: sheet.boxes.map(({ id, x, y, width }) => {
      const { name, kind } = find(id);
      const { title, titles, rules, lines, height } = cardOf(id, width);
      const lined = lines.map((line) => ({ ...line, y: round(line.y) }));
      const [tops, cuts] = [titles.map(round), rules.map(round)];
      return {
        id,
        name,
        kind,
        x,
        y,
        width,
        height,
        title,
        titles: tops,
        rules: cuts,
        lines: lined,
      };
    }),
    links: own.map(({ from, to, isDashed, heads }, i) => ({
      from,
      to,
      isDashed,
      heads,
      points: routing.paths[i].map(({ x, y }) => [x, y]),
      labels: labels.labels
        .filter(({ link }) => link === i)
        .map(({ text, x, y, isOver }) => ({ text, x: round(x), y: round(y), isOver })),
    })),
    tags: sheet.tags.map(({ id, x, y, width, height }) => ({
      ...tags.find((tag) => tag.id === id),
      title: createTag({ name: find(id).name }, width).title,
      x,
      y,
      width,
      height,
    })),
  };
}

function readService(service) {
  const svg = readFileSync(`${source}/${service}/svg/clases-${service}.svg`, "utf8");
  const clusters = groupsOf(svg, "cluster").map((cluster) => ({
    id: cluster["data-qualified-name"],
    raw: textsOf(cluster.part)[0].text,
  }));
  const all = groupsOf(svg, "entity")
    .filter((entity) => /^P_(?!.*\.GMN)/.test(entity["data-qualified-name"])) // sin las notas
    .map(readClass)
    .filter(({ name }) => name);
  const find = (id) => all.find((entity) => entity.id === id);
  const links = groupsOf(svg, "link").flatMap((link) => readLink(link, find));
  const placeOf = (id) => nameOf(clusters.find((cluster) => cluster.id === id).raw);
  const packages = clusters.map((cluster) => readPackage(cluster, all, links, placeOf));

  const ends = links
    .map(({ from, to }) => [find(from).package, find(to).package])
    .filter(([from, to]) => from !== to)
    .map((ends) => ends.join(">"));
  const uses = [...new Set(ends)].map((end) => {
    const [from, to] = end.split(">");
    return { from, to, count: ends.filter((other) => other === end).length };
  });
  return { packages, map: arrangeMap(packages, uses) };
}

mkdirSync(target, { recursive: true });
for (const service of only.length > 0 ? only : services) {
  const data = readService(service);
  writeFileSync(new URL(`${service}.json`, target), `${JSON.stringify(data)}\n`);
  const classes = data.packages.reduce((sum, { classes }) => sum + classes.length, 0);
  console.log(`${service}: ${data.packages.length} paquetes, ${classes} clases`);
}
