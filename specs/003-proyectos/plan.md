# Plan · 003 Proyectos

> Estado: **aprobado por Sofía** el 26/12/2026 y construido.

Dice **cómo** se construye lo que pide la [spec](spec.md).

## Herramientas nuevas

Ninguna. Alcanza con lo que ya está: Astro arma las páginas y achica las capturas, y Three.js mueve al pez.

## Archivos

```
src/
  data/projects.ts                  crece: el relato completo de cada proyecto
  assets/projects/                  las capturas nuevas
  components/PageHeader.astro       nuevo: logo, nombre y título de una página interna
  components/ProjectStory.astro     nuevo: contribuciones, contexto, tecnologías y enlaces
  components/ProjectImages.astro    nuevo: una o dos capturas con su epígrafe
  components/Screenshot.astro       nuevo: una captura, en varios tamaños
  components/PauseButton.astro      sale de unica.astro, para usarlo en las dos páginas con pez
  components/Audience.astro         aprende a llevar a la misma página en otra skin
  components/ProjectStack.astro     suma la cuarta estampilla; el sello lleva a la página nueva
  pages/minimalista/proyectos.astro composición de la minimalista
  pages/moderna/proyectos.astro     composición de la moderna
  pages/unica/proyectos.astro       composición de la única
  scripts/dive/stage.ts             sale de dive.ts: la cámara y el lienzo del pez
  scripts/dive/guide.ts             nuevo: el pez acompaña el recorrido
  scripts/dive/motion.ts            sale de unica.astro: arranque y pausa, para las dos páginas
scripts/check-links.mjs             nuevo: revisa que los enlaces abran
tests/projects.spec.ts              nuevo: los criterios de esta spec
```

## Los datos de un proyecto

Un solo archivo alimenta las tres páginas. Agregar un proyecto es agregar un elemento a la lista:

```ts
{
  name: "DonaTrack",
  area: "Backend, datos y diseño",
  isOpen: false, // los abiertos van primero
  updated: "2026-12-20",
  problem: "Quien dona no sabe si su donación llegó…",
  contributionsTitle: "Algunas de mis contribuciones",
  contributions: [
    { text: "Un almacenamiento privado…", evidence: [{ label: "PR 908", href: "…" }] },
  ],
  context: "Equipo de nueve personas para Diseño de Sistemas…",
  technologies: ["Java", "Spring Boot"],
  images: [{ file: "donatrack.png", alt: "…", caption: "El recorrido de una donación" }],
  links: [{ label: "Código", href: "…" }],
}
```

El orden se calcula con `isOpen` y `updated`: nadie tiene que acordarse de acomodar la lista.

## Decisiones

1. **El relato es un componente; la composición, de cada skin.** Los textos y su orden no pueden cambiar entre skins, así que viven en `ProjectStory`. Dónde va cada cosa, los colores y los tamaños los decide cada página. La alternativa era escribir todo tres veces, y cualquier corrección habría que hacerla tres veces.
2. **Las dos capturas se ven a la vez.** Una al lado de la otra si hay lugar; si no, una debajo de la otra. Un control para deslizar entre antes y después es vistoso, pero necesita JavaScript y las dos imágenes tendrían que coincidir punto por punto. Estas muestran pantallas distintas.
3. **Las capturas se piden cuando hacen falta.** El navegador descarga las de abajo recién al acercarse. En un celular, cada una se baja en un tamaño menor.
4. **El pez nada detrás del texto.** Va de un lado al otro a medida que se baja, siempre por atrás, y se puede pausar. Usa el mismo pez y la misma cámara que la portada. Si la persona pidió menos movimiento, queda el dibujo quieto y no se descarga Three.js.
5. **En la página de proyectos no hay olas ni gotas.** Ya estamos bajo el agua, y la zambullida pierde gracia si se repite.
6. **Una estampilla por proyecto**, con la primera captura. Si hay una segunda, va suelta, con contorno. En UTN.BA Helper, la estampilla lleva el "después", que es lo que hizo Sofía.
7. **La revisión de enlaces va aparte.** `npm run check:links` abre cada enlace del sitio ya construido. No frena la publicación: si GitHub se cae un rato, la web se tiene que poder publicar igual.

