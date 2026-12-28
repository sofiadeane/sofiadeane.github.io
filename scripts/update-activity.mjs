// Trae de GitHub la actividad de Sofía y la guarda para el tablero.
// Uso: npm run update:dashboard. En GitHub corre solo, todos los días (publish.yml).
//
// Si algo falla, termina sin escribir nada: el tablero conserva los últimos datos buenos.
import { execFile } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { promisify } from "node:util";
import { format } from "prettier";
import { authorNames, otherRepos, others, sources, user } from "../src/data/dashboard/sources.ts";
import { technologies } from "../src/data/dashboard/technologies.ts";

const OUTPUT = "src/data/dashboard/activity.json";
const CHANGES = "src/data/dashboard/changes.json";
const CACHE = "node_modules/.cache/activity"; // copias de los repositorios, para bajar solo lo nuevo

// Lo que no es código escrito a mano: dependencias, generados, datos, imágenes y documentación.
const NOT_CODE = [
  /(^|\/)(node_modules|dist|build|target|vendor|libs?|docs)\//,
  /(^|\/)(package-lock\.json|yarn\.lock|pnpm-lock\.yaml|LICENSE)$/,
  /\.(json|csv|xlsx?|map|svg|png|jpe?g|pdf|puml|drawio|md|min\.js|min\.css)$/,
];

/** Código de otras personas o generado: no dice nada del stack de Sofía. */
const NOT_OWN = /(^|\/)(node_modules|dist|build|target|vendor|libs?)\/|\.min\.(js|css)$/;

const run = promisify(execFile);
const gitOptions = {
  maxBuffer: 1024 * 1024 * 1024,
  env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
};
const git = async (dir, ...args) => {
  const command = ["-C", dir, "-c", "core.quotePath=false", ...args];
  return (await run("git", command, gitOptions)).stdout;
};

// La clave solo sirve para leer y nunca se guarda ni se muestra.
const token = process.env.GITHUB_TOKEN ?? (await run("gh", ["auth", "token"])).stdout.trim();

