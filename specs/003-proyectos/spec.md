# 003 · Proyectos

> Estado: **construida el 26/12/2026 y publicada el 27/12/2026 a pedido de Sofía**. Textos y plan aprobados por Sofía ese día.

## Problema

La portada dice qué hace Sofía, pero no lo muestra. El sello "Ver proyectos" lleva a la lista de repositorios de GitHub: ahí no se entiende qué resolvió cada proyecto ni qué parte hizo ella, sobre todo en los trabajos en equipo.

## A quién le sirve

- **A quien recluta sin perfil técnico:** entiende en un minuto qué problema había y qué cambió.
- **A quien evalúa código:** llega con un clic al cambio exacto que hizo Sofía, sin buscar en el historial de un equipo.
- **A Sofía:** tiene un relato corto y comprobable de cada proyecto, que también le sirve para una entrevista.

## Historias

1. Como persona que recluta, quiero ver qué problema resolvió cada proyecto, para saber si su experiencia sirve para mi búsqueda.
2. Como persona que evalúa código, quiero ver qué hizo Sofía y abrir la evidencia, para no confundirlo con el trabajo de su equipo.
3. Como persona que recluta para un área, quiero ver de qué área es cada proyecto, para ir directo al que me interesa.

## Qué incluye

Una página de proyectos en cada skin: `/minimalista/proyectos/`, `/moderna/proyectos/` y `/unica/proyectos/`. Se llega desde las tres portadas. En la moderna, el sello pasa a llevar ahí.

### En la portada

Después de la presentación, cada portada tiene una sección con los siete proyectos: la captura principal, el nombre, el tipo, lo principal que hizo Sofía en una frase, su rol y hasta cuatro tecnologías. Así, quien mira rápido ya sabe qué hizo sin entrar. La captura y el texto alternan los lados. Cada fila lleva directo al detalle de ese proyecto (spec 009) y, al final, un botón lleva a la página entera. En la única, el título y el botón van centrados, y al pasar el puntero el nombre se subraya y muestra una flecha ↗. En una pantalla táctil se ven siempre, porque no hay puntero. En la moderna son bloques de color: las estampillas quedan solo en la pila de arriba.

### En la página de proyectos

Cada proyecto muestra siempre lo mismo, en este orden:

| Parte       | Qué responde                                                       |
| ----------- | ------------------------------------------------------------------ |
| Nombre      | ¿Cómo se llama y de qué área es?                                   |
| Problema    | ¿Qué le pasaba a quién?                                            |
| Imágenes    | ¿Cómo se ve? Una o dos capturas, en las tres skins                 |
| Qué hizo    | ¿Qué hizo Sofía? Los puntos que entran al lado de las capturas     |
| Contexto    | ¿Sola o en equipo? ¿De cuántas personas? ¿Dónde? ¿En qué estado?   |
| Tecnologías | ¿Con qué se hizo? Solo lo que ella usó                             |
| Enlaces     | ¿Dónde se ve? El código y, si existe, la versión que se puede usar |

**El texto nunca es más alto que las capturas.** Lo que no entra se lee en "Ver más", que lleva al [detalle del proyecto](../009-detalle/spec.md): ahí está todo lo que hizo, con su evidencia. En una pantalla más ancha entran más puntos; después de los puntos van el contexto y las tecnologías. En el celular, donde el texto va abajo de las capturas, quedan los dos primeros puntos.

Al final de la página están los tres botones de públicos. Llevan a la misma página en otra skin, así la prueba de concepto se ve también con contenido más largo.

### Orden

Lo ordena Sofía a mano, de lo que mejor muestra lo que sabe hacer a lo más puntual. Antes iba primero lo que estaba en curso, y la página abría con cambios que todavía esperan revisión.

1. DonaTrack
2. Código a Voluntad
3. Dashboard de mi actividad en GitHub
4. Rediseño Red por la Infancia
5. Gestión de bicicletería
6. R2D2
7. Guía de estudio de AM2
8. UTN.BA Helper

