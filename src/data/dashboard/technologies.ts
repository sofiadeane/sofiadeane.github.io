// Las tecnologías del tablero y cómo se reconocen. Una tecnología suma un commit cuando
// ese commit tocó al menos un archivo que la usa: se mira el nombre y, si hace falta, el
// contenido. Lo lee scripts/update-activity.mjs.

export const techGroups = [
  { id: "data", name: "Datos" },
  { id: "language", name: "Lenguajes" },
  { id: "framework", name: "Frameworks y servicios" },
  { id: "quality", name: "Pruebas y entrega" },
] as const;

export interface Technology {
  id: string;
  name: string;
  group: (typeof techGroups)[number]["id"];
  path: RegExp;
  content?: RegExp;
}

const java = /\.java$/;
const script = /\.(m?js|jsx|tsx?)$/;
const html = /\.html$/;
const importOf = (name: string) => new RegExp(`(from|import|require\\()\\s*["']${name}["'/]`);

export const technologies: Technology[] = [
  { id: "sql", name: "SQL", group: "data", path: /\.sql$/ },
  { id: "postgresql", name: "PostgreSQL", group: "data", path: /\.(java|sql|properties|xml)$/, content: /postgres/i }, // prettier-ignore
  { id: "mongodb", name: "MongoDB", group: "data", path: script, content: importOf("(mongoose|mongodb)") }, // prettier-ignore
  { id: "graphql", name: "GraphQL", group: "data", path: /\.(graphqls?|java|js)$/, content: /graphql/i }, // prettier-ignore
  // "dominio" también contiene "minio": por eso no se busca en cualquier parte.
  { id: "minio", name: "MinIO", group: "data", path: /\.(java|properties|ya?ml)$/, content: /\bminio|Minio|(?<!DO)MINIO/ }, // prettier-ignore
  { id: "jupyter", name: "Jupyter", group: "data", path: /\.ipynb$/ },

  { id: "java", name: "Java", group: "language", path: java },
  { id: "javascript", name: "JavaScript", group: "language", path: /\.(m?js|jsx)$/ },
  { id: "typescript", name: "TypeScript", group: "language", path: /\.tsx?$/ },
  { id: "html", name: "HTML", group: "language", path: html },
  { id: "css", name: "CSS", group: "language", path: /\.css$/ },
  { id: "python", name: "Python", group: "language", path: /\.py$/ },
  { id: "c", name: "C", group: "language", path: /\.[chly]$/ },
  { id: "haskell", name: "Haskell", group: "language", path: /\.hs$/ },
  { id: "swift", name: "Swift", group: "language", path: /\.swift$/ },

  { id: "spring", name: "Spring Boot", group: "framework", path: java, content: /^import org\.springframework\./m }, // prettier-ignore
  { id: "thymeleaf", name: "Thymeleaf", group: "framework", path: html, content: /\bth:[\w-]+=/ },
  { id: "htmx", name: "HTMX", group: "framework", path: html, content: /\bhx-[\w-]+=/ },
  { id: "react", name: "React", group: "framework", path: script, content: importOf("react(-router-dom|-dom)?") }, // prettier-ignore
  { id: "express", name: "Express", group: "framework", path: script, content: importOf("express") }, // prettier-ignore
  { id: "zod", name: "Zod", group: "framework", path: script, content: importOf("zod") },

  { id: "junit", name: "JUnit", group: "quality", path: java, content: /^import (static )?org\.junit\./m }, // prettier-ignore
  { id: "mockito", name: "Mockito", group: "quality", path: java, content: /^import (static )?org\.mockito\./m }, // prettier-ignore
  { id: "testcontainers", name: "Testcontainers", group: "quality", path: java, content: /^import org\.testcontainers\./m }, // prettier-ignore
  { id: "jest", name: "Jest", group: "quality", path: script, content: /@jest\/globals|\bjest\.(fn|mock|spyOn)\b|["']supertest["']/ }, // prettier-ignore
  { id: "playwright", name: "Playwright", group: "quality", path: script, content: /@playwright\/test/ }, // prettier-ignore
  { id: "docker", name: "Docker", group: "quality", path: /(^|\/)(Dockerfile|(docker-)?compose[\w.-]*\.ya?ml)$/ }, // prettier-ignore
  { id: "keycloak", name: "Keycloak", group: "framework", path: /\.(java|m?js|json|ya?ml)$/, content: /keycloak/i }, // prettier-ignore
  { id: "actions", name: "GitHub Actions", group: "quality", path: /^\.github\/workflows\// },
];