/** Le pregunta a GitHub por los datos de Sofía. */
async function askGitHub(fields) {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}` },
    body: JSON.stringify({ query: `{ user(login: "${user}") { ${fields} } }` }),
    signal: AbortSignal.timeout(60_000),
  });
  const { data, errors } = await response.json();
  if (!response.ok || errors) throw new Error(`GitHub: ${errors?.[0].message ?? response.status}`);
  return data.user;
}

const projectOf = (repo) => sources.find((source) => source.repo === repo)?.id ?? others.id;
const localDate = (iso) =>
  new Date(iso).toLocaleDateString("sv-SE", { timeZone: "America/Argentina/Buenos_Aires" });

/** Contribuciones por mes y revisiones a pull requests de otras personas. */
async function fetchCalendar() {
  const { contributionsCollection } = await askGitHub("contributionsCollection{contributionYears}");
  const thisMonth = localDate(Date.now()).slice(0, 7);

  // Hasta el año actual, aunque todavía no tenga nada: así el 1 de enero ya se ve enero.
  const firstYear = Math.min(...contributionsCollection.contributionYears);
  const span = Number(thisMonth.slice(0, 4)) - firstYear + 1;
  const years = await Promise.all(
    Array.from({ length: span }, async (_, i) => {
      const year = firstYear + i;
      const months = Array.from({ length: 12 }, (_, i) => `${year}-${`${i + 1}`.padStart(2, "0")}`);
      const queries = months.map((month, i) => {
        const lastDay = new Date(Date.UTC(year, i + 1, 0)).getUTCDate();
        return `m${i}: contributionsCollection(from: "${month}-01T00:00:00Z", to: "${month}-${lastDay}T23:59:59Z") {
          restrictedContributionsCount
          contributionCalendar { totalContributions }
          pullRequestReviewContributions(first: 100) {
            totalCount
            nodes { occurredAt pullRequest { number author { login } repository { nameWithOwner isPrivate } } }
          }
        }`;
      });
      const answer = await askGitHub(queries.join("\n"));
      return months.map((month, i) => ({ month, ...answer[`m${i}`] }));
    }),
  );
  const months = years.flat().sort((a, b) => a.month.localeCompare(b.month));

  const contributions = months
    .map((entry) => ({
      month: entry.month,
      total: entry.contributionCalendar.totalContributions,
      private: entry.restrictedContributionsCount, // solo la cantidad: GitHub no dice de qué
    }))
    .filter(({ month }) => month <= thisMonth);
  const firstActive = contributions.findIndex(({ total }) => total > 0);

  const reviews = months.flatMap(({ month, pullRequestReviewContributions: found }) => {
    if (found.totalCount > found.nodes.length) throw new Error(`Faltan revisiones de ${month}`);
    return found.nodes
      .filter(({ pullRequest }) => !pullRequest.repository.isPrivate)
      .filter(({ pullRequest }) => pullRequest.author?.login !== user)
      .map(({ occurredAt, pullRequest }) => ({
        project: projectOf(pullRequest.repository.nameWithOwner),
        repo: pullRequest.repository.nameWithOwner,
        pull: pullRequest.number,
        date: localDate(occurredAt),
      }));
  });
  return { contributions: contributions.slice(firstActive), reviews };
}

/** Los pull requests públicos que abrió Sofía. Los cerrados sin integrar no cuentan. */
async function fetchPullRequests() {
  const found = [];
  let after = "null";
  do {
    const { pullRequests } = await askGitHub(`
      pullRequests(first: 50, after: ${after}, states: [OPEN, MERGED]) {
        pageInfo { hasNextPage endCursor }
        nodes {
          number state createdAt mergedAt
          repository { nameWithOwner isPrivate }
          reviews(first: 50) { nodes { author { login __typename } } }
          commits(last: 1) { nodes { commit { statusCheckRollup { state } } } }
        }
      }`);
    found.push(...pullRequests.nodes);
    after = pullRequests.pageInfo.hasNextPage ? `"${pullRequests.pageInfo.endCursor}"` : null;
  } while (after);

  return found
    .filter(({ repository }) => !repository.isPrivate)
    .map((pull) => ({
      project: projectOf(pull.repository.nameWithOwner),
      repo: pull.repository.nameWithOwner,
      number: pull.number,
      state: pull.state.toLowerCase(),
      date: localDate(pull.mergedAt ?? pull.createdAt),
      // Alguien más del equipo lo revisó. No se guarda quién.
      reviewed: pull.reviews.nodes.some(
        ({ author }) => author?.__typename === "User" && author.login !== user,
      ),
      // Corrió alguna verificación automática.
      checked: Boolean(pull.commits.nodes[0]?.commit.statusCheckRollup),
    }));
}

/** Baja la rama principal y los pull requests abiertos. Devuelve la carpeta. */
async function download(repo, { code = repo, openPulls = [] } = {}) {
  const dir = `${CACHE}/${code.replace("/", "__")}`;
  await run("git", ["init", "--quiet", "--bare", dir]);
  // Sin credenciales a propósito: si un repositorio es privado, falla en lugar de publicarse.
  const fetchFrom = (from, refs) =>
    git(
      dir,
      ...["-c", "credential.helper=", "fetch", "--quiet", "--no-tags"],
      ...[`https://github.com/${from}.git`, ...refs],
    );
  await fetchFrom(code, ["+HEAD:refs/heads/main"]);
  if (openPulls.length > 0) {
    await fetchFrom(
      repo,
      openPulls.map((number) => `+refs/pull/${number}/head:refs/pull/${number}`),
    );
  }
  return dir;
}

/** Los commits de Sofía en un rango, sin las uniones de ramas, con los archivos que tocó cada uno. */
async function readCommits(dir, range) {
  const log = await git(
    dir,
    ...["log", ...range, "--no-merges", "--date=short", "--format=%x00%H%x09%an%x09%ad%x09%s"],
    ...["-M", "--raw", "--numstat", "--no-abbrev"],
  );
  return log
    .split("\0")
    .slice(1)
    .map((entry) => entry.split("\n"))
    .map(([header, ...body]) => {
      const [sha, author, date, subject] = header.split("\t");
      return { sha, author, date, subject, body: body.filter(Boolean) };
    })
    .filter(({ author }) => authorNames.includes(author));
}

/**
 * Suma las líneas de un commit. Git da dos listas en el mismo orden:
 * qué le pasó a cada archivo (":… A	ruta") y cuántas líneas ("agregadas	borradas	ruta").
 */
function countLines({ sha, body }) {
  const files = body.filter((line) => line.startsWith(":"));
  const counts = body.filter((line) => !line.startsWith(":"));
  if (files.length !== counts.length) throw new Error(`No se pudieron contar las líneas de ${sha}`);

  const lines = { inNewFiles: 0, inExistingFiles: 0, deleted: 0 };
  files.forEach((file, i) => {
    const [info, ...paths] = file.split("\t");
    const [added, deleted] = counts[i].split("\t");
    const isBinary = added === "-";
    if (isBinary || NOT_CODE.some((pattern) => pattern.test(paths.at(-1)))) return;
    const isNew = info.split(" ").at(-1) === "A";
    lines[isNew ? "inNewFiles" : "inExistingFiles"] += Number(added);
    lines.deleted += Number(deleted);
  });
  return lines;
}