### Textos

Los textos vigentes están en [projects.ts](../../src/data/projects.ts). Cada afirmación salió de leer el cambio que enlaza. Arriba de los puntos, los proyectos en equipo dicen: **"Algunas de mis contribuciones"**.

#### 1. UTN.BA Helper · Código abierto

- **Problema:** planificar la carrera en la UTN obliga a cruzar a mano el plan, las correlativas y lo aprobado.
- **Algunas de mis contribuciones:**
  - Un planificador para elegir cuándo cursar cada materia y ver cómo queda la carrera. [PR 125](https://github.com/pablomatiasgomez/utn.ba-helper/pull/125)
  - Avisos de lo que falta para cursar una materia y de cuáles atrasarían el título. [PR 125](https://github.com/pablomatiasgomez/utn.ba-helper/pull/125)
  - Las correlativas a la vista en cada materia, en lugar de escondidas. [PR 122](https://github.com/pablomatiasgomez/utn.ba-helper/pull/122)
  - Lo que falta para el título intermedio y las certificaciones. [PR 123](https://github.com/pablomatiasgomez/utn.ba-helper/pull/123)
  - El plan para descargar en PDF, imagen o Excel, sin sumar dependencias. [PR 124](https://github.com/pablomatiasgomez/utn.ba-helper/pull/124)
  - Privacidad: lo planificado queda en el navegador y los archivos no llevan nombre ni legajo. [PR 124](https://github.com/pablomatiasgomez/utn.ba-helper/pull/124) y [125](https://github.com/pablomatiasgomez/utn.ba-helper/pull/125)
- **Contexto:** aporte individual a una extensión de Chrome de código abierto con 10.000 usuarios, hecha y mantenida por estudiantes que la usan. Mis cuatro cambios esperan revisión.
- **Tecnologías:** JavaScript, extensiones de Chrome.
- **Enlaces:** [código](https://github.com/pablomatiasgomez/utn.ba-helper)

#### 2. Rediseño Red por la Infancia · UX/UI

- **Problema:** el sitio de la fundación no acompaña a quien llega desde el celular o necesita ayuda urgente. Solo el 4 % llega a la página "Necesito ayuda".
- **Qué hice:**
  - Una auditoría del sitio, con 21 problemas documentados.
  - El análisis de 12 meses de Google Analytics.
  - Una entrevista con la directora ejecutiva, que sumó dos públicos nuevos.
  - La comparación con otras 18 organizaciones.
  - Más de 30 historias de usuario. De ahí salen las secciones nuevas y las que cambian de lugar: ayuda fija en todas las pantallas, primero el celular y una entrada para cada público.
  - El sitio que cuenta el proceso, programado sin frameworks.
- **Contexto:** trabajo individual para la fundación. Prototipo en curso, etapa 4 de 5.
- **Tecnologías:** Figma, Google Analytics, HTML, CSS y JavaScript.
- **Enlaces:** [caso de estudio](https://sofiadeane.github.io/redesign-Red-por-la-Infancia/) · [proceso](https://sofiadeane.github.io/redesign-Red-por-la-Infancia/proceso.html), que tiene la evidencia de los seis puntos

#### 3. DonaTrack · Backend, datos y diseño

- **Problema:** quien dona no sabe si su donación llegó, y a las organizaciones les cuesta seguirla. DonaTrack registra el recorrido completo.
- **Algunas de mis contribuciones:**
  - El prototipo navegable del sitio, con datos de ejemplo. [Demo](https://sofiadeane.github.io/frontend-donatrack/)
  - La estética final de las pantallas, con guías para quien entra por primera vez. [PR 979](https://github.com/tsorren/DonaTrack-TP-DDS/pull/979)
  - Un almacenamiento privado para planillas y fotos. De paso, cerré una falla que permitía leer cualquier archivo del servidor. [PR 908](https://github.com/tsorren/DonaTrack-TP-DDS/pull/908)
  - El pedido de entregas: si un transporte lo rechaza, pasa al siguiente; si no responde, reintenta. [Cambio ff4d43b](https://github.com/tsorren/DonaTrack-TP-DDS/commit/ff4d43bab)
  - Una importación que ya no carga a todas las personas por cada fila para encontrar duplicados. [Cambio 630aba1](https://github.com/tsorren/DonaTrack-TP-DDS/commit/630aba19a)
  - Una sola consulta con GraphQL en lugar de dos, que pide solo lo que la pantalla muestra. [PR 1022](https://github.com/tsorren/DonaTrack-TP-DDS/pull/1022)
- **Contexto:** equipo de nueve personas para Diseño de Sistemas, UTN FRBA, 2026. Terminado, con ajustes en revisión.
- **Tecnologías:** Java, Spring Boot, PostgreSQL, MinIO, GraphQL, Thymeleaf, HTMX.
- **Enlaces:** [probar](https://sofiadeane.github.io/donatrack-demo/) · [código](https://github.com/tsorren/DonaTrack-TP-DDS)

#### 4. Código a Voluntad · Full stack

- **Problema:** hay organizaciones sociales que necesitan software y no pueden pagarlo, y personas de sistemas que quieren ayudar. La plataforma las conecta.
- **Algunas de mis contribuciones:**
  - Casi todo el front: las 26 pantallas de la maqueta y su conexión con el backend. Cambios [ff966cf](https://github.com/FMartineezz/Tp-dds-CodigoAVoluntad/commit/ff966cf) y [a7a4e04](https://github.com/FMartineezz/Tp-dds-CodigoAVoluntad/commit/a7a4e04)
  - La suite de pruebas del backend, rehecha para correr contra una base de datos real en memoria. [PR 61](https://github.com/FMartineezz/Tp-dds-CodigoAVoluntad/pull/61)
  - Endpoints nuevos: los proyectos de cada organización, el equipo de cada proyecto y el historial de cada persona que colabora. [Cambio 2abec0f](https://github.com/FMartineezz/Tp-dds-CodigoAVoluntad/commit/2abec0f)
  - Opciones de accesibilidad que cada persona activa y guarda: texturas en los gráficos, íconos en los estados, texto más grande y menos animaciones. [PR 67](https://github.com/FMartineezz/Tp-dds-CodigoAVoluntad/pull/67)
  - Menos consultas a la base: de una por cada habilidad a una sola para todas. [Cambio 4cf8003](https://github.com/FMartineezz/Tp-dds-CodigoAVoluntad/commit/4cf8003)
  - Dependencias armadas en un solo lugar y validación de datos con zod. [PR 40](https://github.com/FMartineezz/Tp-dds-CodigoAVoluntad/pull/40)
- **Contexto:** equipo de cinco personas para Desarrollo de Software, UTN FRBA, 2026. Terminado.
- **Tecnologías:** React, Node.js, Express, MongoDB, Keycloak, Jest.
- **Enlaces:** [probar](https://sofiadeane.github.io/codigo-a-voluntad-demo/) · [código](https://github.com/FMartineezz/Tp-dds-CodigoAVoluntad)

El "casi todo" está medido: en la versión actual, Sofía escribió el 88 % de las líneas del front y el 95 % de las pruebas del backend.

#### 5. Guía de estudio de AM2 · Apuntes interactivos

- **Problema:** en la facultad nos compartimos los apuntes, pero cuesta estudiar de un PDF eterno. Y en Análisis Matemático 2 hay temas que un gráfico fijo no alcanza a explicar.
- **Qué hice:**
  - Los apuntes, escritos como si se los explicara a otra persona.
  - Gráficos en 3D para girar y explorar, dentro de los ejercicios resueltos. [PR 3](https://github.com/sofiadeane/AM2-ApuntesInteractivos/pull/3)
  - Exploradores de los teoremas de Green, Stokes y Gauss, con el cálculo en vivo. [PR 12](https://github.com/sofiadeane/AM2-ApuntesInteractivos/pull/12)
  - Cuestionarios que corrigen al instante, cronómetro de examen y avance guardado en el navegador. [PR 3](https://github.com/sofiadeane/AM2-ApuntesInteractivos/pull/3)
  - Todo en un solo lugar: las doce unidades, los apuntes para descargar y parciales de otros años.
- **Contexto:** trabajo individual para Análisis Matemático 2, UTN FRBA, 2026. Terminado. En un cuatrimestre llegó a 43 usuarios de forma orgánica, con solo compartirlo en dos grupos. La cifra la dio Sofía.
- **Tecnologías:** HTML, CSS, JavaScript, GeoGebra, JSXGraph.
- **Enlaces:** [probar](https://sofiadeane.github.io/AM2-ApuntesInteractivos/) · [código](https://github.com/sofiadeane/AM2-ApuntesInteractivos)

#### 6. Dashboard de mi actividad en GitHub · Datos y full stack

- **Problema:** el trabajo de Sofía está repartido en repositorios de distintos equipos, y su perfil de GitHub muestra solo una parte.
- **Qué hice:** el proceso diario que trae, prueba y publica los datos; las reglas que detectan tecnologías; los filtros; la clasificación de cada cambio con ayuda de IA; el cuidado de lo privado; los gráficos sin librerías. La evidencia son los archivos de este repositorio.
- **Enlaces:** abre el dashboard en la misma skin · código.

#### 7. R2D2 · Sistema operativo en C

- **Problema:** entender por dentro cómo un sistema operativo reparte el procesador y la memoria. Son seis programas en C que se comunican por red.
- **Algunas de mis contribuciones:** la compactación de la memoria, la memoria física repartida entre varios programas, las correcciones de bloqueos entre hilos, los mutex y las colas del planificador, la entrada y salida de texto, y el script de pruebas. Solo se citan cambios de Sofía anteriores a la entrega, que fue el 31/7/2026 (`cf1634b`).
- **Lo que hizo el resto del equipo no se le atribuye:** el planificador de corto plazo, las colas multinivel y los algoritmos Best Fit y Worst Fit.
- **Contexto:** trabajo en equipo para Sistemas Operativos, UTN FRBA, 2026. Falta que Sofía confirme de cuántas personas.

#### 8. Gestión de bicicletería · SQL y datos

- **Problema:** una cadena de bicicleterías guarda todas sus operaciones en una sola tabla de 291.899 filas y 89 columnas.
- **Algunas de mis contribuciones:** el análisis de los datos, la migración, el trigger, el modelo de BI y sus once vistas. La base de ejemplo y los controles son posteriores a la entrega, y se aclara.
- **El modelo relacional se cuenta en plural:** lo diseñó todo el equipo.
- **Contexto:** equipo de cuatro personas para Base de Datos, UTN FRBA, 2026. Los nombres de las cuatro están en el README del repositorio.
- **La base original no se publica:** es de la cátedra.

### Imágenes

Capturas, no video. Se entienden de un vistazo, no hay que darles play, pesan poco y se leen con un lector de pantalla. Un video obliga a esperar, y quien recluta suele mirar rápido. Lo que se entiende mejor en movimiento se prueba en la demo.

Cada captura demuestra un punto del relato y lleva un epígrafe. Son dos como máximo, a la vista las dos: sin carrusel, porque lo que queda escondido no se mira.

| Proyecto                     | Primera captura                                    | Segunda captura                                          |
| ---------------------------- | -------------------------------------------------- | -------------------------------------------------------- |
| UTN.BA Helper                | Antes: el plan por nivel, solo para mirar          | Después: una materia mientras se arrastra de 2027 a 2028 |
| Rediseño Red por la Infancia | Antes: la portada actual                           | Después: el concepto de la portada nueva                 |
| DonaTrack                    | El recorrido de una donación                       | El panel de camiones, con datos inventados               |
| Código a Voluntad            | La portada                                         | La mensajería, con datos inventados                      |
| Guía de estudio de AM2       | La portada                                         | Un ejercicio con su gráfico en 3D                        |
| Dashboard                    | La primera pantalla, en la única                   | No lleva                                                 |
| R2D2                         | Un diagrama de los seis programas y sus conexiones | No lleva                                                 |
| Gestión de bicicletería      | La tabla original y las 28 en las que se reparte   | Una vista con su resultado de 2025                       |

De UTN.BA Helper, el "antes" sale del repositorio original, sin el cuadro de promedios. El "después" es el prototipo de Sofía, con una carrera inventada.

### Cómo se ve en cada skin

| Skin        | Presentación                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------------ |
| Minimalista | Una lista con líneas finas                                                                             |
| Moderna     | Bloques de color plano. Una sola estampilla por proyecto, con su captura. El relato, en texto suelto   |
| Única       | Bajo el agua: fondo negro, nombres gigantes y el tipo resaltado en verde. El pez acompaña el recorrido |

En las tres, la captura y el texto alternan los lados de un proyecto al siguiente. En el celular van una debajo del otro.

El pez de la única nada en forma de S: sale de atrás de una captura, cruza el agua en diagonal y se mete detrás de la siguiente, también en el último proyecto. Donde no hay capturas, sale de la pantalla. Los textos van siempre delante, sin un fondo que los recorte. En el celular cruza el agua de un borde al otro y sale de la pantalla, una vez hacia cada lado. Cuando se sube, se da vuelta y nada hacia arriba. Termina el recorrido junto al título de los botones de públicos, en un hueco de su mismo tamaño: a la derecha o, en el celular, arriba. En la portada también aparece ahí.

### Versiones para probar

GitHub Pages publica archivos, pero no puede correr un servidor ni una base de datos. Por eso las demos son maquetas: se recorren con datos inventados y lo dicen a la vista.

| Proyecto          | Demo                                                           | Qué muestra                                                                                                  |
| ----------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| DonaTrack         | [Probar](https://sofiadeane.github.io/donatrack-demo/)         | Las pantallas del sistema completo, guardadas como archivos, con los datos y las fotos de ejemplo del equipo |
| Código a Voluntad | [Probar](https://sofiadeane.github.io/codigo-a-voluntad-demo/) | El front, con datos de ejemplo en lugar del backend. Se entra eligiendo un rol, sin clave                    |

Cada demo vive en su propio repositorio y tiene el visto bueno del equipo. En la página, el botón "Probar" lleva a cada una.

## Qué no incluye

- **Una página por proyecto.** El detalle ya está en el caso de estudio y en GitHub. Si un proyecto pide más espacio, tendrá su spec.
- **Datos en vivo de GitHub ni uso de IA.** Van en la spec del dashboard, que es la etapa siguiente.
- **Nombres de compañeros de equipo.**
- **Filtros por área.** Llegaron después, en la [spec 007](../007-perfiles/spec.md).

## Criterios de aceptación

Valen los de la [spec 001](../001-primera-pagina/spec.md) y la [spec 002](../002-skins/spec.md) que hablan de todas las skins. Además:

| N.º  | Dado                                                       | Cuando                                    | Entonces                                                                                 |
| ---- | ---------------------------------------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------- |
| CA1  | Cualquiera de las tres portadas                            | se toca el enlace a proyectos             | se abre la página de proyectos de esa misma skin                                         |
| CA2  | La página de proyectos, en una pantalla muy ancha          | se lee un proyecto                        | están el problema, qué hizo Sofía, el contexto y los enlaces                             |
| CA3  | Un proyecto en equipo                                      | se lee qué hizo Sofía                     | dice "Algunas de mis contribuciones" y su evidencia está enlazada en el detalle          |
| CA4  | Cualquier proyecto                                         | se lee su contexto                        | dice si fue individual o en equipo, y en qué estado está                                 |
| CA5  | La página de proyectos en cualquier skin                   | se toca otro público                      | se abre la misma página en la otra skin                                                  |
| CA6  | Los enlaces de evidencia                                   | corre la revisión de enlaces              | todos abren                                                                              |
| CA7  | La página de proyectos                                     | se mira el orden                          | es el de la sección “Orden”                                                              |
| CA8  | Una pantalla de 360 a 2560 px de ancho                     | se abre la página                         | todo se lee sin desplazarse hacia los costados                                           |
| CA9  | Cualquier skin                                             | se abre la página de proyectos            | cada proyecto tiene una o dos capturas, con descripción y epígrafe                       |
| CA10 | Un proyecto con antes y después                            | se miran sus capturas                     | cada una dice "Antes" o "Después" con texto, y se ven las dos sin tocar nada             |
| CA11 | Cualquiera de las tres portadas                            | se baja a los proyectos                   | cada uno muestra captura, nombre, tipo, resultado y rol, y al tocarlo se abre su detalle |
| CA12 | Una pantalla ancha                                         | se recorren los proyectos                 | la captura y el texto alternan los lados                                                 |
| CA13 | Cualquier página interna de la única                       | el pez nada                               | nunca se queda quieto detrás de un texto: a lo sumo pasa                                 |
| CA14 | Cualquiera de las tres portadas, en una pantalla táctil    | se toca el nombre de un proyecto          | recién ahí se ven el subrayado y la flecha ↗                                             |
| CA15 | Cualquiera de las tres portadas, con mouse                 | se pasa por el nombre de un proyecto      | aparecen el subrayado y la flecha ↗                                                      |
| CA16 | Cualquier página de la única, también la portada           | se llega a los botones de públicos        | el pez queda en su hueco: a la derecha del título o, en el celular, arriba               |
| CA17 | Cualquier página de una skin                               | se llega a los botones de públicos        | una línea los separa de lo anterior                                                      |
| CA18 | Los proyectos o un área en la única, en una pantalla ancha | el pez termina de cruzar un tramo de agua | queda detrás de las capturas del proyecto que sigue o, si no tiene, fuera de la pantalla |
| CA19 | Cualquier página interna de la única                       | se mira un texto                          | va delante del pez y no tiene un fondo propio                                            |
| CA20 | Los proyectos o un área, con las capturas al lado          | se mira un proyecto                       | el texto termina antes que las capturas, sin puntos cortados ni títulos solos            |
| CA21 | Los proyectos o un área, en el celular                     | se mira un proyecto                       | se ven los dos primeros puntos                                                           |
| CA22 | La página de proyectos de la única, en una computadora     | se abre                                   | el nombre del primer proyecto ya se ve, sin bajar                                        |

## Decidido por Sofía

- Los proyectos van también en la portada, y alternan los lados.
- El texto de cada proyecto nunca sobrepasa sus capturas. Lo que sobra queda en su detalle. Reemplaza al desplegable.
- En la única, el tipo de proyecto va siempre resaltado y la pausa es un botón redondo.
- Seis puntos por proyecto, y se aclara que son solo algunas de las contribuciones. En AM2, que es individual, son cinco y dice "Qué hice".
- El orden lo elige Sofía: primero DonaTrack y Código a Voluntad. También suma el dashboard y R2D2 (28/12/2026).
- Las capturas van también en la minimalista.
- El pez vuelve a aparecer en la skin única.
- El contexto dice cuántas personas había en el equipo. En Código a Voluntad fueron cinco.
- UTN.BA Helper se muestra con un antes, del repositorio, y un después, del prototipo con una materia a mitad de camino.