## Cómo se comprueba cada criterio

| Criterio  | Cómo                                                                                       |
| --------- | ------------------------------------------------------------------------------------------ |
| CA1, CA5  | Una prueba toca los enlaces en cada skin y mira a qué página llegó                         |
| CA2, CA4  | Una prueba busca las partes de cada proyecto en las tres páginas                           |
| CA3       | Una prueba cuenta seis puntos y revisa que, en los trabajos en equipo, todos tengan enlace |
| CA6       | `npm run check:links`                                                                      |
| CA7       | Una prueba compara el orden en pantalla con el de la spec                                  |
| CA8       | Una prueba abre cada página a 360, 768, 1280 y 2560 px                                     |
| CA9, CA10 | Una prueba revisa la descripción y el epígrafe de cada captura                             |

Las pruebas de accesibilidad y de teclado que ya existen suman las tres páginas nuevas. El aspecto lo mira Sofía.

## Riesgos

| Riesgo                                               | Qué hacemos                                                                                 |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| La página es larga: cuatro proyectos con seis puntos | Problema y capturas primero. Quien quiera el detalle, sigue leyendo                         |
| El pez distrae de la lectura                         | Pasa por atrás, más lento que en la portada, y hay botón de pausa. Lo decide Sofía al verlo |
| El texto pierde contraste cuando pasa el pez         | Si no se lee bien, el texto lleva fondo negro                                               |
| Los cambios de UTN.BA Helper se aceptan o rechazan   | El estado es una línea en `projects.ts`                                                     |

## Ajustes al construir

- **El problema va antes que las capturas.** En un celular, las capturas aparecían primero y no se entendía qué mostraban. Por eso cada página lo escribe aparte, fuera de `ProjectStory`.
- **El texto de la única lleva fondo negro.** El pez se ve entero en los tramos de agua que separan los proyectos y pasa por atrás de los textos y las capturas. Así nunca les quita contraste.
- **Las letras negras del pez pasan a blanco** en esta página: sobre el fondo negro no se veían.
- **Los datos guardan el nombre de cada captura, no la imagen.** Así las pruebas pueden leer el mismo archivo que las páginas. `Screenshot` la busca.
- **Los botones de públicos a veces perdían el lugar.** Si la letra terminaba de cargar después del salto, el texto crecía y la sección quedaba fuera de la pantalla. Se resolvió en `base.css`, para todas las páginas.
- **LinkedIn rechaza a los programas**, así que `check:links` lo informa como "revisar a mano".

### Después de la primera revisión de Sofía

- **`FeaturedProjects.astro` es la sección de las portadas.** La estructura es una sola; los colores de cada skin están en `styles/skins/`.
- **El desplegable es `<details>`**, que ya viene en HTML: funciona con teclado y sin JavaScript.
- **El pez sigue un camino, en lugar de ir de lado a lado** (reemplaza a la decisión 4). `guide.ts` lo arma con las columnas de capturas y los tramos de agua. La postura sale de su velocidad: por eso al subir se da vuelta solo. En la portada, `dive.ts` hace lo mismo al salir del agua.
- **Todo texto de la única lleva fondo negro propio**, también la sección de públicos. En una columna, el fondo cubre el proyecto entero. Una prueba lo controla.
- **El pez y el logo son dos dibujos.** El pez está en `public/fish.svg`; el logo, en `public/logos/disruptive.svg`.

### Después de la segunda revisión de Sofía

- **El camino es una S.** Cada curva es más alta que el agua que cruza: empieza y termina detrás de los proyectos, y lo que se ve es la diagonal. La nariz sale de la pendiente del camino, no de la velocidad, así el pez no se tuerce al frenar.
- **En el celular el camino va de un borde al otro**, por afuera de la pantalla. Mientras se lee, no hay pez.
- **La postura está en `pose.ts`** porque la usan dos: el pez de la portada, para mirar al mouse, y el que acompaña los proyectos.
- **La flecha ↗ guarda su lugar aunque no se vea**, para que el nombre no se mueva al aparecer.
- **La captura de la mensajería** es la pantalla real del front, con mensajes inventados en lugar del backend.
