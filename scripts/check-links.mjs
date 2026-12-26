// Abre cada enlace externo del sitio ya construido y avisa cuáles no funcionan.
// Uso: npm run build && npm run check:links
import { glob, readFile } from "node:fs/promises";

// Con estas respuestas el sitio rechaza a los programas, no a las personas.
const BLOCKED = [403, 429, 999];

const links = new Set();
for await (const file of glob("dist/**/*.html")) {
  const html = await readFile(file, "utf8");
  for (const [, href] of html.matchAll(/<a [^>]*href="(https?:[^"]+)"/g)) links.add(href);
}

async function check(href) {
  try {
    const { status } = await fetch(href, { signal: AbortSignal.timeout(20_000) });
    if (BLOCKED.includes(status)) return `revisar a mano (${status})`;
    return status < 400 ? "bien" : `roto (${status})`;
  } catch (error) {
    return `roto (${error.message})`;
  }
}

const results = await Promise.all([...links].map(async (href) => [href, await check(href)]));
for (const [href, result] of results) console.log(`${result}  ${href}`);

const broken = results.filter(([, result]) => result.startsWith("roto"));
console.log(`\n${links.size} enlaces, ${broken.length} rotos.`);
if (links.size === 0 || broken.length > 0) process.exitCode = 1;
