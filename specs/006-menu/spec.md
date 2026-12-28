# 006 · Menú

> Estado: **diseño aprobado por Sofía el 26/12/2026**.

## Problema

Para ir de una sección a otra hay que volver a la portada o bajar hasta encontrar el enlace. Quien llega directo a una página interna, por ejemplo desde un link que le mandaron, no ve qué más hay.

## A quién le sirve

- **A quien recluta:** llega en un toque a los proyectos, a quién es Sofía o a cómo escribirle, desde cualquier lugar.
- **A quien lee en el celular:** el menú no le ocupa pantalla hasta que lo abre.

## Historias

1. Como visitante, quiero ver siempre qué secciones hay y en cuál estoy, para no perderme.
2. Como visitante, quiero plegar el menú, para leer con toda la pantalla.

## Qué incluye

Una barra que flota sobre el costado derecho en todas las páginas de las tres skins. Tiene un ícono y un nombre por sección: Inicio, Proyectos, [Dashboard](../005-dashboard/spec.md), Sobre mí y Contacto. Un botón la pliega en un círculo, en la esquina inferior derecha. Al final va una varita mágica, "Estilo", que cambia de skin.

- **En la computadora** arranca abierta y el contenido le deja libre ese costado, también con el menú plegado: así, al plegarlo, la página no se mueve.
- **En el celular y en pantallas chicas** arranca plegada, porque abierta tapa parte del contenido.

El diseño salió de un [boceto de Sofía](https://claude.ai/artifact/3kraUCm9roLRMEA2Y4j94F).

| Skin        | Barra                                                                         | Sección actual  |
| ----------- | ----------------------------------------------------------------------------- | --------------- |
| Minimalista | Negra y redondeada, con todo en blanco y líneas finas                         | Un aro blanco   |
| Moderna     | Rectangular, casi negra, con sombra dura. El botón de plegar es cuadrado      | Un bloque verde |
| Única       | Verde y redondeada, con todo en negro. El botón de pausa queda a su izquierda | Un aro negro    |

## La varita

Pasa por las tres skins en orden: minimalista, moderna, única y otra vez la primera. Se queda en la misma página y en la sección que se estaba leyendo, con el menú abierto para poder seguir tocando. Los colores y las formas nuevos aparecen como un círculo que crece desde la varita.

## Qué no incluye

- **El idioma.** Va en el encabezado: ver la [spec 008](../008-ingles/spec.md).
- **Recordar si quedó plegado.** Al cambiar de página, el menú vuelve a su estado inicial. Guardarlo necesita JavaScript.

## Criterios de aceptación

Valen los de la [spec 001](../001-primera-pagina/spec.md) y la [spec 002](../002-skins/spec.md) que hablan de todas las skins. Además:

| N.º  | Dado                                          | Cuando                           | Entonces                                                                            |
| ---- | --------------------------------------------- | -------------------------------- | ----------------------------------------------------------------------------------- |
| CA1  | Cualquier página de una skin                  | se toca una sección del menú     | se abre esa sección, en la misma skin                                               |
| CA2  | Cualquier página de una skin                  | se mira el menú                  | está marcada solo la sección actual                                                 |
| CA3  | Una computadora                               | se abre una página               | el menú está abierto y no tapa ningún texto, enlace ni imagen                       |
| CA4  | Un celular                                    | se abre una página               | el menú está plegado; al tocarlo se abre entero dentro de la pantalla               |
| CA5  | El menú abierto en una computadora            | se pliega                        | queda un botón redondo en la esquina                                                |
| CA6  | El menú                                       | se usa sin JavaScript            | se abre, se pliega y lleva a cada sección                                           |
| CA7  | El menú abierto en un celular                 | se toca "Contacto"               | se llega al contacto y el menú se pliega solo                                       |
| CA8  | La skin única, con el menú de cualquier forma | se mira el botón de pausa        | está a la izquierda del menú, sin tocarlo                                           |
| CA9  | El final de cualquier página                  | el menú está plegado             | el botón redondo no tapa ningún enlace                                              |
| CA10 | Cualquier página, en cualquier punto          | se pliega o se despliega el menú | la página no se mueve                                                               |
| CA11 | Cualquier página de una skin                  | se toca la varita tres veces     | se pasa por las tres skins, sin salir de la página ni volver a abrir el menú        |
| CA12 | Una sección cualquiera                        | se toca la varita                | se sigue en esa sección                                                             |
| CA13 | Alguien que toca la varita                    | cambia la skin                   | la nueva aparece como un círculo que crece, salvo que haya pedido menos animaciones |
| CA14 | El dashboard, en cualquier punto              | se recorre                       | los filtros, que quedan fijos arriba, pasan por detrás del menú                     |
