# Plan · 005 Dashboard

> Estado: pasos 2 a 6 **construidos**, el 26 y el 27/12/2026: los datos, los filtros, el tablero en las tres skins y la actualización diaria. Falta que Sofía los revise, y publicar.

Dice **cómo** se construye lo que pide la [spec](spec.md).

## Herramientas nuevas

Ninguna. El script usa lo que ya trae Node, y Git para leer los commits. Los gráficos se dibujan con HTML, SVG y CSS. Los filtros no usan React ni una librería de gráficos: ver las decisiones 9 y 10.

## Archivos de los datos

```
scripts/update-activity.mjs        trae la actividad de GitHub y la guarda
src/data/dashboard/
  sources.ts                       qué proyectos se miran y dónde está cada uno
  technologies.ts                  las 29 tecnologías y cómo se reconoce cada una
  activity.json                    lo que dice GitHub. Lo escribe el script, no se edita
  changes.json                     qué cambió en cada caso, clasificado por Claude
  index.ts                         cruza los dos archivos: la página no los lee directo
tests/activity.spec.ts             que los datos cierren y no se filtre nada privado
```

Son todos archivos nuevos: no se toca nada de lo que usan las otras páginas.

## Archivos del tablero

```
src/pages/[skin]/dashboard.astro   una sola página para las tres skins
src/data/dashboard/
  summary.ts                       arma la lista de hechos, los períodos y el stack
  filter.ts                        cómo se suma y se filtra. Lo usan la página y el navegador
  dates.ts                         los nombres de los meses y los períodos
  ai.ts                            los dos textos sobre IA
src/charts/                        la cuenta de cada gráfico: recibe números, devuelve posiciones
src/components/dashboard/          una tarjeta por archivo
src/scripts/dashboard/
  main.ts                          los cuatro filtros: leer, cambiar y guardar en la dirección
  figures.ts                       las cifras y las listas
  charts.ts, timeline.ts           los gráficos
  tween.ts                         lleva un número de un valor a otro, de a poco
  tooltip.ts                       el cartelito con el dato exacto
  facts.ts                         los datos que la página ya trae
  hex.ts, tank.ts, lantern.ts      solo en la única: el código de fondo, la pecera y la linterna
  loop.ts                          el cuadro por cuadro de la pecera y la linterna, solo a la vista
src/styles/dashboard/
  board.css                        la estructura, igual para todas
  sober.css, medium.css, disruptive.css   lo que cambia en cada skin
tests/dashboard.spec.ts            el tablero, en un navegador
```

### Cómo funciona

1. **Una lista de hechos.** Al armar el sitio, cada commit, PR, revisión y cambio pasa a ser una fila con su proyecto, fecha, tecnologías, tipo y estado. Son 677. Es la tabla de hechos de un modelo estrella, la forma que recomienda Power BI, y los cuatro filtros son sus dimensiones.
2. **La página sale completa.** Las cifras y los gráficos vienen calculados, sin filtrar. Sin JavaScript se ve todo.
3. **Una sola elección.** Los cuatro filtros de la frase son el único lugar donde se guarda qué se eligió. Tocar un gráfico cambia un filtro, y cambiar un filtro actualiza todos los gráficos. Por eso no pueden contradecirse.
4. **La misma cuenta en los dos lados.** Al filtrar, el navegador vuelve a sumar las filas con la función que usó la página, y vuelve a dibujar con las mismas cuentas de `src/charts/`.
5. **La dirección.** Lo elegido queda ahí: `?proyecto=donatrack&tecnologia=java&periodo=2026-10..2026-12&tipo=tests`.

## Cómo se usa

```bash
npm run update:dashboard
```

La primera vez tarda medio minuto, porque copia los repositorios. Después, unos segundos: baja solo lo nuevo. Al final avisa qué commits faltan clasificar y qué se clasificó pero GitHub ya no muestra.

### Todos los días, sola

La hace el mismo flujo que publica la web, [publish.yml](../../.github/workflows/publish.yml), a las 6:17 de Argentina. GitHub puede demorarla un rato, sobre todo a las horas en punto: por eso no es a las 6.

1. Trae los datos de GitHub.
2. Corre todas las pruebas con esos datos.
3. Publica la web.

Si algo falla, los pasos que siguen no corren y queda en línea lo del día anterior. También se puede correr a mano, desde la pestaña Actions del repositorio.

## Decisiones

