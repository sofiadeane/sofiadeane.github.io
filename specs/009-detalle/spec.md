# 009 · Detalle de cada proyecto

> Estado: **construida, falta que Sofía la apruebe**. No está publicada.

## Problema

La página de proyectos cuenta lo principal, para leerla rápido. Quien quiere saber más tiene que ir al código, y ahí no se ve qué decidió Sofía ni cómo están armados los sistemas.

## A quién le sirve

- **A quien hace la entrevista técnica:** ve las decisiones, sus alternativas y los diagramas, con enlaces para comprobarlos.
- **A Sofía:** tiene una sola página por proyecto para mandar o para repasar antes de una entrevista.

## Historias

1. Como persona que entrevista, quiero ver qué se decidió y por qué, para hacer preguntas concretas.
2. Como persona que entrevista, quiero ver un diagrama, para entender el sistema sin leer el código.
3. Como persona que recluta, quiero que el detalle sea opcional, para no perder tiempo si no lo necesito.

## Qué incluye

- **Un botón "Ver más"** en cada proyecto de la página de proyectos y en cada fila de la tabla del dashboard. Desde las portadas se llega con un solo clic: cada proyecto lleva directo a su detalle.
- **Una página por proyecto**, en las tres skins, por ejemplo `/moderna/proyectos/donatrack/`:
  1. **Las pantallas**, en una galería que entra en la primera pantalla. En DonaTrack empieza con el video de la demo.
  2. **Qué hace el proyecto y qué hice yo**, a grandes rasgos y en dos columnas. Es lo primero que se lee después de las pantallas. Abajo, el contexto y las tecnologías. Cada tecnología dice en cuántos commits míos está y los abre en el dashboard, para que se pueda comprobar.
  3. **Un recorrido**, que es el hilo conductor. En DonaTrack sigue a una donación: se carga, se asigna, viaja y se ve. Se avanza de a un paso. A la vista queda solo qué hice, al lado de la pantalla; las decisiones, los enlaces y el diagrama se despliegan. Mientras se leen, la pantalla se queda fija.
  4. **Los diagramas**, de a uno: clases o despliegue. Dos proyectos no tienen clases: ahí es un diagrama de módulos o de estructuras, y la página lo dice. El de componentes de DonaTrack es el original de la entrega.
  5. **Todo lo demás**, plegado: mis contribuciones, las otras decisiones y todos los cambios, uno por uno. Son los datos del dashboard y se actualizan solos.
- **Un explorador de diagramas** a pantalla completa:
  - En DonaTrack primero se ve el mapa de paquetes de cada servicio. Tocar un paquete lo abre y muestra sus clases.
  - Lo que se conecta con otro paquete atraviesa el borde y termina en una etiqueta con el nombre de esa clase. Tocarla abre su paquete.
  - Una flecha de retorno, sin texto, vuelve al paquete anterior tal como estaba.
  - Tocar una clase muestra con quién se conecta y apaga el resto.
  - Se acerca, se aleja y se arrastra, con mouse, dedos o teclado.

## De dónde sale cada cosa

| Proyecto                | Decisiones                                          | Diagramas                                           |
| ----------------------- | --------------------------------------------------- | --------------------------------------------------- |
| DonaTrack               | Los registros de decisiones del repositorio         | La documentación de la entrega final                |
| Código a Voluntad       | Los pull requests y la documentación del front      | Los modelos del backend y `docker-compose`          |
| UTN.BA Helper           | La propuesta (issue 126) y sus cuatro pull requests | El código de la extensión                           |
| Red por la Infancia     | La investigación, en `docs/`                        | El código del sitio que cuenta el caso              |
| Guía de estudio de AM2  | Los pull requests y el código                       | `index.html` y la publicación del sitio             |
| Dashboard               | Las specs y el código de esta web                   | El código y `.github/workflows`                     |
| R2D2                    | Mis commits en el repositorio                       | El código en C, tal como se entregó                 |
| Gestión de bicicletería | El documento de estrategia y los scripts            | Los dos scripts de creación, tal como se entregaron |

## Qué no incluye

- **Seguimiento de estudiantes:** no tiene código ni datos públicos para mostrar.
- **Traducir el código.** En inglés, los nombres de clases, atributos y funciones quedan como están en el repositorio, y la página lo avisa.
- **La carpeta de Drive de DonaTrack:** es privada y pide iniciar sesión. Los diagramas están en la web.

## Criterios de aceptación

| N.º  | Dado                                               | Cuando                          | Entonces                                                                                                                                                                                                                                               |
| ---- | -------------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CA1  | La página de proyectos                             | se toca "Ver más"               | se abre el detalle de ese proyecto, en la misma skin                                                                                                                                                                                                   |
| CA2  | La tabla del dashboard                             | se toca "Ver más"               | se abre el detalle, sin elegir la fila                                                                                                                                                                                                                 |
| CA3  | El detalle de un proyecto                          | se lee                          | están todos los cambios que cuenta el dashboard, con su enlace                                                                                                                                                                                         |
| CA4  | Una decisión                                       | se lee                          | dice en lugar de qué se tomó y por qué                                                                                                                                                                                                                 |
| CA5  | La galería y el recorrido                          | se avanza                       | se ve una pantalla o un paso por vez, y "Verlo en el diagrama" abre la clase indicada. Los nombres de los pasos no se pisan: donde no entran todos, se ve solo el del paso abierto                                                                     |
| CA6  | Un diagrama                                        | se toca                         | se abre a pantalla completa; de un paquete se salta a otro y se vuelve, también con teclado                                                                                                                                                            |
| CA7  | El detalle de un proyecto                          | se cambia el idioma o la skin   | los dos llevan al mismo detalle                                                                                                                                                                                                                        |
| CA8  | El detalle de un proyecto                          | se abre a 360 y a 1280 px       | entra en la pantalla y no tiene errores de accesibilidad                                                                                                                                                                                               |
| CA9  | El detalle de un proyecto                          | no hay JavaScript               | se ve todo, y los diagramas están escritos en palabras                                                                                                                                                                                                 |
| CA10 | Cualquier diagrama de clases, módulos o despliegue | se mira                         | los nombres entran en su caja; las líneas van en ángulo recto, no se enciman ni pasan por detrás de nada, y casi no se cruzan                                                                                                                          |
| CA11 | Una tecnología del detalle que dejó commits        | se toca                         | el dashboard muestra esos commits, y son los que decía                                                                                                                                                                                                 |
| CA12 | El detalle de un proyecto                          | se baja de las pantallas        | lo primero que se lee es qué hace el proyecto y qué hice yo                                                                                                                                                                                            |
| CA13 | Un paso del recorrido con pantalla, en escritorio  | se despliegan las decisiones    | la pantalla se queda a la vista mientras se lee                                                                                                                                                                                                        |
| CA14 | El detalle en la única, en escritorio              | se baja por la página           | el pez hace curvas abiertas, sin rulos ni textos tapados: entra por la derecha y sale por la izquierda al final del recorrido y debajo del diagrama. No se lo ve mientras se mira el diagrama ni mientras se lee "Todo lo demás", y termina en su nido |
| CA15 | El mapa de paquetes de DonaTrack                   | se mira, en español o en inglés | cada tarjeta es tan ancha como necesita su nombre, que no se corta                                                                                                                                                                                     |
| CA16 | Los textos del detalle                             | se leen                         | usan todo el ancho de su contenedor                                                                                                                                                                                                                    |
