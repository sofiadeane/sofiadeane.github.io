# sofiadeane.github.io

Portfolio de Sofía Deane. En construcción.

## Cómo se trabaja acá

Primero se escribe qué se va a construir y cómo se comprueba. Después, el código.

| Paso          | Archivo                                    | Qué responde                                                |
| ------------- | ------------------------------------------ | ----------------------------------------------------------- |
| 1. Principios | [`docs/principios.md`](docs/principios.md) | ¿Qué reglas valen para todo el proyecto?                    |
| 2. Spec       | `specs/NNN-nombre/spec.md`                 | ¿Qué se construye, para quién y cómo se sabe que está bien? |
| 3. Plan       | `specs/NNN-nombre/plan.md`                 | ¿Cómo se construye y qué se descartó?                       |
| 4. Tareas     | `specs/NNN-nombre/tareas.md`               | ¿En qué orden?                                              |

Cada paso se revisa antes de empezar el siguiente.

## Specs

| N.º | Nombre                                             | Estado                                |
| --- | -------------------------------------------------- | ------------------------------------- |
| 001 | [Primera página](specs/001-primera-pagina/spec.md) | Construida, falta publicar            |
| 002 | [Skins](specs/002-skins/spec.md)                   | Construida, falta que Sofía la revise |
| 003 | [Proyectos](specs/003-proyectos/spec.md)           | Construida, falta que Sofía la revise |

## Cómo correrlo

Hace falta Node 22.23.4 o posterior y Google Chrome.

| Comando               | Qué hace                                                       |
| --------------------- | -------------------------------------------------------------- |
| `npm install`         | Instala las herramientas                                       |
| `npm run dev`         | Abre la web y la actualiza con cada cambio                     |
| `npm run format`      | Ordena el formato del código                                   |
| `npm run verify`      | Corre todo lo que tiene que pasar antes de publicar            |
| `npm run check:links` | Abre cada enlace del sitio ya construido y avisa cuáles fallan |
