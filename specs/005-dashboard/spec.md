# 005 · Dashboard

> Estado: **aprobada** por Sofía el 26/12/2026 para avanzar con los datos, y el 27/12/2026 con los textos y el diseño.
>
> Construido: el tablero completo en las tres skins, con su enlace en el menú y su actualización diaria. Ver el [plan](plan.md) y las [tareas](tareas.md).

## Problema

La página de proyectos cuenta qué resolvió Sofía, pero no cuánto ni cómo trabaja. Esos datos existen en GitHub, repartidos en repositorios de distintos equipos: quien recluta no los va a juntar, y el perfil de GitHub muestra solo una parte.

## A quién le sirve

- **A quien recluta sin perfil técnico:** ve en un minuto cuánto hizo, en qué proyectos y cómo evolucionó.
- **A quien evalúa código o busca un perfil de datos:** filtra, cruza y llega hasta el cambio exacto. El tablero también es una muestra de trabajo de BI.
- **A Sofía:** ve su progreso y qué le falta a cada proyecto.

## Historias

1. Como persona que recluta, quiero ver las cifras generales de un vistazo, para saber si sigo mirando.
2. Como persona que recluta, quiero elegir un proyecto y que todo el tablero cambie, para entender qué hizo en ese.
3. Como persona que evalúa código, quiero ver el detalle de cada cambio y abrirlo, para comprobarlo.
4. Como persona que evalúa código, quiero saber cómo usa la IA, para ver con qué criterio trabaja.
5. Como Sofía, quiero que los datos se actualicen solos, para no mantenerlos a mano.

## Qué incluye

Un tablero como los de Power BI: una sola página que va de lo general al detalle. **Cada gráfico también es un filtro.** Si se toca DonaTrack en la tabla, las cifras, la curva, las tecnologías y el resto pasan a hablar de DonaTrack.

| Zona            | Qué responde                               | Cómo se ve                                                                                                       | Qué se puede tocar                                                                   |
| --------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Filtros         | Qué se está mirando                        | Una frase: "Esto hice en **DonaTrack** con **Java** durante **2026** mirando **las pruebas**"                    | Cada parte en negrita es una lista                                                   |
| Commits         | Cuánto y cuándo                            | Número gigante, el total de cada año y curva por mes. Con un filtro, el total queda punteado atrás para comparar | Cada año elige ese año. Los dos extremos del eje se arrastran para elegir el período |
| PRs, revisiones | Cuántos                                    | Una marca por cada uno. Las que están en revisión van vacías                                                     | Cada PR abre el suyo en GitHub                                                       |
| Contribuciones  | Cuántas en todo GitHub, con repos privados | Número y medidor que se llena con lo que está en repos públicos                                                  | Nada: es una cifra general                                                           |
| Proyectos       | Cuánto hice en cada uno                    | Tabla con una curva chica y cuatro marcas de estándares                                                          | La fila elige el proyecto y abre el problema que resuelve y sus estándares           |
| Tecnologías     | Qué uso más                                | Círculos: más grande, en más commits                                                                             | El círculo elige la tecnología                                                       |
| Cambios         | Qué hice, de qué tipo y si está integrado  | Cintas que van del proyecto al tipo de cambio y a su estado                                                      | El proyecto y el tipo                                                                |
| Líneas          | Si construyo de cero o trabajo sobre algo  | Columnas por mes: arriba lo que agregué, abajo lo que borré                                                      | La columna elige el mes                                                              |
| Días            | Con qué constancia                         | Un círculo por día                                                                                               | Nada                                                                                 |
| IA              | Con qué criterio la uso                    | Dos historias en cuatro pasos                                                                                    | Los enlaces a la evidencia                                                           |
| Detalle         | Qué hice exactamente                       | Una tabla con cada cambio                                                                                        | El enlace al código                                                                  |
| Fuentes         | De dónde sale cada dato                    | Texto                                                                                                            | Nada                                                                                 |