/** El contenido de varios archivos de una vez. Se piden por su identificador en Git. */
async function readFiles(dir, ids) {
  const contents = new Map();
  if (ids.length === 0) return contents;
  const reading = run("git", ["-C", dir, "cat-file", "--batch"], {
    ...gitOptions,
    encoding: "buffer",
  });
  reading.child.stdin.end(`${ids.join("\n")}\n`);
  const { stdout } = await reading;

  // Git responde "id tipo tamaño", el contenido y un salto de línea, uno atrás del otro.
  for (let start = 0; start < stdout.length;) {
    const end = stdout.indexOf("\n", start);
    const [id, kind, size] = stdout.toString("utf8", start, end).split(" ");
    if (kind !== "blob") throw new Error(`Falta el archivo ${id}`);
    start = end + 1 + Number(size) + 1;
    contents.set(id, stdout.toString("utf8", end + 1, start - 1));
  }
  return contents;
}

/** Suma a cada commit las tecnologías que usan los archivos que tocó. */
async function addTechnologies(dir, commits) {
  const filesOf = ({ body }) =>
    body
      .filter((line) => line.startsWith(":"))
      .map((line) => line.split("\t"))
      .map(([info, ...paths]) => ({ info: info.split(" "), path: paths.at(-1) }))
      .filter(({ info, path }) => info[4] !== "D" && info[1] !== "160000" && !NOT_OWN.test(path))
      .map(({ info, path }) => ({ id: info[3], path }));

  const byName = (path) => technologies.filter((technology) => technology.path.test(path));
  const toRead = commits
    .flatMap(filesOf)
    .filter(({ path }) => byName(path).some(({ content }) => content));
  const contents = await readFiles(dir, [...new Set(toRead.map(({ id }) => id))]);

  return commits.map((commit) => {
    const used = filesOf(commit).flatMap(({ id, path }) =>
      byName(path).filter(({ content }) => !content || content.test(contents.get(id))),
    );
    return {
      ...commit,
      tech: technologies.filter((one) => used.includes(one)).map(({ id }) => id),
    };
  });
}

/** Todo lo de un proyecto que se lee de su código. */
async function readProject({ id, repo, code = repo }, pullRequests) {
  const pulls = pullRequests
    .filter((pull) => pull.repo === repo)
    .sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number);
  const openPulls = pulls.filter(({ state }) => state === "open").map(({ number }) => number);
  const dir = await download(repo, { code, openPulls });

  const merged = await readCommits(dir, ["main"]);
  const openRefs = openPulls.map((number) => `refs/pull/${number}`);
  const open = openRefs.length > 0 ? await readCommits(dir, [...openRefs, "--not", "main"]) : [];

  const seen = new Set(); // el mismo cambio puede estar dos veces, si se rehízo una rama
  const commits = [
    ...merged.map((commit) => ({ ...commit, repo: code, state: "merged" })),
    ...open.map((commit) => ({ ...commit, repo, state: "open" })),
  ]
    .filter(({ subject, body }) => {
      const key = [subject, ...body.filter((line) => !line.startsWith(":"))].join("\n");
      if (body.length > 0 && seen.has(key)) return false;
      return seen.add(key);
    })
    .map((commit) => ({ project: id, ...commit, lines: countLines(commit) }));

  return {
    commits: await addTechnologies(dir, commits),
    standards: await readStandards({ id, code, repo }, dir, pulls),
  };
}

