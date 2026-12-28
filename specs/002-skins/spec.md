# 002 · Skins

> Estado: **construida a pedido de Sofía el 25 y 26/12/2026**. Publicada a su pedido el 27/12/2026.

## Problema

Sofía apunta a puestos distintos, y un solo estilo no les habla a todos. Hay quien quiere leer rápido, quien quiere recorrer con calma y quien quiere algo que no haya visto.

## A quién le sirve

- **A quien recluta:** elige la versión que va con su mundo, y puede pasar a las otras.
- **A Sofía:** comparte el link de la skin que le conviene en cada búsqueda.

## Qué incluye

Tres skins con los mismos datos. **No se mezclan:** el logo, los colores, la letra y la composición son de cada una.

El título es el mismo en las tres: "Datos, software y diseño para que lo complejo se vuelva simple.". Hasta el 28/12/2026 cada una tenía el suyo.

| Skin        | Dirección       | Logo                                       | Estilo                                                                      |
| ----------- | --------------- | ------------------------------------------ | --------------------------------------------------------------------------- |
| Minimalista | `/minimalista/` | Iniciales con serifa y una línea de código | Blanco y negro, una sola letra, líneas finas, aire                          |
| Moderna     | `/moderna/`     | Iniciales gruesas sobre una banda verde    | Neobrutalista y de correo: contornos gruesos, sombras duras, colores planos |
| Única       | `/unica/`       | Las iniciales; el pez es la mascota        | Blanco que se hunde en negro, verde, letra gigante                          |

La paleta de la moderna la eligió Sofía: verde `#CAFFA6`, petróleo `#204654`, crema `#F7F9E1` y negro `#212121`. Las estampillas cumplen el papel que tienen los tickets en Código a Voluntad, y tienen el mismo límite: **son solo para los proyectos**. Van en una pila, con una captura de cada uno y un sello que dice "Ver proyectos". El texto va sin recuadro. Los botones son cuadrados y de color pleno, y los de públicos ocupan todo el ancho.

La presentación es la misma en la minimalista y en la única, en dos niveles. La moderna no la lleva desde el 28/12/2026: Sofía vio que la primera pantalla tenía demasiado texto compitiendo, y quedaron el título, el titular y "Más sobre mí". Primero, destacada: "Creo sistemas con sentido, pensados desde quienes los usan.". Abajo, más chico, qué hace. Un **resaltador** marca las frases clave en la moderna y en la única, con el verde de cada paleta. La minimalista no lo lleva: ahí el texto entra con una animación corta, palabra por palabra.

### Estrella "Busco empleo"

Desde el 28/12/2026, "Busco empleo" va en una estrella redonda, con los colores de cada skin, en la esquina de arriba a la derecha. Es un enlace al contacto. En el celular y en ventanas chicas va al lado del titular, porque en la esquina taparía los enlaces. La frase entera, "Busco pasantía o primer empleo", sigue en la imagen y el texto que se ven al compartir el link.

### Entrada

`/` abre directo en la única: es la portada más fuerte y la primera impresión. Hasta el 27/12/2026 era una pantalla dividida en tres para elegir la skin, y Sofía la sacó: obligaba a decidir antes de ver nada.

Para los buscadores, la versión principal de cada página es la de la única. `sitemap.xml` les dice cuáles son, y cada portada cuenta de quién es la web con datos que ellos entienden.

### Pista de la varita

La primera vez que alguien entra, un cartel translúcido al lado del menú le cuenta que la varita cambia el estilo. Se va con un clic en cualquier lado, con Escape, con "Entendido" o al bajar más de una pantalla, y no vuelve a salir. No frena la página: lo que se toca detrás funciona con el mismo clic. En el celular señala el botón del menú, que es donde está la varita.

### Visitas

Google Tag Manager cuenta las visitas. Se carga solo en `sofiadeane.github.io`, para que las pruebas no sumen visitas falsas.

### Públicos

No hay menú de skins. En cada portada, una sección tiene tres botones que dicen qué busca cada persona: "Quiero ir al grano", "Quiero recorrer con color" y "Quiero que me sorprendan". No nombran tipos de empresa: una empresa no tiene por qué ser minimalista, y un equipo creativo puede preferir la única. Cada uno cambia la skin y deja a la persona en la misma sección, para que compare. Es la prueba de concepto: el mismo contenido, presentado para cada quien.

### Zambullida

En la skin única, el pez nada en la primera pantalla y gira 360 grados para seguir al mouse. Se inclina hasta donde le da el lugar, sin achicarse ni tapar el título, y el ojo termina de seguir al mouse. Al bajar aparece la segunda: un líquido negro con código binario verde en el fondo. El pez salta, se zambulle y desaparece adentro. Al subir, se da vuelta y vuelve a salir de frente. La segunda pantalla mide el 74 % de la ventana. Sofía eligió los valores del agua con los sliders, y después bajó las gotas a un cuarto.

"Ver proyectos" es una burbuja al lado del pez, que se la quiere comer. Al acercar el puntero, el pez se pone de perfil, nada hacia ella y abre la boca. Con el puntero encima, ya la tiene entre los dientes y el texto se sigue leyendo. Con un clic se la traga, y desde "Proyectos", en el menú, crece un círculo negro que tapa la página y abre los proyectos. Así se aprende dónde quedan. Si el menú está plegado, el círculo sale de su botón. La burbuja es un enlace: funciona con el teclado, y en pausa, sin JavaScript o con menos animaciones abre la página sin la mordida. Lo dibujó Sofía el 28/12/2026.

