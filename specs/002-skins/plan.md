# Plan · 002 Skins

> Estado: **falta que Sofía lo revise**.

Dice **cómo** se construye lo que pide la [spec](spec.md).

## Herramientas nuevas

| Herramienta | Versión | Qué resuelve                     | Qué se descartó                                                                                                                                                  |
| ----------- | ------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Three.js    | 0.188   | Dibuja el pez en 3D y lo mueve   | **Modelarlo en Blender**, como el conejo de la referencia: suma un archivo y un programa más. **Solo CSS:** inclina el dibujo, pero no le da espesor ni lo curva |
| Fontsource  | 6.0     | Trae las letras dentro del sitio | **Google Fonts:** depende de otro servidor, que ve a cada visitante                                                                                              |

Letras, todas libres: Source Serif 4 (minimalista), Anton y Space Mono (moderna) y Unbounded (única).

## Archivos

```
src/
  data/skins.ts                 dirección, promesa, público y mensaje de cada skin
  data/projects.ts              los proyectos y sus capturas
  assets/projects/              las capturas
  data/binary.ts                la frase del logo, en binario
  styles/skins/                 colores, letras y tamaños: un archivo por skin
  pages/minimalista.astro       composición de la minimalista
  pages/index.astro             la entrada, dividida en tres
  pages/moderna.astro           composición de la moderna
  pages/unica.astro             composición de la única
  components/Audience.astro     la sección de públicos, con los tres botones
  components/Highlight.astro    un texto con frases resaltadas
  components/ContactLinks.astro enlaces de contacto (minimalista)
  components/Stamp.astro        una estampilla (moderna)
  components/ProjectStack.astro la pila de estampillas y el sello (moderna)
  components/SquareButton.astro un contacto, en un botón cuadrado (moderna)
  scripts/dive/fish.ts          convierte el dibujo en 3D y lo hace nadar
  scripts/dive/liquid.ts        olas, gotas y código binario
  scripts/dive/dive.ts          junta al pez con el líquido
  scripts/dive/bait.ts          la burbuja "Ver proyectos", que el pez se come
  scripts/dive/math.ts          las cuentas que comparten
  scripts/dive/settings.ts      los valores que se pueden ajustar
  scripts/dive/panel.ts         sliders para probarlos, solo al desarrollar
public/logos/, public/icons/    un logo y un ícono por skin
tests/skins.spec.ts             lo que cumplen las tres skins
tests/entry.spec.ts             pruebas de la entrada
tests/dive.spec.ts              pruebas de la zambullida
```

## Decisiones

1. **Cada skin es una página con su dirección.** Se puede compartir, funciona sin JavaScript y descarga solo lo suyo. La alternativa era cambiar todo con un botón en la misma página: obliga a usar JavaScript y a cargar las tres.
2. **Los datos están una sola vez.** Las tres páginas leen `profile.ts`.
3. **El avance de la zambullida lo marca quien baja la página.** No hay tiempos fijos, así que nadie espera una animación y se puede volver atrás.
4. **El líquido es una fila de resortes.** Cuando el pez empuja uno, ese tira de sus vecinos y la ola se propaga sola. Por eso cada zambullida salpica distinto. El empuje es más fuerte en el centro y, si una ola se pasa del máximo, bajan todas en proporción: así la cresta queda redonda.
5. **El pez desaparece porque el líquido se dibuja encima.** Son dos capas: atrás el pez, adelante el líquido. Cuando ya está hundido del todo, deja de dibujarse: si no, al bajar rápido se lo veía por debajo del código.
6. **Las estampillas son CSS, no imágenes.** Una máscara recorta los agujeros del borde y un filtro dibuja el contorno y la sombra siguiendo esa forma. Se adaptan a cualquier tamaño.
7. **Los sliders no se publican.** Aparecen con `npm run dev`, en `/unica/?ajustes`. Usan lil-gui, que ya viene con Three.js. Cuando un valor convence, se escribe en `settings.ts`.
8. **Para los buscadores, la skin principal es la moderna.** Las otras tienen el mismo contenido.
9. **La entrada es una página, no un modal encima de otra.** Se ve igual: ocupa toda la pantalla y hay que elegir. Pero funciona sin JavaScript, no hace falta cargar una portada que nadie ve atrás y el botón "atrás" vuelve a ella.
10. **Los colores de cada skin dependen de `data-skin`.** Ese atributo va en la página y, en la entrada, en cada una de las tres partes. Así las tres conviven en una sola pantalla.
11. **El resaltador va detrás del texto.** Usa `<mark>`, la etiqueta de HTML para texto destacado. Delante, taparía las letras del renglón de arriba.
12. **Astro achica las capturas de los proyectos.** Las convierte a WebP al construir: pesan entre 22 y 31 KB.
13. **El texto de la minimalista se anima con CSS.** Cada palabra tiene un número de orden y espera su turno. Así la skin sigue sin descargar JavaScript.

## Cómo se comprueba cada criterio

Todos tienen prueba automática en `tests/`. Los colores, la fluidez y el aspecto los mira Sofía, en la compu y en un celular.

## Riesgos

| Riesgo                                       | Qué hacemos                                                                                      |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Three.js pesa unos 150 KB comprimido         | Se descarga solo en la skin única y después de mostrar la página                                 |
| La animación puede exigir a un celular viejo | El pez mueve pocos puntos y el código binario se dibuja una sola vez. Falta probarlo en uno real |

## Ajustes al construir

- **Los SVG originales se aligeraron para la web**, sin tocar los archivos de Sofía. El moderno pasó de 1,3 MB a 21 KB y el minimalista, de 61 a 37 KB.
- **La máscara de las estampillas recorta solo el papel.** Cuando cubría también el contenido, Chrome a veces no dibujaba el nombre del proyecto.
- **El sello lleva a la página de proyectos** desde que existe la [spec 003](../003-proyectos/spec.md).