**Los cuatro filtros se combinan:** proyecto, tecnología, período y tipo de cambio. Tocar otra vez lo elegido lo suelta, y "Ver todo" limpia todo. La dirección los guarda: Sofía puede mandar un link que abre directo en DonaTrack. El botón "atrás" deshace el último.

**Períodos:** todo, últimos 3 meses, últimos 12 meses, un año o los meses que se elijan en los gráficos. Se cuentan desde el último mes con datos, no desde el día de la visita.

**Lo que no cambia con los filtros:** los estándares, que son el estado de hoy, y las historias de IA, que solo siguen al proyecto. Las contribuciones solo siguen al período: GitHub no dice de qué proyecto son.

**Lo que no se puede saber lleva una raya, no un cero.** Una revisión es a código de otra persona: no se separa por tecnología ni por tipo.

**Una zona sin datos lo dice.** Por ejemplo, "Otros públicos" no suma líneas.

### Cómo se ve en cada skin

El contenido y los gráficos son los mismos. Cambia el diseño:

- **Minimalista:** sin cajas. Líneas finas, números livianos y gráficos rayados, como impresos.
- **Moderna:** tarjetas de color con borde y sombra marcados. Usa la paleta de la skin.
- **Única:** todo pasa bajo el agua y cada dato toma la forma de lo que cuenta. Al verde de la skin se le suman coral, azul y lila.

En la única:

| Dato            | Forma                                                                                                                                                               |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Commits         | Detrás del número se escribe código hexadecimal que va cambiando. No es al azar: son los cambios de la lista del final. Va muy tenue y se detiene al pasar el mouse |
| PRs             | Una pecera donde los peces van y vienen, despacio. Al pasar el mouse se ordenan en una grilla. Los que están en revisión son huecos                                 |
| Revisiones      | Código a oscuras que ilumina una linterna: cada palabra es una revisión                                                                                             |
| Contribuciones  | Un tanque con agua hasta la parte pública                                                                                                                           |
| Tecnologías     | Burbujas con brillo, con un color por familia                                                                                                                       |
| Días            | El año en una vuelta, como un sonar: cada semana es un rayo y cada día, un punto                                                                                    |
| Líneas          | Lo escrito asoma sobre el agua y lo borrado se hunde                                                                                                                |
| Tipos de cambio | Cada tipo tiene su color, el mismo en las cintas y en la lista                                                                                                      |

### Qué se mueve

El movimiento responde a lo que hace la persona y muestra qué cambió. En la única, además, hay cosas vivas: el código hexadecimal, el agua, los peces y el brillo de las burbujas se mueven solos. El botón de pausa del pez detiene todo junto.

- Al filtrar, los números cuentan hasta el valor nuevo, la curva se deforma, los círculos crecen o se achican y las cintas cambian de grosor.
- Al señalar un proyecto, su curva aparece como adelanto, antes de elegirlo.
- Al señalar una marca, un cartelito dice el dato exacto. También aparece con el teclado.
- Con las animaciones reducidas en el sistema, todo cambia de una vez.

### De dónde sale cada dato

Cada dato dice si es **automático** (sale de GitHub), **analizado** (Claude lo clasifica leyendo el código) o **declarado** (lo escribe Sofía).

| Dato                   | Origen     | Cómo se cuenta                                                                                 |
| ---------------------- | ---------- | ---------------------------------------------------------------------------------------------- |
| Contribuciones         | Automático | Las del calendario de GitHub, con las de repos privados                                        |
| Commits                | Automático | Los de Sofía en la rama donde se trabajó, sin las uniones de ramas                             |
| PRs                    | Automático | Los que abrió Sofía, integrados o abiertos. Los cerrados no suman: varios repiten código       |
| Revisiones             | Automático | Las hechas a PRs de otras personas. Las que hizo en los propios no cuentan                     |
| Tecnologías            | Automático | Cada commit suma en las que usan los archivos que tocó. Un commit puede sumar en varias        |
| Líneas                 | Automático | Commit por commit, sin dependencias, generados, datos exportados ni documentación              |
| Tipo de cambio         | Analizado  | Claude lee el código de cada cambio y lo clasifica. Cada uno enlaza a su PR o a su commit      |
| Estándares             | Automático | Se busca en cada repositorio si hay pruebas, verificación automática, revisión y documentación |
| Problemas que resolvió | Declarado  | Salen de la página de proyectos, sin escribirlos dos veces                                     |
| Uso de IA              | Declarado  | Los textos de más abajo                                                                        |

