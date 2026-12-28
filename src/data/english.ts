// Todos los textos en inglés, cada uno al lado de su original en español.
// Si cambia el español, hay que cambiarlo también acá: si no, la web no se construye.

import { changesEnglish } from "./dashboard/changes-english";
import { detailsEnglish } from "./details/english";

/** Nombres propios y palabras que se dicen igual en los dos idiomas. */
export const sameInEnglish = [
  "Gateway",
  "Kubernetes.",
  "Trigger",
  "Dashboard",
  "UTN.BA Helper",
  "R2D2",
  "DonaTrack",
  "Código a Voluntad",
  "Fundación Red por la Infancia",
  "UTN FRBA",
  "ITBA",
  "DataCamp",
  "Associate Data Analyst in SQL",
  "Google Cybersecurity Professional Certificate",
  "Google UX Design Professional Certificate",
  "Full stack",
  "UX/UI",
  "GitHub",
  "LinkedIn",
  "Commits",
  "Pull requests",
  "PR 61",
  "PR 70",
];

export const english: Record<string, string> = {
  // El título de las portadas. Lo que va con resaltador se repite aparte.
  "Datos, software y diseño para que lo complejo se vuelva simple.":
    "Data, software and design so that complex things become simple.",
  "se vuelva simple": "become simple",

  // La presentación
  Presentación: "Introduction",
  "Estudiante de Ingeniería en Sistemas (UTN) · Desarrolladora full stack con base en datos y UX":
    "Information Systems Engineering student (UTN) · Full-stack developer with a foundation in data and UX",
  "Busco pasantía o primer empleo": "Looking for an internship or first job",
  "Busco empleo": "Open to work",
  "Creo sistemas con sentido, pensados desde quienes los usan.":
    "I build systems with purpose, designed around the people who use them.",
  "Tengo 26 años, hago desarrollo web y me estoy formando en ingeniería de datos.":
    "I’m 26, I do web development and I’m learning data engineering.",
  "desarrollo web": "web development",
  "ingeniería de datos": "data engineering",
  "Más sobre mí": "More about me",

  // El menú y los botones
  Secciones: "Sections",
  Menú: "Menu",
  Inicio: "Home",
  Proyectos: "Projects",
  "Sobre mí": "About me",
  Contacto: "Contact",
  Estilo: "Style",
  "Estilo: ver el siguiente": "Style: see the next one",
  Pausar: "Pause",
  Seguir: "Resume",
  "¿Querés ver esta web con otro estilo? Tocá la varita del menú.":
    "Want to see this site in another style? Tap the magic wand in the menu.",
  Entendido: "Got it",
  "Ir al inicio": "Go to the home page",

  // Los públicos
  "Un mismo contenido, tres maneras de recorrerlo.": "Same content, three ways to explore it.",
  "No todas las personas buscan lo mismo en una web. Elegí qué querés vos y mirá cómo cambia.":
    "Not everyone wants the same thing from a website. Pick what you want and watch it change.",
  "Quiero ir al grano": "I want the essentials",
  "Quiero recorrer con color": "I want to explore in color",
  "Quiero que me sorprendan": "I want to be surprised",

  // El contacto
  "¿Hablamos?": "Let’s talk",
  "Busco una pasantía o mi primer trabajo en sistemas, en desarrollo, datos o UX/UI.":
    "I’m looking for an internship or my first job in tech, in development, data or UX/UI.",
  Correo: "Email",

  // Sobre mí
  "Qué me mueve, cómo llegué a sistemas y mi experiencia.":
    "What drives me, how I got into tech and my work experience.",
  "Me mueve ayudar.": "Helping people is what drives me.",
  "Elegí Bioingeniería al terminar el colegio por algo que no cambió: la necesidad de ayudar y aportar valor con lo que sé de ciencia y tecnología. En el camino me desenamoré de la biología y la medicina, y me enamoré de la programación. En Introducción a la Informática descubrí que con una idea y una computadora podía crear sistemas de la nada y construir cosas que nos facilitan la vida todos los días (sin química orgánica ni anatomía avanzada).":
    "I chose bioengineering right out of school for a reason that hasn’t changed: a need to help and add value using my skills in STEM. Along the way, I fell out of love with biology and medicine and IN love with programming. In an intro to programming class, I discovered that with an idea and a computer I could create systems out of nothing and build things that ease our daily lives (without the need for organic chemistry or advanced anatomy).",
  "Desde 2019 soy parte de la Fundación Red por la Infancia, una organización argentina que trabaja para prevenir la violencia contra niñas, niños y adolescentes. Entré como diseñadora gráfica y hoy coordino proyectos. En el medio también di clases de matemática y fisicoquímica.":
    "Since 2019 I’ve been part of Fundación Red por la Infancia, an Argentine nonprofit that works to prevent violence against children. I came in as a graphic designer and now I coordinate projects. Along the way, I also taught math, physics and chemistry.",
  "Lo que más disfruto es diseñar herramientas que se entienden sin explicación.":
    "What I enjoy most is designing tools that just make sense, no instructions needed.",
  Recorrido: "Experience",
  hoy: "present",
  "Coordinadora de proyectos": "Project Coordinator",
  "Soy el puente entre las áreas de la fundación y desarrollo. Lidero el rediseño del sitio: documenté 21 problemas, analicé 12 meses de datos de uso y escribí más de 30 historias de usuario.":
    "I’m the link between the foundation’s teams and development. I lead the website redesign: I documented 21 problems, analyzed 12 months of usage data and wrote more than 30 user stories.",
  "Profesora de matemática y fisicoquímica": "Math, Physics and Chemistry Teacher",
  "Dos colegios": "Two schools",
  "Armé un seguimiento en Excel y Power BI. Mostró que una parte del curso venía bajando en las materias STEM, y por eso reforzamos los repasos antes de cada unidad.":
    "I set up student tracking in Excel and Power BI. It showed that part of the class was slipping in STEM subjects, so we put more emphasis on review before each unit.",
  "Coordinadora de comunicación": "Communications Coordinator",
  "Coordiné la comunicación de la fundación.": "I coordinated the foundation’s communications.",
  "Diseñadora gráfica": "Graphic Designer",
  "Diseñé piezas gráficas y contenidos digitales.": "I designed graphics and digital content.",

  // Los estudios
  Formación: "Education",
  "Experiencia y formación": "Experience and education",
  "Ingeniería en Sistemas de Información": "Information Systems Engineering",
  "Desde 2023, cursando 4.º año": "Since 2023, currently in 4th year",
  Bioingeniería: "Bioengineering",
  "De 2019 a 2022, sin terminar": "2019 to 2022, not completed",
  "Inteligencia Artificial y Python": "Artificial Intelligence and Python",
  "IBM y Guayerd": "IBM and Guayerd",
  "En curso": "In progress",
  "Inglés C2": "English, C2 level",
  "Certificado por Cambridge": "Certified by Cambridge",

  // La página de proyectos
  "Qué problema resuelve cada proyecto y qué hice en cada uno.":
    "The problem each project solves and what I did in it.",
  "Ver proyectos": "See projects",
  "Ver qué hice en cada proyecto": "See what I did in each project",
  "Proyectos por área": "Projects by area",
  Todos: "All",
  "Qué hice": "What I did",
  "Algunas de mis contribuciones": "Some of my contributions",
  "Lo que hice en": "What I did in",
  Contexto: "Context",
  "En cuántos commits míos está cada una. Al tocarla se abren en el dashboard.":
    "How many of my commits use each one. Pick one to open them in the dashboard.",
  Tecnologías: "Technologies",
  Cambio: "Commit",
  Código: "Code",
  Probar: "Try it (in Spanish)",
  "Ver más": "See more",
  "Caso de estudio": "Case study (in Spanish)",
  Proceso: "Process (in Spanish)",

  // Las áreas
  Datos: "Data",
  "Mis proyectos, empezando por mi trabajo con datos.":
    "My projects, starting with my work in data.",
  "Cada decisión sale de una necesidad real. Para Red por la Infancia, con 12 meses de datos de uso y una entrevista, escribí más de 30 historias de sus distintos públicos. De ahí sale cada sección que creo o cambio de lugar.":
    "Every decision comes from a real need. For Red por la Infancia, I used 12 months of usage data and an interview to write more than 30 user stories for its different audiences. Every section I create or move comes from them.",
  "Mis proyectos, empezando por mi trabajo en front y backend.":
    "My projects, starting with my front-end and back-end work.",
  "Hago la pantalla y lo que pasa detrás. En Código a Voluntad armé casi todo el front, sumé endpoints y rehíce las pruebas del backend.":
    "I build the screen and what happens behind it. For Código a Voluntad I built almost all of the front end, added endpoints and rebuilt the back-end tests.",
  "Mis proyectos, empezando por mi trabajo de investigación y diseño.":
    "My projects, starting with my research and design work.",
  "Primero entiendo a quién le sirve. Para Red por la Infancia documenté 21 problemas, entrevisté a la directora ejecutiva y comparé otras 18 organizaciones.":
    "First I understand who it’s for. For Red por la Infancia I documented 21 problems, interviewed the executive director and compared 18 other organizations.",

  // Seguimiento de estudiantes
  "Seguimiento de estudiantes y tablero en Power BI": "Student tracking and Power BI dashboard",
  "En un aula es difícil ver a tiempo quién necesita ayuda. El seguimiento lo muestra con datos.":
    "In a classroom, it’s hard to see in time who needs help. Tracking shows it with data.",
  "Un seguimiento del rendimiento en Excel y Power BI, para detectar dificultades a tiempo.":
    "Performance tracking in Excel and Power BI, to spot difficulties early.",
  "Con esos datos vi que el rendimiento de una parte del curso venía bajando en las materias STEM. Por eso le dimos más lugar al repaso de temas anteriores antes de empezar cada unidad.":
    "With that data, I saw that part of the class was slipping in STEM subjects. So we put more emphasis on reviewing earlier topics before starting each unit.",
  "En curso: anonimizar los datos del tablero para poder publicarlo.":
    "In progress: anonymizing the dashboard’s data so I can publish it.",
  "Trabajo como profesora de matemática en un colegio, 2024.":
    "Work as a math teacher at a school, 2024.",

  // Los proyectos en la portada
  "Backend y diseño, en un equipo de nueve": "Back end and design, in a team of nine",
  "Cerré una falla que permitía leer cualquier archivo del servidor.":
    "I closed a flaw that allowed anyone to read any file on the server.",
  "Front y backend, en un equipo de cinco": "Front end and back end, in a team of five",
  "Conecté 26 pantallas con el backend.": "I connected 26 screens to the back end.",
  "Investigación y diseño, trabajo individual": "Research and design, individual work",
  "Documenté 21 problemas y analicé 12 meses de datos de uso.":
    "I documented 21 problems and analyzed 12 months of usage data.",
  "Contenido y desarrollo, trabajo individual": "Content and development, individual work",
  "Llegó a 43 usuarios en un cuatrimestre.": "It reached 43 users in one term.",
  "Aporte individual": "Individual contribution",
  "Propuse cuatro cambios a una extensión con 10.000 usuarios. Esperan revisión.":
    "I proposed four changes to an extension with 10K users. They’re awaiting review.",
  "Datos, diseño y desarrollo, trabajo individual": "Data, design and development, individual work",
  "Se actualiza solo, todos los días.": "It updates itself every day.",
  "Memoria y planificación, en equipo": "Memory and scheduling, in a team",
  "Seis programas que se coordinan por red como un sistema operativo.":
    "Six programs that work together over a network like an operating system.",

  // Dashboard, como proyecto
  "Dashboard de mi actividad en GitHub": "Dashboard of my GitHub activity",
  "Datos y full stack": "Data and full stack",
  "Mi trabajo está repartido en repositorios de distintos equipos, y mi perfil de GitHub muestra solo una parte. El tablero lo junta y deja comprobar cada dato.":
    "My work is spread across different teams’ repositories, and my GitHub profile only shows part of it. The dashboard brings it together and lets anyone check every number.",
  "Un proceso que todos los días trae los datos de GitHub, los prueba y publica el tablero. Si algo falla, queda en línea lo del día anterior.":
    "A process that pulls the data from GitHub every day, tests it and publishes the dashboard. If anything fails, the previous day’s version stays online.",
  "Las tecnologías de cada cambio, detectadas por lo que tiene cada archivo y no solo por su nombre.":
    "The technologies in each change, detected from what’s inside each file and not just its name.",
  "Cuatro filtros que se combinan. Cada gráfico también filtra, y el enlace guarda lo que se está mirando.":
    "Four filters that work together. Every chart is a filter too, and the link saves the current view.",
  "Cada cambio clasificado con ayuda de IA y enlazado a su código, para que cualquiera lo compruebe.":
    "Every change classified with the help of AI and linked to its code, so anyone can check it.",
  "Solo datos públicos: lo que hago en repositorios privados suma en el total, sin nombre ni detalle.":
    "Public data only: what I do in private repositories counts toward the total, with no names or details.",
  "Los gráficos, programados sin librerías. También se recorren con el teclado.":
    "The charts, coded without libraries. They also work with a keyboard.",
  "Tarea diaria": "Daily job",
  Reglas: "Rules",
  Filtros: "Filters",
  Gráficos: "Charts",
  "Trabajo individual para este portfolio, 2026. Terminado, con datos nuevos cada día.":
    "Individual work for this portfolio, 2026. Finished, with new data every day.",
  "Abrir el dashboard": "Open the dashboard",
  "Cintas que van de cada proyecto al tipo de cambio y a su estado. Al lado, las líneas de código por mes.":
    "Ribbons from each project to the type of change and its status. Beside them, the lines of code per month.",
  "Qué cambié en cada proyecto y cuántas líneas.":
    "What I changed in each project, and how many lines.",
  "Dos dibujos de la misma memoria. Arriba, tres procesos separados por huecos, y un cuarto que no entra en ninguno. Abajo, los tres juntos y el cuarto ya adentro.":
    "Two drawings of the same memory. Above, three processes separated by gaps, and a fourth that fits in none of them. Below, the three side by side and the fourth already in.",
  "La compactación: hay lugar para P4 cuando los huecos se juntan.":
    "Compaction: P4 fits once the gaps are joined.",
  "El dashboard: una frase con los filtros, la cantidad de commits en números grandes y una curva por mes.":
    "The dashboard: a sentence with the filters, the number of commits in large type and a curve by month.",
  "La primera pantalla, con los filtros y los commits de cada mes.":
    "The first screen, with the filters and the commits for each month.",

  // R2D2
  "Sistema operativo en C": "Operating system in C",
  "Un sistema operativo reparte el procesador y la memoria entre programas que compiten. Para entenderlo por dentro, construimos una simulación: seis programas en C que se comunican por red.":
    "An operating system shares the processor and memory among programs that compete for them. To understand it from the inside, we built a simulation: six C programs that talk over a network.",
  "La compactación de la memoria: cuando queda lugar pero en pedazos, el planificador frena los procesos, la memoria los junta y todo sigue.":
    "Memory compaction: when there’s enough free space but it’s in pieces, the scheduler pauses the processes, the memory module packs them together and everything resumes.",
  "Una memoria física repartida entre varios programas: una lectura puede empezar en uno y terminar en otro.":
    "A physical memory split across several programs: a single read can start in one and end in another.",
  "Correcciones de bloqueos entre hilos y de errores que dependían de cuál llegaba primero.":
    "Fixes for deadlocks and race conditions between threads.",
  "Los mutex del planificador y las colas de procesos que esperan un recurso o un dispositivo.":
    "The scheduler’s mutexes and the queues of processes waiting for a resource or a device.",
  "La entrada y la salida de texto de los procesos, conectadas con su memoria.":
    "Text input and output for processes, connected to their memory.",
  "Un script que compila los programas, los levanta y corre las pruebas de la cátedra.":
    "A script that compiles the programs, starts them and runs the course’s tests.",
  "Trabajo en equipo para Sistemas Operativos, UTN FRBA, 2026. Terminado.":
    "Team work for the Operating Systems course, UTN FRBA, 2026. Finished.",
  "Diagrama de los seis programas y sus conexiones: el planificador, la memoria del kernel, la CPU, los dispositivos, la memoria física y el disco.":
    "Diagram of the six programs and their connections: the scheduler, the kernel memory, the CPU, the devices, the physical memory and the disk.",
  "Los seis programas y quién habla con quién.": "The six programs and who talks to whom.",

  // UTN.BA Helper
  "Código abierto": "Open source",
  "Planificar la carrera en la UTN obliga a cruzar a mano el plan, las correlativas y lo aprobado.":
    "Planning a degree at UTN, a public university in Argentina, means cross-checking the curriculum, the prerequisites and the courses already passed by hand.",
  "Un planificador para elegir cuándo cursar cada materia y ver cómo queda la carrera.":
    "A planner to choose when to take each course and see how the whole degree looks.",
  "Avisos de lo que falta para cursar una materia y de cuáles atrasarían el título.":
    "Alerts for what’s missing to take a course and for which ones would delay graduation.",
  "Las correlativas a la vista en cada materia, en lugar de escondidas.":
    "Prerequisites visible on each course instead of hidden.",
  "Lo que falta para el título intermedio y las certificaciones.":
    "What’s left to earn the intermediate degree and the certifications.",
  "El plan para descargar en PDF, imagen o Excel, sin sumar dependencias.":
    "The plan as a PDF, image or Excel download, with no added dependencies.",
  "Privacidad: lo planificado queda en el navegador y los archivos no llevan nombre ni legajo.":
    "Privacy: plans stay in the browser, and files carry no name or student ID.",
  "Aporte individual a una extensión de Chrome de código abierto con 10.000 usuarios, hecha y mantenida por estudiantes que la usan. Mis cuatro cambios esperan revisión.":
    "Individual contribution to an open source Chrome extension with 10K users, built and maintained by the students who use it. My four changes are awaiting review.",
  "Extensiones de Chrome": "Chrome extensions",
  "Las materias en columnas por nivel, cada una con su código y su estado.":
    "Courses in columns by level, each with its code and status.",
  "Antes: las materias por nivel, solo para mirar.": "Before: courses by level, view only.",
  "Las materias en columnas por año. El puntero arrastra Legislación de 2027 al segundo cuatrimestre de 2028.":
    "Courses in columns by year. The pointer drags Legislación from 2027 to the second term of 2028.",
  "Después: cada materia se arrastra al año en que se va a cursar. Es el prototipo, con una carrera inventada.":
    "After: each course is dragged to the year it will be taken. This is the prototype, with a made-up student record.",

  // Rediseño Red por la Infancia
  "Rediseño Red por la Infancia": "Red por la Infancia redesign",
  "El sitio de la fundación no acompaña a quien llega desde el celular o necesita ayuda urgente. Solo el 4 % llega a la página “Necesito ayuda”.":
    "The foundation’s website fails people who arrive on a phone or need urgent help. Only 4% reach the “Necesito ayuda” (I need help) page.",
  "Una auditoría del sitio, con 21 problemas documentados.":
    "A website audit, with 21 documented problems.",
  "El análisis de 12 meses de Google Analytics.":
    "The analysis of 12 months of Google Analytics data.",
  "Una entrevista con la directora ejecutiva, que sumó dos públicos nuevos.":
    "An interview with the executive director, which added two new audiences.",
  "La comparación con otras 18 organizaciones.": "A comparison with 18 other organizations.",
  "Más de 30 historias de usuario. De ahí salen las secciones nuevas y las que cambian de lugar: ayuda fija en todas las pantallas, primero el celular y una entrada para cada público.":
    "More than 30 user stories. New and relocated sections come from them: help pinned on every screen, mobile first and an entry point for each audience.",
  "El sitio que cuenta el proceso, programado sin frameworks.":
    "The website that tells the process, coded without frameworks.",
  "Trabajo individual para la fundación. Prototipo en curso, etapa 4 de 5.":
    "Individual work for the foundation. Prototype in progress, stage 4 of 5.",
  "Portada con un título, dos párrafos largos y una foto. El botón Quiero Colaborar queda cortado.":
    "Home page with a heading, two long paragraphs and a photo. The Quiero Colaborar (I want to help) button is cut off.",
  "Antes: la portada actual.": "Before: the current home page.",
  "Portada con una foto a todo el ancho, un título, un párrafo corto y el menú “Yo soy…”.":
    "Home page with a full-width photo, a heading, a short paragraph and the “Yo soy…” (I am…) menu.",
  "Después: el concepto de la portada nueva.": "After: the concept for the new home page.",

  // DonaTrack
  "Backend, datos y diseño": "Back end, data and design",
  "Quien dona no sabe si su donación llegó, y a las organizaciones les cuesta seguirla. DonaTrack registra el recorrido completo.":
    "Donors don’t know whether their donation arrived, and organizations struggle to track it. DonaTrack records the whole journey.",
  "El prototipo navegable del sitio, con datos de ejemplo.":
    "The clickable prototype of the site, with sample data.",
  "La estética final de las pantallas, con guías para quien entra por primera vez.":
    "The final look of the screens, with guides for first-time visitors.",
  "Un almacenamiento privado para planillas y fotos. De paso, cerré una falla que permitía leer cualquier archivo del servidor.":
    "Private storage for spreadsheets and photos. Along the way, I closed a flaw that allowed anyone to read any file on the server.",
  "El pedido de entregas: si un transporte lo rechaza, pasa al siguiente; si no responde, reintenta.":
    "Delivery requests: if a carrier rejects one, it goes to the next; if it doesn’t answer, it retries.",
  "Una importación que ya no carga a todas las personas por cada fila para encontrar duplicados.":
    "An import that no longer loads every person for each row to find duplicates.",
  "Una sola consulta con GraphQL en lugar de dos, que pide solo lo que la pantalla muestra.":
    "A single GraphQL query instead of two, asking only for what the screen shows.",
  "Equipo de nueve personas para Diseño de Sistemas, UTN FRBA, 2026. Terminado, con ajustes en revisión.":
    "Team of nine for the Systems Design course, UTN FRBA, 2026. Finished, with adjustments under review.",
  "Página “Cómo funciona”, con los cinco pasos de una donación: llevás, se asigna, se prepara, viaja y la confirman.":
    "“How it works” page, with the five steps of a donation: you drop it off, it’s assigned, prepared, shipped and confirmed.",
  "El recorrido de una donación, paso a paso.": "The journey of a donation, step by step.",
  "Panel de camiones: la capacidad de la flota, un buscador, una tarjeta por camión y, al lado, la ficha del que está en ruta con su carga y sus paradas.":
    "Truck dashboard: fleet capacity, a search box, one card per truck and, beside them, the details of the one on the road with its load and its stops.",
  "El panel de camiones, con datos inventados.": "The truck dashboard, with made-up data.",

  // Guía de estudio de AM2
  "Guía de estudio de AM2": "Calculus II study guide",
  "Apuntes interactivos": "Interactive notes",
  "En la facultad nos compartimos los apuntes, pero cuesta estudiar de un PDF eterno. Y en Análisis Matemático 2 hay temas que un gráfico fijo no alcanza a explicar.":
    "At university we share our notes, but it’s hard to study from an endless PDF. And in Calculus II, some topics need more than a static graph.",
  "Los apuntes, escritos como si se los explicara a otra persona: así aprendo mejor yo y se entiende qué hay que saber en cada paso.":
    "The notes, written as if I were explaining them to someone: I learn best that way, and each step says what you need to know.",
  "Gráficos en 3D para girar y explorar, dentro de los ejercicios resueltos.":
    "3D graphs to rotate and explore, inside the worked examples.",
  "Exploradores de los teoremas de Green, Stokes y Gauss, que muestran el cálculo mientras se mueve la figura.":
    "Explorers for Green’s, Stokes’ and Gauss’s theorems that show the calculation as you move the figure.",
  "Cuestionarios que corrigen al instante y un cronómetro de examen. El avance queda guardado en el navegador.":
    "Quizzes with instant feedback and an exam timer. Progress is saved in the browser.",
  "Todo en un solo lugar: las doce unidades, los apuntes para descargar y parciales de otros años.":
    "Everything in one place: the twelve units, downloadable notes and past midterms.",
  "Trabajo individual para Análisis Matemático 2, UTN FRBA, 2026. Terminado. En un cuatrimestre llegó a 43 usuarios de forma orgánica, con solo compartirlo en dos grupos.":
    "Individual work for Calculus II, UTN FRBA, 2026. Finished. In one term it reached 43 users organically, after sharing it in just two groups.",
  "Portada con el título “Resolvé cualquier ejercicio” y, abajo, una tarjeta de color por unidad.":
    "Home page with the heading “Resolvé cualquier ejercicio” (Solve any exercise) and, below, a colored card for each unit.",
  "La portada, con una tarjeta por unidad.": "The home page, with a card for each unit.",
  "Un ejercicio resuelto: el enunciado, un cuerpo dibujado en tres dimensiones sobre los ejes y los primeros pasos.":
    "A worked example: the problem, a solid drawn in three dimensions on its axes and the first steps.",
  "Un ejercicio con su gráfico en 3D, que se puede girar.":
    "A worked example with its 3D graph, which you can rotate.",

  // Código a Voluntad
  "Hay organizaciones sociales que necesitan software y no pueden pagarlo, y personas de sistemas que quieren ayudar. La plataforma las conecta.":
    "Some nonprofits need software and can’t afford it, and some people in tech want to help. The platform connects them.",
  "Casi todo el front: las 26 pantallas de la maqueta y su conexión con el backend.":
    "Almost all of the front end: the 26 screens of the mockup and their connection to the back end.",
  "La suite de pruebas del backend, rehecha para correr contra una base de datos real en memoria.":
    "The back-end test suite, rebuilt to run against a real in-memory database.",
  "Endpoints nuevos: los proyectos de cada organización, el equipo de cada proyecto y el historial de cada persona que colabora.":
    "New endpoints: each organization’s projects, each project’s team and each volunteer’s history.",
  "Opciones de accesibilidad que cada persona activa y guarda: texturas en los gráficos, íconos en los estados, texto más grande y menos animaciones.":
    "Accessibility options each person can turn on and save: textures in charts, icons for statuses, larger text and fewer animations.",
  "Menos consultas a la base: de una por cada habilidad a una sola para todas.":
    "Fewer database queries: from one per skill to a single one for all.",
  "Dependencias armadas en un solo lugar y validación de datos con zod.":
    "Dependencies wired in one place and data validation with zod.",
  "Equipo de cinco personas para Desarrollo de Software, UTN FRBA, 2026. Terminado.":
    "Team of five for the Software Development course, UTN FRBA, 2026. Finished.",
  "Portada con el título “Tu código puede cambiar algo” y los botones para colaborar o sumar una organización.":
    "Home page with the heading “Tu código puede cambiar algo” (Your code can change something) and buttons to volunteer or add an organization.",
  "La portada.": "The home page.",
  "Mensajería: a la izquierda, la lista de conversaciones; a la derecha, el chat con una persona que se postuló a un proyecto.":
    "Messaging: on the left, the list of conversations; on the right, the chat with someone who applied to a project.",
  "La mensajería entre organizaciones y colaboradores, con datos inventados.":
    "Messaging between organizations and volunteers, with made-up data.",

  // El dashboard: los filtros
  "Qué hice en cada proyecto, con qué tecnologías y cuándo, con datos de GitHub.":
    "What I did on each project, with which technologies and when, using data from GitHub.",
  "Esto hice en": "This is what I did on",
  con: "with",
  durante: "during",
  mirando: "looking at",
  "todos mis proyectos": "all my projects",
  "todo mi stack": "my whole stack",
  "todo el período": "the whole period",
  "todos los cambios": "all changes",
  "los últimos 3 meses": "the last 3 months",
  "los últimos 12 meses": "the last 12 months",
  Proyecto: "Project",
  Tecnología: "Technology",
  Período: "Period",
  "Tipo de cambio": "Type of change",
  "Ver todo": "Show everything",
  "Otros públicos": "Other public work",

  // El dashboard: los tipos de cambio y cómo terminaron
  "Funciones creadas": "New features",
  "las funciones creadas": "new features",
  "Funciones modificadas": "Changed features",
  "las funciones modificadas": "changed features",
  Correcciones: "Fixes",
  "las correcciones": "fixes",
  Visuales: "Visual",
  "los cambios visuales": "visual changes",
  Pruebas: "Tests",
  "las pruebas": "tests",
  Internos: "Internal",
  "los cambios internos": "internal changes",
  "Sin clasificar": "Not classified",
  "lo que falta clasificar": "what’s not classified yet",
  Integrados: "Merged",
  "En revisión": "In review",
  "Sin integrar": "Not merged",
  "Cómo terminó": "Outcome",

  // El dashboard: las tarjetas
  en: "in",
  y: "and",
  Desde: "From",
  Hasta: "To",
  Mes: "Month",
  "Líneas nuevas": "Lines added",
  "Líneas borradas": "Lines deleted",
  "Ver los meses en una tabla": "See the months in a table",
  "PRs integrados": "merged PRs",
  "en revisión. Tocá cualquiera para verlo.": "in review. Pick any of them to see it.",
  "en revisión": "in review",
  integrado: "merged",
  Revisiones: "Reviews",
  revisiones: "reviews",
  "a código de otras personas.": "of other people’s code.",
  "Revisión del PR": "Review of PR",
  "No se separan por tecnología ni por tipo.": "They can’t be split by technology or type.",
  Contribuciones: "Contributions",
  contribuciones: "contributions",
  "en todo GitHub,": "across GitHub,",
  "en repos públicos.": "in public repos.",
  "No se separan por proyecto, tecnología ni tipo.":
    "They can’t be split by project, technology or type.",
  "En qué proyectos": "Which projects",
  "Tocá uno y todo el tablero pasa a hablar de ese proyecto.":
    "Pick one and the whole dashboard switches to that project.",
  "Últimos 12 meses": "Last 12 months",
  Estándares: "Standards",
  "de 4 estándares": "of 4 standards",
  "de 4": "of 4",
  "No se miran": "Not checked",
  "Verificación automática": "Automated checks",
  "Revisión de otra persona": "Review by someone else",
  Documentación: "Documentation",
  "No tiene:": "Missing:",
  "Prototipos y trabajos de la facultad. Suman commits, no líneas ni estándares.":
    "Prototypes and university work. They count towards commits, not lines or standards.",
  "Con qué tecnologías": "Which technologies",
  "Cuanto más grande el círculo, en más commits aparece. Tocá uno para ver dónde la usé.":
    "The bigger the circle, the more commits it appears in. Pick one to see where I used it.",
  "Estos cambios no tocaron código.": "These changes didn’t touch any code.",
  Lenguajes: "Languages",
  "Frameworks y servicios": "Frameworks and services",
  "Pruebas y entrega": "Testing and delivery",
  "Figma y Google Analytics no dejan commits: por eso no están.":
    "Figma and Google Analytics leave no commits, so they aren’t here.",
  "Qué tipo de cambios": "What kind of changes",
  "Claude leyó el código de cada uno y lo clasificó. El ancho de la cinta es la cantidad.":
    "Claude read the code of each one and classified it. The wider the ribbon, the more changes.",
  "No hay cambios clasificados con estos filtros.": "No classified changes match these filters.",
  "Cuántas líneas": "How many lines",
  "en archivos nuevos": "in new files",
  "en archivos que ya existían": "in existing files",
  borradas: "deleted",
  'Acá no hay líneas para mostrar. "Otros públicos" suma commits, pero no líneas.':
    "No lines to show here. “Other public work” counts commits, but not lines.",
  "Sin dependencias, archivos generados, datos ni documentación.":
    "Excludes dependencies, generated files, data and documentation.",
  "Qué días": "Which days",
  "días con commits": "days with commits",
  "Cómo uso la IA": "How I use AI",
  "Este proyecto todavía no tiene un caso contado.":
    "I haven’t written up a case for this project yet.",
  Cambios: "Changes",
  "cambios, con su código": "changes, with their code",

  // El dashboard: de dónde sale cada dato
  "De dónde sale": "Where the data comes from",
  "Automático, a menos que se exprese lo contrario": "Automatic, unless stated otherwise",
  "Un programa lee mis repositorios de GitHub y cuenta. La tecnología sale de los archivos que tocó cada commit.":
    "A program reads my GitHub repositories and counts. The technology comes from the files each commit touched.",
  "Analizado por IA": "Analyzed by AI",
  "Claude leyó el código de cada cambio y dijo de qué tipo es. Cada uno tiene su enlace para comprobarlo.":
    "Claude read the code of each change and said what type it is. Each one has a link so you can check it.",
  Declarado: "Self-reported",
  "Lo escribo yo, con enlaces a la evidencia.": "I write it myself, with links to the evidence.",
  "Se actualiza solo todos los días. Últimos datos:": "It updates itself every day. Latest data:",
  "En los trabajos de equipo cuenta solo lo mío.": "For team projects, it only counts my work.",

  // El dashboard: los dos casos de IA
  "Las pruebas que nunca fallaban": "The tests that never failed",
  "Qué pasó": "What happened",
  "Con una entrega encima, la primera suite de pruebas se hizo con IA. En lugar de la base de datos, usaba reemplazos.":
    "With a deadline looming, the first test suite was made with AI. Instead of the database, it used stand-ins.",
  "Qué noté": "What I noticed",
  "Yo cambiaba bastante código y ninguna prueba se rompía. Me pareció sospechoso, las abrí y vi que probaban los reemplazos, no el sistema.":
    "I was changing a lot of code and no test ever broke. That seemed suspicious, so I opened them and saw they were testing the stand-ins, not the system.",
  "Qué decidí": "What I decided",
  "Rehacer la suite, también con IA, contra una base de datos real en memoria. Cuando llegó la autenticación la rehíce de nuevo: un servidor de prueba firma credenciales reales y el control de acceso no se simula.":
    "To rebuild the suite, also with AI, against a real in-memory database. When authentication arrived I rebuilt it again: a test server signs real credentials and access control isn’t simulated.",
  "Cómo lo verifiqué": "How I checked it",
  "Hoy pasan más de 790 pruebas del backend. Antes de rehacerla fallaban 417. Solo se simulan dos servicios externos: el captcha y el envío de mails.":
    "Today more than 790 backend tests pass. Before the rebuild, 417 were failing. Only two external services are simulated: the captcha and sending emails.",
  "Primera suite": "First suite",
  "Las pruebas, corridas en GitHub": "The tests, run on GitHub",
  "Reglas antes que velocidad": "Rules before speed",
  "El proyecto era muy grande y en el equipo sabíamos que íbamos a necesitar IA para llegar.":
    "The project was very big, and as a team we knew we’d need AI to make it in time.",
  "Qué decidimos en equipo": "What we decided as a team",
  "Nos reunimos a acordar reglas para los agentes y un protocolo para las personas: primero se piensa el diseño, después se desarrolla con IA comparando alternativas, queda una bitácora que se puede auditar y alguien revisa el código a mano.":
    "We met to agree on rules for the agents and a protocol for people: think through the design first, then develop with AI comparing alternatives, keep a log that can be audited, and have someone review the code by hand.",
  "Trabajé con ese protocolo: dejé registradas mis decisiones y las alternativas que descarté, y en varias pantallas comparé tres versiones antes de elegir.":
    "I worked with that protocol: I recorded my decisions and the alternatives I ruled out, and on several screens I compared three versions before choosing.",
  "Cómo se verifica": "How it’s checked",
  "Las reglas están en el repositorio y, en cada cambio, una verificación automática revisa que no queden desactualizadas.":
    "The rules are in the repository and, on every change, an automated check makes sure they don’t go out of date.",
  "Reglas del equipo": "Team rules",
  Verificación: "Check",
  "Bitácora del almacenamiento": "Storage log",
  "Comparaciones de pantallas": "Screen comparisons",

  ...detailsEnglish,
  ...changesEnglish,

  // Gestión de bicicletería
  "Gestión de bicicletería": "Bike shop management",
  "SQL y datos": "SQL and data",
  "Migración y modelo de BI, en un equipo de cuatro": "Migration and BI model, in a team of four",
  "Una tabla de 89 columnas, convertida en un modelo que responde once preguntas.":
    "An 89-column table, turned into a model that answers eleven questions.",
  "Una cadena de bicicleterías guarda todo en una sola tabla de 291.899 filas. Así cuesta saber cuánto vende cada local o qué bicicletas se alquilan más.":
    "A bike shop chain keeps everything in a single table of 291,899 rows. That makes it hard to know how much each store sells or which bikes are rented the most.",
  "Once vistas que responden preguntas del negocio, como cuánto factura cada local por mes o cuánto se atrasan las reparaciones.":
    "Eleven views that answer business questions, such as each store’s monthly revenue or how late repairs run.",
  "La migración de la tabla original a 28 tablas, en 14 segundos y sin perder datos.":
    "The migration from the original table to 28 tables, in 14 seconds and with no data lost.",
  "El modelo de BI: siete dimensiones y ocho tablas de hechos que guardan sumas y cantidades, para que los promedios den bien.":
    "The BI model: seven dimensions and eight fact tables that store sums and counts, so averages come out right.",
  "El análisis de los datos, con nueve tipos de inconsistencias. Por ejemplo, 126 DNI que son de dos personas distintas.":
    "The data analysis, which found nine kinds of inconsistencies. For example, 126 national ID numbers shared by two different people.",
  "Un trigger que impide alquilar la misma bicicleta dos veces en las mismas fechas.":
    "A trigger that stops the same bike from being rented twice on the same dates.",
  "Una base de ejemplo y 33 controles que se corren con un solo comando. Los sumé después de la entrega.":
    "A sample database and 33 checks that run with a single command. I added them after turning the project in.",
  "Equipo de cuatro personas para Base de Datos, UTN FRBA, 2026. Terminado.":
    "Team of four for the Databases course, UTN FRBA, 2026. Finished.",
  "Arriba, la tabla original: 89 columnas y, para cada tipo de operación, cuáles usa y cuáles quedan vacías. Abajo, las 28 tablas en las que se reparte.":
    "Above, the original table: 89 columns and, for each type of operation, which ones it uses and which stay empty. Below, the 28 tables it’s split into.",
  "De una tabla con huecos a 28 tablas. En verde, las columnas que usa cada operación.":
    "From one table full of gaps to 28 tables. In green, the columns each operation uses.",
  "Una consulta en SQL que numera las categorías de cada año según sus alquileres. Debajo, el resultado de 2025: Gravel 6654, Electrica 6266, Urbana/Paseo 5248, Infantil 2315 y MTB 2031.":
    "A SQL query that ranks each year’s categories by number of rentals. Below, the 2025 result: Gravel 6654, Electric 6266, Urban 5248, Kids 2315 and MTB 2031.",
  "Una de las once vistas: las categorías más alquiladas de cada año.":
    "One of the eleven views: the most rented categories of each year.",
  Vistas: "Views",
  Migración: "Migration",
  "Modelo de BI": "BI model",
  Consultas: "Queries",
  Inconsistencias: "Inconsistencies",
  "Base de ejemplo": "Sample database",
  Controles: "Checks",
};
