# 004 · Sobre mí y contacto

> Estado: **textos aprobados por Sofía el 26/12/2026**. El 27/12/2026 pidió que la presentación diga lo mismo en español y en inglés, a partir de una versión resumida de la inglesa.

## Problema

La web muestra qué hace Sofía, pero no quién es ni por qué lo hace. Además, quien termina de leer los proyectos se queda sin cómo escribirle: los contactos están solo en las portadas.

## A quién le sirve

- **A quien recluta:** entiende en un minuto un recorrido que en un CV parece disperso (diseño, docencia, coordinación y sistemas).
- **A quien quiere escribirle:** encuentra cómo hacerlo desde cualquier página.
- **A Sofía:** tiene una presentación que también le sirve para la pregunta "contame de vos".

## Historias

1. Como persona que recluta, quiero saber qué mueve a Sofía y cómo llegó a sistemas, para ver si encaja con el equipo.
2. Como persona que recluta, quiero ver su experiencia y su formación con fechas, para compararlas con mi búsqueda.
3. Como persona interesada, quiero escribirle desde donde esté, para no tener que volver a la portada.

## Qué incluye

### Página "Sobre mí"

Una por skin: `/minimalista/sobre-mi/`, `/moderna/sobre-mi/` y `/unica/sobre-mi/`. Se llega desde las tres portadas. Lleva la presentación, el recorrido y la formación. Cierra con los tres botones que cambian la skin, como las demás páginas.

### Contacto

Una sección igual al final de todas las páginas, también en la de proyectos. Son enlaces, no un formulario: GitHub Pages no puede recibir mensajes, y un formulario obligaría a mandar los datos de quien escribe a un servicio de terceros.

## Textos

Salen de los CVs de Sofía y de lo que contó al armar la web. En la página, el recorrido va en primera persona, como la presentación.

### Presentación

> **Me mueve ayudar.**
>
> Elegí Bioingeniería al terminar el colegio por algo que no cambió: la necesidad de ayudar y aportar valor con lo que sé de ciencia y tecnología. En el camino me desenamoré de la biología y la medicina, y me enamoré de la programación. En Introducción a la Informática descubrí que con una idea y una computadora podía crear sistemas de la nada y construir cosas que nos facilitan la vida todos los días (sin química orgánica ni anatomía avanzada).
>
> Desde 2019 soy parte de la Fundación Red por la Infancia, una organización argentina que trabaja para prevenir la violencia contra niñas, niños y adolescentes. Entré como diseñadora gráfica y hoy coordino proyectos. En el medio también di clases de matemática y fisicoquímica.
>
> Lo que más disfruto es diseñar herramientas que se entienden sin explicación.

### Recorrido

| Desde | Hasta | Qué                                                         | Qué hice                                                                                                                                                                                     |
| ----- | ----- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2024  | Hoy   | Coordinadora de proyectos, Fundación Red por la Infancia    | Soy el puente entre las áreas de la fundación y desarrollo. Lidero el rediseño del sitio: documenté 21 problemas, analicé 12 meses de datos de uso y escribí más de 30 historias de usuario. |
| 2023  | 2024  | Profesora de matemática y fisicoquímica, en dos colegios    | Armé un seguimiento en Excel y Power BI. Mostró que una parte del curso venía bajando en las materias STEM, y por eso reforzamos los repasos antes de cada unidad.                           |
| 2022  | 2024  | Coordinadora de comunicación, Fundación Red por la Infancia | Coordiné la comunicación de la fundación                                                                                                                                                     |
| 2019  | 2022  | Diseñadora gráfica, Fundación Red por la Infancia           | Diseñé piezas gráficas y contenidos digitales                                                                                                                                                |

Cada puesto dice qué se logró, no solo la tarea. De comunicación y de diseño gráfico faltan resultados: los tiene que contar Sofía. Del seguimiento no se dice que el rendimiento haya mejorado, porque no hay un dato que lo muestre.

### Formación