**Por qué el tipo se analiza.** Más de la mitad de los commits no dice si es una funcionalidad o una corrección, y un PR suele mezclar varias cosas. Hay que leer el código y mirar si eso ya existía. El tablero aclara que lo clasificó una IA y enlaza cada cambio para que cualquiera lo compruebe.

**Por qué no alcanza con los números de GitHub.** GitHub cuenta solo la rama principal, y en Código a Voluntad el equipo trabajó con una rama por entrega: ahí figuran 12 commits de Sofía. En su fork, todo se une en `main` y son más de 60. El tablero lee los commits y las líneas del fork, y los PRs y las revisiones del repositorio del equipo.

**Commits en PRs de otras personas.** En varios casos Sofía sumó commits a un PR que abrió alguien del equipo. Esos commits y sus cambios cuentan, con enlace al commit. El PR no, y no se nombra a quien lo abrió.

### Funcionalidades creadas y modificadas

Clasificación del 26/12/2026 sobre 43 PRs y los commits que no estaban en un PR propio. La lista completa está en [changes.json](../../src/data/dashboard/changes.json).

| Proyecto                     | Creadas | Modificadas | Correcciones |
| ---------------------------- | ------- | ----------- | ------------ |
| DonaTrack                    | 8       | 26          | 12           |
| Código a Voluntad            | 17      | 7           | 12           |
| Rediseño Red por la Infancia | 5       | 4           | 1            |
| Guía de estudio de AM2       | 8       | 3           | 4            |
| **Total integrado**          | **38**  | **40**      | **29**       |
| En revisión                  | 3       | 2           | 1            |

Las 3 creadas en revisión son de UTN.BA Helper. "Otros públicos" suma aparte 1 modificada. La cuenta es estricta: ante la duda, un cambio va como modificado o no suma.

### Commits y líneas

Al 26/12/2026. El tablero siempre muestra lo último.

| Proyecto                     | Commits | En archivos nuevos | En archivos que ya existían | Borradas |
| ---------------------------- | ------- | ------------------ | --------------------------- | -------- |
| DonaTrack                    | 135     | 26.774             | 27.268                      | 21.948   |
| Código a Voluntad            | 64      | 19.201             | 15.328                      | 9.996    |
| Rediseño Red por la Infancia | 28      | 8.935              | 3.844                       | 2.159    |
| Guía de estudio de AM2       | 22      | 5.951              | 2.241                       | 3.011    |
| UTN.BA Helper, PRs abiertos  | 4       | 7.690              | 730                         | 870      |

"Otros públicos" suma 145 commits, sin líneas.

### Repos privados

Suman en las cifras generales, en una sola categoría: "Repos privados". No se muestra su nombre, su detalle ni sus líneas.

### Que esté vivo

Los datos se actualizan solos todos los días a la mañana, y también cada vez que se publica un cambio en la web. La página muestra la fecha. Si GitHub no responde, quedan los últimos datos buenos.

El tablero está solo en español. En la versión en inglés de la web, el menú abre el tablero en español.

La clasificación no corre sola: necesita leer código con criterio. Un cambio nuevo aparece con el título de su commit y como "sin clasificar", hasta que Sofía le pida a Claude que lo lea.

## Textos sobre el uso de IA

Aprobados por Sofía el 27/12/2026. Cada afirmación salió de leer el cambio que enlaza.