Más abajo, el pez acompaña en chico: cruza la franja libre que hay antes de cada proyecto y termina en los botones de públicos. Nunca pasa por detrás de un texto. Solo se esconde detrás de las capturas.

El código es el que Sofía escribió en su logo minimalista. Dice "no functionality without design".

### Al compartirla y al equivocarse de dirección

- **Imagen para compartir.** LinkedIn y WhatsApp muestran una tarjeta con el pez, el nombre, el titular y lo que busca Sofía. Hay una por idioma. Se dibujan con `npm run update:share` cuando cambian esos textos.
- **Página 404.** Si alguien abre un enlace viejo o mal escrito, no se queda en el aviso genérico de GitHub: puede ir a la portada o a los proyectos.

## Qué no incluye

- Recordar la última skin elegida.
- El resto de las páginas: cada una va a sumar sus tres versiones en su spec.

## Criterios de aceptación

Los de la [spec 001](../001-primera-pagina/spec.md) valen para las tres skins. Además:

| N.º  | Dado                                             | Cuando                              | Entonces                                                                                                                |
| ---- | ------------------------------------------------ | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| CA1  | Cualquiera de las skins                          | se abre su dirección                | usa solo su logo, su ícono, sus colores y su letra                                                                      |
| CA2  | Cualquier skin, con o sin JavaScript             | se toca otro público                | se abre su skin, en la misma sección                                                                                    |
| CA3  | La skin única                                    | se baja a la segunda pantalla       | el pez se zambulle y desaparece en el líquido; al subir, vuelve                                                         |
| CA4  | El pez y el líquido en movimiento                | se toca el botón redondo de pausa   | todo queda quieto y la página se puede seguir recorriendo                                                               |
| CA5  | Alguien pidió menos animaciones en su sistema    | abre la skin única                  | ve el pez y el código quietos, y no se descarga la animación                                                            |
| CA6  | Las skins minimalista y moderna                  | se abren                            | no descargan JavaScript, salvo la medición de visitas en la web publicada                                               |
| CA7  | La minimalista y la única                        | se lee la presentación              | la primera frase va aparte y se ve más grande o más fuerte que el resto                                                 |
| CA8  | La entrada, con o sin JavaScript                 | se abre `/`                         | es la portada de la única, completa                                                                                     |
| CA9  | Las skins moderna y única                        | se leen los textos de arriba        | las frases clave están resaltadas con el verde de esa skin; en la minimalista, no hay resaltado                         |
| CA10 | La skin minimalista                              | se abre                             | el texto entra animado; si alguien pidió menos animaciones, aparece quieto                                              |
| CA11 | La skin moderna, en un celular o una compu       | se miran los botones                | son cuadrados y el texto entra completo                                                                                 |
| CA12 | Cualquiera de las skins, en un celular           | se mira el navbar                   | el logo y el nombre están centrados                                                                                     |
| CA13 | La skin única, con mouse                         | se mueve el mouse alrededor del pez | se inclina y mira hacia ahí, sin achicarse ni tapar el título                                                           |
| CA14 | Los botones de públicos no entran en una fila    | se miran                            | el último ocupa todo el ancho que queda                                                                                 |
| CA15 | Los botones de la moderna                        | se les pasa el mouse por encima     | se hunden sobre su sombra, sin cambiar de color                                                                         |
| CA16 | El texto que presenta los botones de públicos    | se mira                             | ocupa el mismo ancho que los botones                                                                                    |
| CA17 | Alguien entra por primera vez, en cualquier skin | se abre la página                   | ve la pista de la varita entera, y no tapa el menú                                                                      |
| CA18 | La pista de la varita                            | se hace clic o se aprieta Escape    | se va, no vuelve a salir y lo que se tocó funciona igual                                                                |
| CA19 | La medición de visitas                           | se abre la web publicada            | se carga; al desarrollar o probar, no                                                                                   |
| CA20 | El enlace de la web, en español o en inglés      | se comparte en una red              | se ve una imagen de 1200 × 630 con el nombre, el titular y lo que busca Sofía                                           |
| CA21 | Una dirección que no existe                      | se abre                             | dice que no existe, en los dos idiomas, y lleva a la portada y a los proyectos                                          |
| CA22 | La skin única, con el pez ya hundido             | se sigue bajando, también rápido    | el pez no se ve debajo del código; al subir, vuelve                                                                     |
| CA23 | La portada de la única, debajo del código        | se recorre                          | un pez chico cruza el espacio libre antes de cada proyecto, sin tocar un texto                                          |
| CA24 | Un buscador                                      | lee `robots.txt`                    | llega a `sitemap.xml`, que tiene la dirección principal de cada página, en los dos idiomas                              |
| CA25 | Un buscador                                      | lee una portada                     | sabe de quién es la web, qué busca y cuáles son su GitHub y su LinkedIn                                                 |
| CA26 | Cualquier portada, en los dos idiomas            | se abre                             | "Busco empleo" se ve entero en una estrella que no tapa nada, y al tocarla se llega al contacto                         |
| CA27 | La moderna                                       | se abre                             | la primera pantalla tiene el título, el titular y los enlaces, sin la presentación                                      |
| CA28 | La única, con mouse                              | se lo acerca a "Ver proyectos"      | la mandíbula la muerde, el texto se sigue leyendo y el pez no tapa el título ni se sale; al alejarlo, vuelve a su lugar |
| CA29 | La única, con mouse o teclado                    | se toca "Ver proyectos"             | el pez se la traga, un círculo tapa la página y se abren los proyectos; al volver, todo está como antes                 |
| CA30 | La única, en pausa o con menos animaciones       | se toca "Ver proyectos"             | se abren los proyectos, sin la mordida                                                                                  |