- Ingeniería en Sistemas de Información, UTN FRBA. Desde 2023, cursando 4.º año.
- Bioingeniería, ITBA. De 2019 a 2022, sin terminar.
- Associate Data Analyst in SQL, DataCamp. 2025.
- Inteligencia Artificial y Python, IBM y Guayerd. 2025.
- Google Cybersecurity Professional Certificate. 2025.
- Google UX Design Professional Certificate. En curso.
- Inglés C2, certificado por Cambridge.

### Contacto

> **¿Hablamos?**
>
> Busco una pasantía o mi primer trabajo en sistemas, en desarrollo, datos o UX/UI.

Debajo, los tres enlaces de siempre: Correo, LinkedIn y GitHub. El correo va primero, porque acá el objetivo es escribir.

El cierre se distingue del resto de la página: tiene un fondo propio y "¿Hablamos?" ocupa casi todo el ancho.

| Skin        | Fondo del contacto                                        |
| ----------- | --------------------------------------------------------- |
| Minimalista | Verde suave, por única vez en un bloque entero            |
| Moderna     | Petróleo, con el título en verde                          |
| Única       | Blanco: la página vuelve a la superficie, con olas arriba |

## Cómo se ve en cada skin

Las tres comparten la estructura: el título a la izquierda y el contenido a la derecha. El recorrido es una línea de tiempo, con la fecha chica arriba de cada puesto.

| Skin        | Presentación                                                                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Minimalista | Línea de tiempo fina, con las fechas en gris                                                                                                     |
| Moderna     | Línea gruesa con marcas cuadradas y las fechas como etiquetas verdes. Los contactos son los botones cuadrados. Sin estampillas: son de proyectos |
| Única       | Bajo el agua, con la línea en verde. El pez nada por los espacios vacíos                                                                         |

### El recorrido del pez

En una computadora, los títulos dejan una columna libre abajo. El pez arranca ahí y baja en forma de S. En cada tramo de agua cruza a la derecha y vuelve por el costado del título que sigue; en el segundo hace un rulo. Termina en su hueco, junto a los públicos. En el celular no hay columna libre: cruza el agua y sale de la pantalla, como en los proyectos.

## Qué no incluye

- **Una lista de tecnologías.** Va en el dashboard de GitHub, donde cada una enlaza su evidencia.
- **Power BI y n8n en la fundación.** Todavía no hay nada hecho para mostrar.
- **Un formulario.** Por lo que se explica arriba.
- **Los nombres de los colegios, la localidad y el teléfono.** No hacen falta para decidir si escribirle.

## Decisiones de Sofía

| Pregunta                   | Propuesta                                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------------------- |
| ¿Se puede descargar el CV? | Más adelante. Antes hay que corregirlos: dicen que DonaTrack usa React y nombran Power BI como si ya lo usara |
| ¿Va una foto?              | No por ahora. Cada skin ya tiene su logo como cara                                                            |

## Criterios de aceptación

Valen los de la [spec 001](../001-primera-pagina/spec.md) y la [spec 002](../002-skins/spec.md) que hablan de todas las skins. Además:

| N.º | Dado                         | Cuando                       | Entonces                                                                                                             |
| --- | ---------------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| CA1 | Cualquiera de las portadas   | se toca "Sobre mí"           | se abre la página de esa misma skin                                                                                  |
| CA2 | La página "Sobre mí"         | se lee el recorrido          | cada etapa dice desde cuándo, hasta cuándo, dónde y qué hizo                                                         |
| CA3 | La página "Sobre mí"         | se mira el orden             | lo más reciente está arriba                                                                                          |
| CA4 | Cualquier página de una skin | se llega al final            | están el correo, LinkedIn y GitHub, con el correo primero                                                            |
| CA5 | La página "Sobre mí"         | se toca otra manera de verla | se abre la misma página en la otra skin                                                                              |
| CA6 | La skin única                | se baja por el recorrido     | el pez está siempre a la vista, casi sin pisar los textos; se puede pausar. En el celular cruza el agua y se esconde |
| CA7 | La página "Sobre mí"         | se mira el recorrido         | es una línea de tiempo y las fechas son más chicas que los puestos                                                   |