### Código a Voluntad: las pruebas que nunca fallaban

> **Qué pasó.** Con una entrega encima, la primera suite de pruebas se hizo con IA. En lugar de la base de datos, usaba reemplazos.
>
> **Qué noté.** Yo cambiaba bastante código y ninguna prueba se rompía. Me pareció sospechoso, las abrí y vi que probaban los reemplazos, no el sistema.
>
> **Qué decidí.** Rehacer la suite, también con IA, contra una base de datos real en memoria. Cuando llegó la autenticación la rehíce de nuevo: un servidor de prueba firma credenciales reales y el control de acceso no se simula.
>
> **Cómo lo verifiqué.** Hoy pasan más de 790 pruebas del backend. Antes de rehacerla fallaban 417. Solo se simulan dos servicios externos: el captcha y el envío de mails.

Evidencia: [primera suite](https://github.com/FMartineezz/Tp-dds-CodigoAVoluntad/commit/fd7e763), [PR 61](https://github.com/FMartineezz/Tp-dds-CodigoAVoluntad/pull/61) y [PR 70](https://github.com/FMartineezz/Tp-dds-CodigoAVoluntad/pull/70).

**Respaldo:** la prueba con una credencial falsificada, que era el único hueco, está en el fork desde el 26/12/2026. GitHub corrió las 733 y pasaron.

### DonaTrack: reglas antes que velocidad

> **Qué pasó.** El proyecto era muy grande y en el equipo sabíamos que íbamos a necesitar IA para llegar.
>
> **Qué decidimos en equipo.** Nos reunimos a acordar reglas para los agentes y un protocolo para las personas: primero se piensa el diseño, después se desarrolla con IA comparando alternativas, queda una bitácora que se puede auditar y alguien revisa el código a mano.
>
> **Qué hice.** Trabajé con ese protocolo: dejé registradas mis decisiones y las alternativas que descarté, y en varias pantallas comparé tres versiones antes de elegir.
>
> **Cómo se verifica.** Las reglas están en el repositorio y, en cada cambio, una verificación automática revisa que no queden desactualizadas.

Evidencia: [reglas del equipo](https://github.com/tsorren/DonaTrack-TP-DDS/blob/main/AGENTS.md), [verificación](https://github.com/tsorren/DonaTrack-TP-DDS/blob/main/.github/workflows/agent-governance.yml), [bitácora del almacenamiento](https://github.com/tsorren/DonaTrack-TP-DDS/blob/main/docs/entrega-4/donaciones/bitacora-minio.md) y [comparaciones de pantallas](https://github.com/tsorren/DonaTrack-TP-DDS/blob/main/docs/interfaz/pulido-2026-12-12.md).

## Dónde se construye

En `/minimalista/dashboard/`, `/moderna/dashboard/` y `/unica/dashboard/`. La mesa de trabajo, `/skin/dashboard/`, muestra la moderna. La mesa de trabajo no se publica.

## Qué no incluye

- **Datos de compañeros de equipo.** Ni nombres, ni cifras, ni por qué alguien dejó de participar.
- **Un porcentaje de código hecho con IA.** No se puede medir bien.
- **Un puntaje o una nota general.** Escondería de dónde sale.
- **Figma y Google Analytics.** No dejan commits: el tablero aclara que no están.
- **El seguimiento del colegio.** Es otro tablero, para el verano.

## Criterios de aceptación

Valen los de la [spec 001](../001-primera-pagina/spec.md) y la [spec 002](../002-skins/spec.md) que hablan de todas las skins, con una excepción: el tablero sí usa JavaScript en la minimalista y la moderna (002-CA6), porque sin él no se puede filtrar. Además:

| N.º  | Dado                                           | Cuando                                                        | Entonces                                                                                                         |
| ---- | ---------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| CA1  | El tablero sin filtros, en una computadora     | se abre                                                       | se ven las cuatro cifras generales sin desplazarse                                                               |
| CA2  | El tablero                                     | se elige un proyecto en la frase, la tabla o las cintas       | cambian las cifras, los gráficos y la lista, y se ve qué filtro está puesto                                      |
| CA3  | El tablero                                     | se elige un período en la frase, en una columna o arrastrando | todo muestra solo ese período, menos los estándares y las historias de IA                                        |
| CA4  | Cualquier combinación de filtros               | se suman las partes de una cifra                              | el total coincide con la cifra general. Contribuciones no se parte por proyecto, y las tecnologías se superponen |
| CA5  | Un filtro elegido                              | se copia la dirección y se abre                               | aparece el mismo filtro                                                                                          |
| CA6  | La lista de cambios                            | se toca uno                                                   | se abre su PR o su commit en GitHub                                                                              |
| CA7  | Un dato analizado o declarado                  | se lo mira                                                    | lo dice. "De dónde sale" aclara que el resto es automático                                                       |
| CA8  | Los repos privados                             | se revisa la página y sus archivos                            | aparece la cantidad, nunca un nombre ni un detalle                                                               |
| CA9  | Cualquier gráfico                              | se usa teclado o lector de pantalla                           | se llega a los mismos datos, y ningún dato depende solo del color                                                |
| CA10 | JavaScript desactivado                         | se abre el tablero                                            | se ven las cifras, los gráficos y la lista completa, sin filtros                                                 |
| CA11 | GitHub no responde                             | corre la actualización diaria                                 | la página conserva los últimos datos y su fecha                                                                  |
| CA12 | Un proyecto que no cumple un estándar          | se miran los estándares                                       | dice "no tiene"                                                                                                  |
| CA13 | Una pantalla de 360 a 2560 px de ancho         | se abre el tablero                                            | todo se lee sin desplazar la página hacia los costados                                                           |
| CA14 | Una tecnología o un tipo de cambio             | se lo toca                                                    | todo el tablero muestra solo eso. Tocarlo otra vez lo suelta                                                     |
| CA15 | Un dato que no se puede separar por lo elegido | se filtra                                                     | muestra una raya y dice por qué                                                                                  |
| CA16 | Las animaciones reducidas en el sistema        | se filtra                                                     | los datos cambian de una vez                                                                                     |
| CA17 | La única, donde hay cosas que se mueven solas  | se toca la pausa, o el sistema pide menos movimiento          | todo queda quieto y se ve completo                                                                               |
| CA18 | La pecera de los PRs, en la única              | se pasa el mouse o se llega con el teclado                    | los peces dejan de nadar y se ordenan en una grilla, sin superponerse                                            |
| CA19 | El código hexadecimal, en la única             | se pasa el mouse por la tarjeta                               | se detiene, y sigue al sacarlo                                                                                   |
| CA20 | La linterna de las revisiones, en la única     | se señala una con el mouse o el teclado                       | la luz va hasta ella; al soltarla, sigue recorriendo el código sola                                              |

## Decidido por Sofía

- Un tablero como los de Power BI, con cifras generales o por proyecto.
- El detalle llega a commits, revisiones, PRs, líneas y funcionalidades creadas o modificadas.
- Los repos privados aportan a las cifras, no al detalle.
- Claude clasifica las funcionalidades leyendo el código de los PRs.
- En el fork de Código a Voluntad, las ramas de cada entrega se unen en `main`.
- AM2 es un proyecto formal, con su propio detalle.
- Los gráficos son variados, combinan entre sí y se filtran unos a otros. El stack va en círculos, según cuánto se usa cada tecnología.
- Las transiciones y las respuestas a cada gesto son suaves.
- El tablero sigue sin React.
- "Otros públicos" queda: suma en las cifras y en la evolución. El detalle por proyecto es para los cinco formales.
- Los repos privados suman solo en contribuciones, que es el total que GitHub ya publica.
- En DonaTrack, las reglas para los agentes se acordaron en equipo. El texto no dice que Sofía haya propuesto alguna.