1. **Los commits y las líneas salen de Git; el resto, de GitHub.** GitHub cuenta solo lo que está en la rama principal del repositorio original y no separa archivos nuevos de existentes. Con una copia del repositorio se puede contar bien y sin clave. La alternativa era pedirle a GitHub cada commit por separado: cientos de pedidos.
2. **Dos archivos de datos, no uno.** `activity.json` lo reescribe el script. `changes.json` lleva criterio y cambia cuando alguien lee código. Juntos, una actualización podría pisar la clasificación.
3. **El estado de cada cambio no se escribe a mano.** Sale de GitHub: el día que se integre un PR de UTN.BA Helper, sus cambios pasan solos de "abierto" a "integrado".
4. **La fecha de un cambio es la de su commit**, no la de la integración. En Código a Voluntad hubo semanas de diferencia.
5. **Los repositorios se bajan sin credenciales, a propósito.** Si uno es privado, el script falla en lugar de publicar sus datos.
6. **Si algo falla, no se escribe nada.** El archivo se guarda al final, cuando ya está todo. Así el tablero conserva los últimos datos buenos (CA11).
7. **"Otros públicos" suma solo commits, PRs y revisiones.** Son prototipos y trabajos viejos: contar sus líneas taparía a los proyectos formales. El prototipo de DonaTrack solo tiene más líneas que cualquiera de ellos.
8. **Las contribuciones son una cifra general.** GitHub las cuenta con otra regla que los commits: por proyecto darían dos números distintos para lo mismo.
9. **El tablero no usa React.** En el paso 4 quedó anotado revisarlo cuando los gráficos se filtraran entre sí. Se revisó: la elección son cuatro valores guardados en un solo lugar, y eso no necesita una librería. Medido el 26/12/2026, comprimido:

   | Opción                      | Qué descarga el navegador                                | A favor                                 | En contra                                                       |
   | --------------------------- | -------------------------------------------------------- | --------------------------------------- | --------------------------------------------------------------- |
   | **Script propio** (elegida) | 12,7 KB: 6,6 de código y 6,1 de datos. La única suma 1,4 | Sin JavaScript queda la página completa | Hay que escribir a mano qué se actualiza al filtrar             |
   | React                       | 65,6 KB antes de escribir nada                           | Actualiza solo lo que cambió            | Una dependencia más, y las animaciones se escriben aparte igual |
   | Una página por combinación  | Nada                                                     | No necesita JavaScript                  | Con cuatro filtros son miles de páginas                         |

   Conviene revisarlo si el tablero suma pantallas o si la elección deja de entrar en una dirección.

10. **Los gráficos son propios, sin D3 ni ECharts.** Son siete formas simples y cada una tiene que verse distinta en cada skin, funcionar con teclado y estar en la página sin JavaScript. Una librería que dibuja en el navegador resuelve la forma, pero no esas tres cosas. A cambio, la cuenta de cada gráfico es nuestra: son archivos de 17 a 71 líneas en `src/charts/`.
11. **Cada gráfico responde una pregunta distinta**, y por eso tiene otra forma: cuándo (curva), cuánto se usa (círculos), de dónde a dónde (cintas), agregado contra borrado (columnas), constancia (días). No hay dos que muestren lo mismo.
12. **La curva de los commits filtrados va sobre la total**, punteada. Así se ve cuánto pesa lo elegido sin sacar la cuenta.
13. **Lo que no se eligió se atenúa sin volverse ilegible.** Se sigue pudiendo leer y tocar: el texto mantiene el contraste mínimo.
14. **El texto se cambia sin reemplazar su nodo.** Al animar un número, `textContent` crea un nodo nuevo, y eso obliga al navegador a revisar los `:has()` de toda la página en cada cuadro. Cambiar solo el valor bajó el trabajo de cada clic de 306 a 150 milisegundos.
15. **Una tecnología se cuenta por los archivos que tocó el commit**, no por lo que dice un CV. Primero se mira la extensión y, si no alcanza, el contenido: un `.java` suma en Spring Boot solo si lo importa. Contar por líneas favorecería a los lenguajes que escriben más para decir lo mismo.
16. **Los tres diseños son CSS.** El HTML y el script son los mismos: lo que se corrige una vez queda corregido en las tres.

17. **La única cambia de formas sin otro HTML.** Los peces, el código, el sonar y el agua son CSS sobre las mismas marcas; dos scripts chicos mueven a los peces y a la linterna. Solo se suma el fondo hexadecimal, que necesita un `canvas`: escribir miles de cifras como texto trabaría la página y las leería un lector de pantalla.
18. **Los colores de la única se eligieron con un validador.** Coral `#ff4f7b`, azul `#4d7dff` y lila `#c9a6ff` se distinguen entre sí, del verde y del negro, también con daltonismo. El amarillo quedó afuera: con daltonismo se confunde con el verde. El validador avisa que el verde y el lila son más brillantes de lo que recomienda: se dejan, porque ese brillo es la identidad de la skin.
19. **Los peces se quedan quietos para quien los quiere tocar.** Cada pez es el enlace a su PR. Nadan solo cuando nadie los usa: al llegar con el mouse o con el teclado van a la grilla, que es la posición que arma el CSS. El script guarda ese lugar y suma un desplazamiento, así que sin él ya están ordenados.
20. **Los datos del día no se guardan en el repositorio.** Se traen, se prueban y se publican. Guardarlos serían 365 commits por año que no dicen nada, y le obligarían a Sofía a bajar cambios antes de cada subida. Hay una excepción: si pasa un mes sin que nadie suba nada, se guardan una vez. GitHub apaga las tareas diarias de un repositorio sin movimiento en 60 días. Su documentación no aclara qué cuenta como movimiento; un commit es lo que se usa habitualmente.
21. **No hace falta ninguna clave de Sofía.** Alcanza con la que GitHub crea para cada corrida, que solo lee y vence al terminar. Se probó el 27/12/2026: trajo los mismos datos que la clave de ella. Solo el guardado mensual tiene permiso para escribir, en un paso aparte que no corre la web ni sus librerías.
22. **Las pruebas no llevan cifras escritas a mano.** Las calculan con los datos del día. Con "135 commits" fijo, el primer commit nuevo habría frenado la actualización.

