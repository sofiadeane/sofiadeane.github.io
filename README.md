# sofiadeane.github.io

Portfolio de Sofía Deane: https://sofiadeane.github.io/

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

| N.º | Nombre                                                | Estado      |
| --- | ----------------------------------------------------- | ----------- |
| 001 | [Primera página](specs/001-primera-pagina/spec.md)    | Publicada   |
| 002 | [Skins](specs/002-skins/spec.md)                      | Publicada   |
| 003 | [Proyectos](specs/003-proyectos/spec.md)              | Publicada   |
| 004 | [Sobre mí y contacto](specs/004-sobre-mi/spec.md)     | Publicada   |
| 005 | [Dashboard](specs/005-dashboard/spec.md)              | Publicada   |
| 006 | [Menú](specs/006-menu/spec.md)                        | Publicada   |
| 007 | [Proyectos por área](specs/007-perfiles/spec.md)      | Publicada   |
| 008 | [Versión en inglés](specs/008-ingles/spec.md)         | Publicada   |
| 009 | [Detalle de cada proyecto](specs/009-detalle/spec.md) | En revisión |

## Cómo correrlo

Hace falta Node 22.23.4 o posterior y Google Chrome.

| Comando                    | Qué hace                                                       |
| -------------------------- | -------------------------------------------------------------- |
| `npm install`              | Instala las herramientas                                       |
| `npm run dev`              | Abre la web y la actualiza con cada cambio                     |
| `npm run format`           | Ordena el formato del código                                   |
| `npm run verify`           | Corre todo lo que tiene que pasar antes de publicar            |
| `npm run check:links`      | Abre cada enlace del sitio ya construido y avisa cuáles fallan |
| `npm run update:dashboard` | Trae de GitHub los datos del tablero. Al publicar corre solo   |
| `npm run update:share`     | Dibuja la imagen que se ve al compartir la web                 |
