# 008 · Versión en inglés

> Estado: **construida y publicada el 27/12/2026 a pedido de Sofía**.

## Problema

Sofía también se postula a puestos fuera de Argentina, y la web está solo en español. Quien recluta en inglés no puede saber qué hizo en cada proyecto.

## A quién le sirve

- **A quien recluta en inglés:** lee todo sin usar un traductor.
- **A Sofía:** puede poner en su CV en inglés un enlace que ya abre en inglés, y muestra que maneja el idioma.

## Historias

1. Como persona que recluta en inglés, quiero leer la web en mi idioma, para entender qué hizo Sofía.
2. Como visitante, quiero cambiar de idioma sin perder el lugar, para no tener que buscar otra vez.
3. Como Sofía, quiero un enlace en inglés para cada área, para usarlo en cada CV.

## Qué incluye

- **Las mismas páginas en inglés**, en las tres skins: las portadas, Proyectos, cada área, el dashboard, Sobre mí y el detalle de cada proyecto.
- **La misma dirección con `/en` adelante.** Por ejemplo, `/moderna/proyectos/datos/` pasa a `/en/moderna/proyectos/datos/`.
- **Un enlace para cambiar de idioma** arriba de todo, "English" o "Español". Se queda en la misma página y en la misma skin.
- **Las descripciones de las imágenes** y lo que se ve al compartir un enlace, también traducidos.

En inglés se agrega un dato que en Argentina se da por sabido: qué hace la fundación. La ciudad no se dice en ningún idioma, a pedido de Sofía. Los enlaces a las demos y al caso de estudio avisan que están en español.

## Textos

Están todos en [`src/data/english.ts`](../../src/data/english.ts), cada uno al lado de su original. Los del dashboard que cambian al filtrar (números, fechas, "1 commit") están en [`words.ts`](../../src/data/dashboard/words.ts), y los de cada cambio, en [`changes-english.ts`](../../src/data/dashboard/changes-english.ts).

El dashboard se actualiza solo todos los días. Si trae un cambio nuevo que todavía no tiene traducción, lo muestra en español en vez de frenar la publicación.

## Qué no incluye

- **Elegir el idioma por la persona.** La web no redirige según el navegador: cada enlace abre siempre lo mismo.
- **Las capturas, las demos y el caso de estudio.** Siguen en español.

## Dónde va el idioma

Al principio estaba en el menú. Se elige una sola vez, al llegar, y ahí le quitaba lugar a las secciones, que se usan todo el tiempo.

| Opción                         | A favor                                     | En contra                                                    |
| ------------------------------ | ------------------------------------------- | ------------------------------------------------------------ |
| **En el encabezado** (elegida) | Es donde se lo busca y se ve sin abrir nada | Con la página ya bajada, hay que volver arriba               |
| Al final, junto al contacto    | No ocupa lugar                              | Quien no lee español no llega hasta ahí                      |
| Un botón flotante              | Está siempre a mano                         | Sería el tercero, junto al menú y la pausa, y taparía textos |
| Solo en la entrada             | La página queda más limpia                  | Quien llega por un enlace directo no pasa por la entrada     |

## Criterios de aceptación

Valen los de las otras specs que hablan de todas las páginas. Además:

| N.º  | Dado                                              | Cuando                         | Entonces                                                      |
| ---- | ------------------------------------------------- | ------------------------------ | ------------------------------------------------------------- |
| CA1  | Cualquier página en inglés                        | se lee entera                  | no queda ningún texto en español                              |
| CA2  | Cualquier página de una skin                      | se cambia el idioma arriba     | se abre la misma página, en la misma skin y en el otro idioma |
| CA3  | Cualquier página, en una computadora o un celular | se abre                        | el cambio de idioma se ve sin bajar ni abrir el menú          |
| CA4  | Cualquier página en inglés                        | se toca un enlace interno      | se sigue en inglés                                            |
| CA5  | La entrada                                        | se cambia el idioma            | se abre la entrada en el otro idioma                          |
| CA6  | Cualquier página                                  | la lee un buscador o un lector | sabe en qué idioma está y cuál es la misma página en el otro  |
| CA7  | Un texto nuevo en español                         | le falta la traducción         | la web no se construye y dice qué texto falta                 |
| CA8  | Cualquier página en inglés                        | se abre a 360 y a 1280 px      | entra en la pantalla y no tiene errores de accesibilidad      |
| CA9  | El dashboard en inglés                            | se filtra                      | los números, las fechas y los avisos siguen en inglés         |
| CA10 | Un cambio nuevo del dashboard, sin traducir       | se publica la web              | se ve en español, marcado como tal, y no frena la publicación |
