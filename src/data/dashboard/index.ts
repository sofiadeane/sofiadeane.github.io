// Los datos del tablero, listos para usar. Cruza dos archivos:
// - activity.json: lo que dice GitHub. Lo escribe scripts/update-activity.mjs.
// - changes.json: qué cambió en cada caso. Lo clasificó Claude leyendo el código.
import activityFile from "./activity.json" with { type: "json" };
import changesFile from "./changes.json" with { type: "json" };
import { sources } from "./sources.ts";

/** Integrado, en un pull request abierto, o en una rama que no llegó a la principal. */
export type State = "merged" | "open" | "unmerged";

export type ChangeType =
  "created" | "modified" | "fixed" | "visual" | "tests" | "internal" | "unclassified"; // commits nuevos, hasta que Claude los lea

interface ClassifiedChange {
  project: string;
  type: ChangeType;
  text: string;
  pull?: number; // solo si lo abrió Sofía
  commits: string[]; // el primero es el que mejor lo muestra
  landed?: false; // el pull request figura integrado, pero su código no llegó a la rama principal
  note?: string;
}

export interface Change extends ClassifiedChange {
  state: State;
  date: string;
  href: string;
}

interface Commit {
  project: string;
  repo: string;
  sha: string;
  date: string;
  state: string;
  tech: string[];
  inNewFiles?: number; // "Otros públicos" no suma líneas
  inExistingFiles?: number;
  deleted?: number;
  title?: string; // solo en los que falta clasificar
}

export const activity = { ...activityFile, commits: activityFile.commits as Commit[] };

const pulls = new Map(
  activity.pullRequests.map((pull) => [`${pull.project} ${pull.number}`, pull]),
);
const commits = new Map(activity.commits.map((commit) => [commit.sha, commit]));

function complete(change: ClassifiedChange): Change {
  const pull = pulls.get(`${change.project} ${change.pull}`);
  const commit = commits.get(change.commits[0]);
  const source = sources.find(({ id }) => id === change.project);
  const repo = pull?.repo ?? commit?.repo ?? source?.repo;
  return {
    ...change,
    // El estado sale de GitHub: cuando se integra un pull request, cambia solo.
    state:
      change.landed === false ? "unmerged" : (((pull ?? commit)?.state as State) ?? "unmerged"),
    // Cuándo lo hizo, no cuándo se integró: pueden pasar semanas.
    date: (commit ?? pull)?.date ?? "",
    href: `https://github.com/${repo}/${pull ? `pull/${pull.number}` : `commit/${change.commits[0]}`}`,
  };
}

const classified = changesFile.changes as ClassifiedChange[];
const read = new Set([...classified.flatMap((change) => change.commits), ...changesFile.reviewed]);
const unclassified = activity.commits
  .filter(({ project, sha }) => sources.some(({ id }) => id === project) && !read.has(sha))
  .map(({ project, sha, title = `Commit ${sha}` }): ClassifiedChange => {
    return { project, type: "unclassified", text: title, commits: [sha] };
  });

/** Todos los cambios, del más nuevo al más viejo. Sin fecha es que GitHub ya no lo muestra. */
export const changes = [...classified, ...unclassified]
  .map(complete)
  .filter(({ date }) => date)
  .sort((a, b) => b.date.localeCompare(a.date));
