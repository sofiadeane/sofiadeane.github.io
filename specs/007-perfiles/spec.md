# 007 · Proyectos por área

> Estado: **construida el 27/12/2026**. Sofía aprobó los textos ese día.

## Problema

Sofía se postula a puestos de datos, full stack y UX/UI, con un CV para cada uno. La web muestra todo junto: quien busca a alguien de datos tiene que abrir cuatro proyectos para encontrar qué hizo Sofía con datos.

## A quién le sirve

- **A quien recluta:** ve primero lo que tiene que ver con su búsqueda.
- **A Sofía:** cada CV enlaza a la página que le corresponde.

## Historias

1. Como persona que recluta para un área, quiero ver primero lo que Sofía hizo en esa área, para decidir rápido si le escribo.
2. Como persona que recluta, quiero poder ver también todo lo demás, para conocer el perfil completo.
3. Como Sofía, quiero un enlace para cada CV, para que la web confirme lo que dice.

## Qué incluye

Tres páginas en cada skin, con los mismos proyectos en otro orden. Datos suma uno propio:

| Área       | Dirección                        |
| ---------- | -------------------------------- |
| Datos      | `/moderna/proyectos/datos/`      |
| Full stack | `/moderna/proyectos/full-stack/` |
| UX/UI      | `/moderna/proyectos/ux-ui/`      |

- **Los proyectos** van ordenados por cuántas contribuciones tienen en esa área.
- **Lo que hizo en esa área** va primero. El resto sigue abajo, hasta el alto de las capturas, y completo en el detalle de cada proyecto.
- **La experiencia y la formación** del área van al final.
- **Cuatro enlaces** debajo del título, "Todos", "Datos", "Full stack" y "UX/UI", también en la página de todos los proyectos.

## Textos

Los de los proyectos ya están aprobados en la [spec 003](../003-proyectos/spec.md) y los de la formación, en la [004](../004-sobre-mi/spec.md). Los nuevos:

| Área       | Presentación                                                                                                                                                                                                                   |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Datos      | Cada decisión sale de una necesidad real. Para Red por la Infancia, con 12 meses de datos de uso y una entrevista, escribí más de 30 historias de sus distintos públicos. De ahí sale cada sección que creo o cambio de lugar. |
| Full stack | Hago la pantalla y lo que pasa detrás. En Código a Voluntad armé casi todo el front, sumé endpoints y rehíce las pruebas del backend.                                                                                          |
| UX/UI      | Primero entiendo a quién le sirve. Para Red por la Infancia documenté 21 problemas, entrevisté a la directora ejecutiva y comparé otras 18 organizaciones.                                                                     |

### El proyecto que va solo en Datos

**Seguimiento de estudiantes y tablero en Power BI.** No sale en la portada ni en la lista de todos los proyectos. No nombra al colegio.

- **Problema:** en un aula es difícil ver a tiempo quién necesita ayuda. El seguimiento lo muestra con datos.
- **Qué hizo:**
  - Un seguimiento del rendimiento en Excel y Power BI, para detectar dificultades a tiempo.
  - Con esos datos vi que el rendimiento de una parte del curso venía bajando en las materias STEM. Por eso le dimos más lugar al repaso de temas anteriores antes de empezar cada unidad.
  - En curso: anonimizar los datos del tablero para poder publicarlo.
- **Contexto:** trabajo como profesora de matemática en un colegio, 2024.
- **Tecnologías:** Excel, Power BI.

### De dónde sale el texto de Datos

Las historias están en el [proceso del rediseño](https://sofiadeane.github.io/redesign-Red-por-la-Infancia/proceso.html). Sofía decide qué secciones crear o cambiar de lugar a partir de ellas, y no de un número suelto.

## Qué no incluye

- **La versión en inglés.** Va en otra spec, cuando estos textos estén aprobados: así se traduce una sola vez.
- **Capturas del tablero en Power BI.** Tiene datos de menores: se suman cuando Sofía termine de anonimizarlo.
- **El dashboard de GitHub.** Todavía no está publicado. Cuando lo esté, suma a Datos.

## Criterios de aceptación

Valen los de la [spec 003](../003-proyectos/spec.md) que hablan de la página de proyectos. Además:

| N.º | Dado                   | Cuando                       | Entonces                                                                            |
| --- | ---------------------- | ---------------------------- | ----------------------------------------------------------------------------------- |
| CA1 | La página de proyectos | se toca un área              | se abre la página de esa área, en la misma skin, y queda marcada                    |
| CA2 | La página de un área   | se miran los proyectos       | están los cuatro, más el propio en Datos, y primero va el que tiene más de esa área |
| CA3 | La página de un área   | se mira un proyecto          | lo que Sofía hizo en esa área va antes que el resto                                 |
| CA4 | La página de un área   | se toca otra manera de verla | se abre la misma área en la otra skin                                               |
| CA5 | La página de un área   | se mira el menú              | "Proyectos" está marcado                                                            |
| CA6 | Cualquier área         | se llega al final            | están la experiencia y los estudios de esa área                                     |