/** Qué estándares cumple un proyecto: el enlace que lo muestra, o null si no lo tiene. */
async function readStandards({ id, code, repo }, dir, pulls) {
  const paths = (await git(dir, "ls-tree", "-r", "--name-only", "main")).trim().split("\n");
  const linkTo = (path) => `https://github.com/${code}/tree/HEAD/${path}`;
  const pullLink = (pull) => `https://github.com/${repo}/pull/${pull.number}`;

  // La carpeta de pruebas; si están mezcladas con el código, uno de los archivos.
  const test = paths
    .map(
      (path) =>
        /^(.*\/)?(tests?|__tests__)(?=\/.+\.\w+$)|.+\.(test|spec)\.[jt]sx?$/.exec(path)?.[0],
    )
    .find(Boolean);
  const docs = paths.find((path) => /^readme\.md$/i.test(path)) ?? paths.find((path) => /^docs\/.+\.md$/.test(path)); // prettier-ignore

  let automation = null;
  for (const path of paths.filter((path) => /^\.github\/workflows\/.+\.ya?ml$/.test(path))) {
    const workflow = await git(dir, "show", `main:${path}`);
    if (/\bpull_request\b/.test(workflow) && /\b(test|lint|build|verify)\b/.test(workflow)) {
      automation = linkTo(".github/workflows");
    }
  }
  // Algunos proyectos verifican con un servicio externo, sin archivo propio.
  if (!automation && pulls[0]?.checked) automation = `${pullLink(pulls[0])}/checks`;

  const reviewed = pulls.find((pull) => pull.reviewed);
  return {
    project: id,
    tests: test ? linkTo(test) : null,
    automation,
    review: reviewed ? pullLink(reviewed) : null,
    docs: docs ? linkTo(docs) : null,
  };
}

/** Los commits en los demás repositorios públicos: cuántos, cuándo y con qué tecnologías. */
async function fetchOtherCommits() {
  const { repositories } = await askGitHub(`
    repositories(first: 100, privacy: PUBLIC, isFork: false, ownerAffiliations: OWNER) {
      nodes { nameWithOwner isEmpty }
    }`);
  const own = repositories.nodes.filter((repo) => !repo.isEmpty).map((repo) => repo.nameWithOwner);
  const isOther = (repo) => projectOf(repo) === others.id;
  const found = await Promise.all(
    [...own, ...otherRepos].filter(isOther).map(async (repo) => {
      const dir = await download(repo);
      const commits = await addTechnologies(dir, await readCommits(dir, ["main"]));
      return commits.map((commit) => ({ project: others.id, ...commit, repo, state: "merged" }));
    }),
  );
  return found.flat();
}

const [{ contributions, reviews }, pullRequests, otherCommits] = await Promise.all([
  fetchCalendar(),
  fetchPullRequests(),
  fetchOtherCommits(),
]);
const projects = await Promise.all(sources.map((source) => readProject(source, pullRequests)));

const byDate = (a, b) => a.date.localeCompare(b.date);
const allCommits = [...projects.flatMap(({ commits }) => commits), ...otherCommits].sort(byDate);

// Lo que falta clasificar necesita que alguien lea el código. Mientras, se muestra su título.
const { changes, reviewed } = JSON.parse(await readFile(CHANGES, "utf8"));
const known = new Set([...changes.flatMap(({ commits }) => commits), ...reviewed]);
const isPending = ({ project, sha }) => project !== others.id && !known.has(sha.slice(0, 7));

const activity = {
  updatedAt: new Date().toISOString(),
  contributions,
  commits: allCommits.map((commit) => {
    const { project, repo, sha, date, state, tech, lines } = commit;
    const title = isPending(commit) ? { title: commit.subject } : {};
    return { project, repo, sha: sha.slice(0, 7), date, state, tech, ...lines, ...title };
  }),
  pullRequests: pullRequests.sort(byDate),
  reviews: reviews.sort(byDate),
  standards: projects.map(({ standards }) => standards),
};
await writeFile(
  OUTPUT,
  await format(JSON.stringify(activity), { parser: "json", printWidth: 100 }),
);

// Avisa qué falta clasificar.
const pending = allCommits.filter(isPending);
console.log(`Guardado en ${OUTPUT}: ${allCommits.length} commits y ${pullRequests.length} PRs.`);
console.log(`Sin clasificar: ${pending.length}`);
for (const { project, sha, date, subject } of pending) {
  console.log(`  ${date}  ${project}  ${sha.slice(0, 7)}  ${subject}`);
}

// Y qué se clasificó pero ya no está: el tablero no lo muestra. Puede ser un error al
// escribir changes.json, o un pull request que se cerró sin integrar.
const shas = new Set(allCommits.map(({ sha }) => sha.slice(0, 7)));
const pulls = new Set(pullRequests.map(({ project, number }) => `${project} ${number}`));
const lost = changes.filter(
  ({ project, pull, commits }) => !shas.has(commits[0]) && !pulls.has(`${project} ${pull}`),
);
if (lost.length > 0) console.log(`Clasificados que GitHub ya no muestra: ${lost.length}`);
for (const { project, commits, text } of lost) console.log(`  ${project}  ${commits[0]}  ${text}`);
