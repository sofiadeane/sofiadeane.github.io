// Los datos del tablero. Spec 005.
import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { monthOf, total, totalBy } from "../src/data/dashboard/filter.ts";
import { activity, changes } from "../src/data/dashboard/index.ts";
import { others, sources } from "../src/data/dashboard/sources.ts";
import { changeTypes, firstRow, months, periods, rows } from "../src/data/dashboard/summary.ts";
import { technologies } from "../src/data/dashboard/technologies.ts";
import { wordsIn } from "../src/data/dashboard/words.ts";

const { count, format } = wordsIn("es");

const formal = sources.map(({ id }) => id);
const known = [...formal, others.id];
const sum = (values: number[]) => values.reduce((all, value) => all + value, 0);

test("todo pertenece a un proyecto, un tipo y una tecnología conocidos", () => {
  const { commits, pullRequests, reviews } = activity;
  for (const { project } of [...commits, ...pullRequests, ...reviews, ...changes]) {
    expect(known).toContain(project);
  }
  const techs = technologies.map(({ id }) => id);
  for (const { sha, tech } of commits) expect(techs, sha).toEqual(expect.arrayContaining(tech));
  const types = changeTypes.map(({ id }) => id);
  for (const { type } of changes) expect(types).toContain(type);
  expect(activity.standards.map(({ project }) => project)).toEqual(formal);
});

test("ningún commit se cuenta dos veces", () => {
  const ids = activity.commits.map(({ sha }) => sha);
  expect(new Set(ids).size).toBe(ids.length);
});

test("cada proyecto tiene sus líneas contadas", () => {
  for (const commit of activity.commits.filter(({ project }) => formal.includes(project))) {
    expect(commit.inNewFiles, commit.sha).toBeGreaterThanOrEqual(0);
    expect(commit.inExistingFiles, commit.sha).toBeGreaterThanOrEqual(0);
    expect(commit.deleted, commit.sha).toBeGreaterThanOrEqual(0);
  }
});

test("cada cambio que se muestra está en GitHub", () => {
  for (const change of changes) {
    if (change.landed !== false) expect(change.state, change.text).not.toBe("unmerged");
  }
});

test("cada fila cae en un mes del tablero", () => {
  for (const row of rows) expect(months, JSON.stringify(row)).toContain(monthOf(row));
});

test("de los repositorios privados solo se publica cuántas contribuciones hubo", async () => {
  for (const month of activity.contributions) {
    expect(Object.keys(month)).toEqual(["month", "total", "private"]);
    expect(month.private).toBeLessThanOrEqual(month.total);
  }
  for (const file of ["activity.json", "changes.json"]) {
    const text = await readFile(`src/data/dashboard/${file}`, "utf8");
    expect(text).not.toMatch(/[\w.+-]+@[\w-]+\.\w+/); // ningún mail
    expect(text).not.toMatch(/gh[a-z]_\w{20,}|github_pat_/); // ninguna clave
  }
});

test("las filas del tablero son los datos completos, en el mismo orden", () => {
  const { commits, pullRequests, reviews } = activity;
  expect(total(rows, "commits")).toBe(commits.length);
  expect(total(rows, "pullsMerged") + total(rows, "pullsOpen")).toBe(pullRequests.length);
  expect(total(rows, "reviews")).toBe(reviews.length);
  expect(total(rows, "changes")).toBe(changes.length);
  expect(total(rows, "deleted")).toBe(sum(commits.map(({ deleted }) => deleted ?? 0)));

  // La página enlaza cada punto y cada cambio con su fila por la posición.
  changes.forEach(({ date }, i) => expect(rows[firstRow.change + i].date).toBe(date));
  pullRequests.forEach(({ date }, i) => expect(rows[firstRow.pull + i].date).toBe(date));
  reviews.forEach(({ date }, i) => expect(rows[firstRow.review + i].date).toBe(date));
});

test("CA4: con cualquier filtro, las partes suman el total", () => {
  const figures = [
    "commits",
    "pullsMerged",
    "pullsOpen",
    "reviews",
    "changes",
    "inNewFiles",
    "inExistingFiles",
    "deleted",
  ] as const;
  for (const scope of [{}, { tech: "java" }, { type: "tests" }, ...periods]) {
    for (const figure of figures) {
      const whole = total(rows, figure, scope);
      if (Number.isNaN(whole)) continue; // no se puede saber: se muestra una raya
      const byProject = known.map((project) => total(rows, figure, { ...scope, project }));
      const byMonth = Object.values(totalBy(rows, figure, scope, monthOf));
      expect(sum(byProject), `${figure} por proyecto, ${JSON.stringify(scope)}`).toBe(whole);
      expect(sum(byMonth), `${figure} por mes, ${JSON.stringify(scope)}`).toBe(whole);
    }
    const byType = changeTypes.map(({ id }) => total(rows, "changes", { ...scope, type: id }));
    if (!("type" in scope)) expect(sum(byType)).toBe(total(rows, "changes", scope));
  }
});

test("cada tecnología cuenta los commits que la tocaron", () => {
  for (const { id } of technologies) {
    const commits = activity.commits.filter(({ tech }) => tech.includes(id));
    expect(total(rows, "commits", { tech: id }), id).toBe(commits.length);
  }
});

test("lo que no se puede saber se muestra con una raya, no con un cero", () => {
  expect(format(total(rows, "reviews", { tech: "java" }))).toBe("—");
  expect(format(total(rows, "reviews", { to: "1999-12" }))).toBe("0");
  expect(count(1, "commit")).toBe("1 commit");
  expect(count(1234, "commit")).toBe("1.234 commits");
});

test("los períodos son meses que existen", () => {
  for (const { name, from, to } of periods) {
    expect(months, name).toContain(from);
    expect(months, name).toContain(to);
    expect(from <= to, name).toBe(true);
  }
});

test("el tablero se publica en las tres skins, y la mesa de trabajo no", async ({ request }) => {
  for (const skin of ["minimalista", "moderna", "unica"]) {
    expect((await request.get(`/${skin}/dashboard/`)).status(), skin).toBe(200);
  }
  expect((await request.get("/skin/dashboard/")).status()).toBe(404);
});