## Qué no cuenta como línea

Dependencias, archivos generados, datos exportados (JSON, CSV), imágenes, diagramas, licencias y documentación. La lista está al principio del script.

## Cómo se comprueba

| Qué                                                | Cómo                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Las partes suman el total (CA4)                    | Una prueba revisa que cada dato pertenezca a un proyecto y que ningún commit se repita                                                                                                                                                                                                                                                                                                                                                                 |
| Las cifras cierran (CA4)                           | Otra prueba suma por proyecto, por mes y por tipo, con distintos filtros, y compara con el total                                                                                                                                                                                                                                                                                                                                                       |
| El tablero (CA2, CA3, CA5, CA9, CA10, CA13 a CA17) | 22 pruebas en un navegador, algunas en las tres skins. Se rompió el código de siete formas a propósito y las siete se detectaron                                                                                                                                                                                                                                                                                                                       |
| La accesibilidad (CA9)                             | axe en las tres skins, sin filtros y con los cuatro puestos                                                                                                                                                                                                                                                                                                                                                                                            |
| Los colores                                        | Un validador mide si los rellenos se distinguen entre sí, también con daltonismo. Donde el contraste es bajo, hay contorno, rayado o texto                                                                                                                                                                                                                                                                                                             |
| La fluidez                                         | Se midió la página compilada: el clic tarda 40 a 60 ms y cada cuadro de la animación, 9 a 12 ms. El límite para 60 cuadros por segundo es 16,7. La única, con lo que se mueve solo, trabaja un 20 % más que la minimalista al filtrar. El 27/12/2026, en la página completa: 60 cuadros por segundo quieta, 59 al bajar y, al filtrar, 58 en la minimalista, 59 en la moderna y 53 en la única. Falta verlo en otras computadoras y en un celular real |
| La mesa de trabajo no se publica                   | Una prueba pide las cuatro direcciones en el sitio ya armado: las tres skins responden y `/skin/dashboard/` da 404                                                                                                                                                                                                                                                                                                                                     |
| Nada privado (CA8)                                 | Una prueba busca mails y claves, y que de lo privado solo haya cantidades                                                                                                                                                                                                                                                                                                                                                                              |
| Si GitHub no responde (CA11)                       | Se corrió con una clave inválida y sin conexión: termina con error y el archivo queda igual                                                                                                                                                                                                                                                                                                                                                            |
| Las cifras son ciertas                             | Se compararon con la búsqueda de GitHub: 36 PRs integrados, 7 abiertos y 11 revisiones, iguales                                                                                                                                                                                                                                                                                                                                                        |
| Las líneas son ciertas                             | Se eligieron 24 commits al azar y se compararon con los de GitHub: 24 iguales                                                                                                                                                                                                                                                                                                                                                                          |

| El paso del tiempo | Se armó el sitio con tres futuros inventados: un 5 de enero sin actividad, un enero con 15 commits sin clasificar y un PR cerrado, y dos años más de datos. Las 34 pruebas de los datos y del tablero pasan en los tres. Aparecieron dos errores, ya corregidos: el año nuevo se salía por el costado en el celular, y los commits sin clasificar no decían qué eran |

## Riesgos

| Riesgo                                                                          | Qué hacemos                                                                          |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| En la actualización automática, GitHub usa una clave propia, no la de Sofía     | Se comprobó en GitHub el 27/12/2026: ve lo mismo                                     |
| El guardado mensual podría sumar como contribución de Sofía e inflar sus cifras | Lo firma el robot de GitHub, no ella                                                 |
| Las pruebas fallan con los datos de un día                                      | No se publica nada y queda lo anterior. GitHub avisa por mail                        |
| Con cinco años de datos, las cifras de cada año se enciman con la curva         | Pasaría en 2028. Ahí conviene mostrar solo los últimos                               |
| Sofía firma commits con un nombre nuevo                                         | No se contarían. Los nombres están en `sources.ts`                                   |
| Una tecnología nueva no aparece sola                                            | Hay que sumarla a `technologies.ts`: una línea con su nombre y cómo se reconoce      |
| Los datos viajan dentro de la página y crecen con cada commit                   | Hoy son 6 KB comprimidos para 677 filas. Si llegan a pesar, se separan en un archivo |
