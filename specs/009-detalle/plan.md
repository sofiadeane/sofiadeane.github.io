# Plan · 009 Detalle de cada proyecto

## Cómo funciona

1. `src/data/details/` tiene un archivo por proyecto, con su recorrido y sus dos diagramas. Un proyecto sin archivo no lleva "Ver más".
2. `src/pages/[skin]/proyectos/[project].astro` arma la página con los componentes de `src/components/details/`. Lo que ya existía sale de `projects.ts` y de los datos del dashboard: no se repite.
3. Todo diagrama termina siendo una **lámina** (`src/charts/sheet.ts`): clases, conexiones y etiquetas con su lugar. Hay dos maneras de llegar:
   - **A mano:** una lista de cajas y flechas. `src/charts/diagram.ts` calcula el tamaño de cada caja (`card.ts`, `text.ts`) y el camino de cada flecha (`router.ts`).
   - **Las clases de DonaTrack:** `scripts/read-diagrams.mjs` lee los SVG que entregó el equipo y los separa por paquete en `src/data/diagrams/donatrack/`. `arrange-sheet.mjs` prueba muchas maneras de ubicar las clases y se queda con la que tiene menos cruces y líneas más cortas. `arrange-map.mjs` hace lo mismo con los paquetes. Se corre a mano, solo si esos diagramas cambian, y siempre desde la rama principal del equipo.
4. `src/scripts/details/` tiene lo que pasa al tocar: `gallery` (pantallas), `tabs` (de a uno), `map` (mapa de paquetes), `explorer` (abrir, saltar y volver), `viewer` (acercar y arrastrar) y `grow` (la animación al abrir).
5. `src/styles/details/` tiene dos archivos: `sheet.css`, cómo se dibuja una lámina, y `skins.css`, lo propio de cada skin.

## Decisiones

| Decisión                                                                                 | Por qué                                                                         | Qué se descartó                                                                                                      |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Primero las pantallas, después un recorrido y al final lo demás                          | La primera versión tardaba en llegar a lo importante y no tenía jerarquía       | Una lista de secciones iguales, una abajo de la otra                                                                 |
| Una página aparte                                                                        | Tiene su dirección, se puede mandar y no alarga la página de proyectos          | Una ventana encima: necesita JavaScript y no se puede compartir                                                      |
| Leer los diagramas de DonaTrack y separarlos por paquete                                 | Son más de cien clases: enteros no se leen, y una imagen no se puede tocar      | Mostrar las imágenes de la entrega (primera versión); volver a dibujarlas, que podría dar algo distinto del original |
| Los paquetes se descargan al abrir el primero                                            | La página abre rápido para quien no llega a los diagramas                       | Dibujar todas las clases en el HTML                                                                                  |
| Ordenar los diagramas como cables: ángulo recto, un carril por línea y entrada de frente | Hay que poder seguir cada conexión con el dedo                                  | Dejar la distribución de PlantUML: curvas, nombres que se salían y 20 cruces                                         |
| Sin biblioteca de diagramas ni de galería                                                | Son cajas y líneas rectas, y una tira que se desliza                            | Mermaid o un carrusel: suman peso y no hacen el salto entre paquetes                                                 |
| De lejos se ven solo los nombres, en grande                                              | Un paquete entero no entra con letra legible                                    | Achicar todo hasta que no se lea                                                                                     |
| El diagrama también en palabras                                                          | Se puede leer sin ver el dibujo. Sale de los mismos datos, así no se contradice | Un texto alternativo largo: no se puede leer por partes                                                              |
