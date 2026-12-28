# 001 · Primera página

> Estado: **aprobada** por Sofía el 25/12/2026. Ese mismo día, después de ver la página, pidió que ocupe la pantalla completa (CA9). El 26/12/2026 sumó una entrada en `/` para elegir la skin. Está, junto con los logos y el pez, en la [spec 002](../002-skins/spec.md).

Esta spec dice **qué** se construye y **cómo se comprueba**. Las herramientas se eligen después, en `plan.md`.

## Problema

El perfil de GitHub de Sofía enlaza a `sofiadeane.github.io`, que hoy da error 404. Quien quiere conocerla llega a una página que no existe.

## A quién le sirve

- **A quien recluta:** entiende en segundos quién es Sofía y cómo contactarla.
- **A Sofía:** tiene un link que funciona y una base publicada para sumar el resto.

## Historias

1. Como persona que recluta, quiero entender quién es Sofía y qué hace apenas abro la página, para decidir si sigo mirando.
2. Como persona que recluta, quiero llegar a su contacto y a su código sin buscar, para dar el siguiente paso.
3. Como Sofía, quiero que un cambio aprobado se publique solo, para no depender de pasos manuales.

## Qué incluye

- Nombre, mensaje principal y una presentación corta.
- Enlaces a GitHub, LinkedIn y correo.
- Publicación automática en `https://sofiadeane.github.io`.

Texto:

> **Sofía María Deane**
>
> Datos, software y diseño para que lo complejo se vuelva simple.
>
> Creo sistemas con sentido, pensados desde quienes los usan.
>
> Tengo 26 años, hago desarrollo web y me estoy formando en ingeniería de datos.

Desde el 27/12/2026, debajo del mensaje va el titular: **"Estudiante de Ingeniería en Sistemas (UTN) · Desarrolladora full stack con base en datos y UX"** y **"Busco pasantía o primer empleo"**. Es lo primero que busca quien recluta, y antes había que llegar al final de la página para leerlo. También es lo que se ve al compartir el link. Desde el 28/12/2026, en la página dice "Busco empleo" y va en una estrella (spec 002).

El mensaje principal es el de la skin moderna. Los de las otras dos están en la [spec 002](../002-skins/spec.md).

## Qué no incluye

Cada una de estas partes va a tener su propia spec:

- Proyectos, CV y "sobre mí" completo.
- Skins: [spec 002](../002-skins/spec.md).
- Páginas por perfil.
- Versión en inglés.
- Dashboard de GitHub.

## Criterios de aceptación

"La página" es cualquiera de las tres skins.

| N.º | Dado                                      | Cuando                                        | Entonces                                                                           |
| --- | ----------------------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------- |
| CA1 | La web está publicada                     | alguien abre `https://sofiadeane.github.io`   | carga la página, sin error 404                                                     |
| CA2 | Un celular de 360 × 640 px                | se abre la página                             | nombre, mensaje y enlaces se ven sin desplazarse hacia abajo ni hacia los costados |
| CA3 | Alguien navega solo con teclado           | recorre la página con Tab                     | llega a todos los enlaces, y siempre ve dónde está el foco                         |
| CA4 | La página terminada                       | corre la revisión automática de accesibilidad | no hay errores                                                                     |
| CA5 | El navegador tiene JavaScript desactivado | se abre la página                             | el contenido y los enlaces funcionan igual                                         |
| CA6 | Alguien comparte el link                  | la red social arma la vista previa            | se ven el nombre, el titular y lo que busca                                        |
| CA7 | Un cambio aprobado                        | llega a la rama principal                     | se publica solo                                                                    |
| CA8 | Un cambio con una verificación que falla  | llega a la rama principal                     | no se publica y sigue en línea la versión anterior                                 |
| CA9 | Una pantalla de 320 a 2560 px de ancho    | se abre la página                             | ocupa todo el ancho y el alto, y las partes se acomodan al tamaño                  |

## Decidido

- **Mensaje principal:** cada skin tiene el suyo.
- **Nombre:** Sofía María Deane, como en los CVs.
- **Correo:** sofiamariadeane@gmail.com, como en los CVs.
