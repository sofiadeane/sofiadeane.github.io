// La versión en inglés del detalle de los proyectos (src/data/details/). La suma english.ts.
// Los nombres que salen del código (clases, atributos, funciones) quedan como están ahí.

export const detailsEnglish: Record<string, string> = {
  // Lo que se repite en todas las páginas
  "Todo lo demás": "Everything else",
  "Cómo está hecho por dentro": "How it’s built inside",
  Diagramas: "Diagrams",
  Diagrama: "Diagram",
  Servicios: "Services",
  "En lugar de:": "Instead of:",
  "Por qué:": "Why:",
  "Verlo en el diagrama": "See it in the diagram",
  Sigue: "Next",
  Pantallas: "Screens",
  "Pantallas de": "Screens of",
  "Ver el video": "Watch the video",
  "Pantalla anterior": "Previous screen",
  "Pantalla siguiente": "Next screen",
  "Abrir a pantalla completa": "Open full screen",
  "El diagrama en palabras": "The diagram in words",
  "El mapa en palabras": "The map in words",
  "Volver al paquete anterior": "Back to the previous package",
  Cerrar: "Close",
  Alejar: "Zoom out",
  Acercar: "Zoom in",
  "Tocá una clase para ver con quién se conecta. Las etiquetas del borde llevan a otros paquetes.":
    "Select a class to see what it connects to. The tags on the edge lead to other packages.",
  "Arrastrá para recorrerlo y acercate con los botones.":
    "Drag to move around and use the buttons to zoom in.",
  "se conecta con": "connects to",
  "no tiene conexiones en este diagrama": "has no connections in this diagram",
  "Parte de": "Part of",
  Usa: "Uses",
  clase: "class",
  clases: "classes",
  "Clases:": "Classes:",
  uno: "one",
  muchos: "many",
  "uno o ninguno": "one or none",
  "uno o más": "one or more",
  " a ": " to ",
  "Mis cambios, con su código": "My changes, with their code",
  "Los clasificó una IA leyendo el código. Cada uno lleva al cambio original en GitHub.":
    "An AI classified them by reading the code. Each one links to the original change on GitHub.",
  "Diagrama de clases": "Class diagram",
  "Diagrama de módulos": "Module diagram",
  "Diagrama de estructuras": "Struct diagram",
  "Diagrama de despliegue": "Deployment diagram",
  "Diagrama de componentes": "Component diagram",
  "Registro de la decisión": "Decision record",
  "En el código": "In the code",
  "Otra decisión que tomé": "Another decision I made",
  "Otras decisiones que tomé": "Other decisions I made",
  "Otra decisión que propuse": "Another decision I proposed",
  "Otras decisiones que tomamos en equipo": "Other decisions we made as a team",
  "Lo que hice en cada momento, y las decisiones que tomé.":
    "What I did at each point, and the decisions I made.",

  // Qué hace cada proyecto y qué hice yo
  "Qué hace": "What it does",
  "Qué hice yo": "What I did",
  "Decisiones y evidencia": "Decisions and evidence",
  "Acompaña cada donación desde que se carga hasta que llega: propone a qué organización le sirve, organiza el viaje y le muestra a quien donó en qué anda.":
    "It follows every donation from the moment it’s registered until it arrives: it suggests which organization needs it, arranges the trip and shows donors how it’s going.",
  "Trabajé en el backend y el diseño, en un equipo de nueve. Programé el cálculo que propone a quién asignar cada donación y el pedido de entregas a los transportes. También hice la estética final de las pantallas.":
    "I worked on the backend and the design, in a team of nine. I coded the matching that suggests who should get each donation, and the delivery requests to the carriers. I also did the final look of the screens.",
  "Cada organización publica sus proyectos y las personas de sistemas se postulan para colaborar. Se escriben y arman el equipo en el mismo lugar.":
    "Each organization posts its projects, and people who work in tech apply to help. They message each other and build the team in the same place.",
  "Trabajé en el front y el backend, en un equipo de cinco. Hice casi todo el front, con sus 26 pantallas conectadas al backend, y rehíce las pruebas para que corran contra una base de datos real.":
    "I worked on the frontend and the backend, in a team of five. I built almost all of the frontend, with its 26 screens connected to the backend, and rebuilt the tests to run against a real database.",
  "Junta en un solo tablero mis commits, pull requests y revisiones de distintos repositorios. Se filtra por proyecto, tecnología, período o tipo de cambio.":
    "It brings my commits, pull requests and reviews from different repositories into a single dashboard. You can filter by project, technology, period or type of change.",
  "Es un trabajo individual. Hice el proceso que trae los datos todos los días, el modelo que los ordena y los gráficos, programados sin librerías.":
    "It’s an individual project. I built the process that brings in the data every day, the model that organizes it and the charts, coded without libraries.",
  "Es una propuesta para que cada persona encuentre rápido lo que vino a buscar: la ayuda siempre a la vista, primero el celular y una entrada para cada público.":
    "It’s a proposal to help each person quickly find what they came for: help always in sight, mobile first and an entry point for each audience.",
  "Es un trabajo individual de investigación y diseño. Audité el sitio, analicé 12 meses de datos de uso y entrevisté a la directora ejecutiva. Con eso diseñé el concepto de la portada nueva.":
    "It’s an individual research and design project. I audited the site, analyzed 12 months of usage data and interviewed the executive director. With that, I designed the concept for the new home page.",
  "Decide qué proceso usa el procesador, le da un lugar en la memoria y lo hace esperar cuando lo que necesita está ocupado.":
    "It decides which process uses the processor, gives it a place in memory and makes it wait when what it needs is taken.",
  "Trabajé en la memoria y la planificación, en equipo. Hice la memoria repartida entre varios programas, la compactación que junta los huecos libres y las colas de los procesos que esperan.":
    "I worked on memory and scheduling, as part of a team. I built the memory shared out across several programs, the compaction that joins the free gaps and the queues of waiting processes.",
  "Reúne las doce unidades de la materia en una página web, con ejercicios resueltos, gráficos en 3D para girar y cuestionarios que corrigen al instante.":
    "It brings the course’s twelve units together on one web page, with solved exercises, 3D graphs you can rotate and quizzes that grade themselves instantly.",
  "Es un trabajo individual. Escribí los apuntes como si se los explicara a otra persona y programé la guía. En un cuatrimestre llegó a 43 usuarios, con solo compartirla en dos grupos.":
    "It’s an individual project. I wrote the notes as if I were explaining them to someone else, and coded the guide. In one term it reached 43 users, just from sharing it in two groups.",
  "Es una extensión de Chrome que suma herramientas al sitio de la facultad y tiene 10.000 usuarios. Lo que propongo agrega un planificador: cada estudiante elige cuándo cursar cada materia y ve cómo queda su carrera.":
    "It’s a Chrome extension that adds tools to the university’s site and has 10,000 users. What I’m proposing adds a planner: students choose when to take each course and see how their degree plays out.",
  "Es un aporte individual. Propuse cuatro cambios, que esperan revisión: el planificador, las correlativas a la vista, lo que falta para cada título y el plan para descargar.":
    "It’s an individual contribution. I proposed four changes, which are awaiting review: the planner, prerequisites in plain sight, what’s left for each degree and a downloadable plan.",

  // Palabras de los diagramas
  crea: "creates",
  guarda: "saves",
  consulta: "queries",
  "ordena por año": "sorts by year",
  escucha: "listens to",
  proyecta: "projects",
  demoras: "delays",
  avisos: "notices",
  lee: "reads",
  pregunta: "asks",
  instala: "installs",
  "le pide": "asks",
  carga: "loads",
  usa: "uses",
  enciende: "turns on",
  prueba: "tests",
  publica: "publishes",
  recibe: "receives",
  suma: "adds up",
  busca: "looks for",
  pide: "asks for",
  "se anota": "signs up",
  "la envía": "sends",
  cubre: "fills",
  "la hace": "does it",
  tiene: "has",
  puntúa: "rates",
  señala: "points to",
  "valida el token": "checks the token",
  certificado: "certificate",
  descarga: "downloads",
  "dibuja con": "draws with",
  anota: "records",
  baja: "fetches",
  envía: "sends",
  avisa: "notifies",
  escribe: "writes",
  "suma con": "adds up with",
  muestra: "shows",
  "pasa la página": "hands over the page",
  sigue: "then",
  encola: "queues",
  atiende: "serves",
  "es de": "belongs to",
  "hace esperar": "makes wait",
  "mismo pid": "same pid",
  ocupa: "takes up",
  "en disco": "on disk",
  "se crea en": "is created in",
  "está en": "is in",
  "espera pedidos": "awaits requests",
  "pide procesos": "asks for processes",
  "lee y escribe": "reads and writes",
  "pide instrucciones": "asks for instructions",
  "crea y suspende": "creates and suspends",
  "se suma": "joins",
  "base de datos": "database",
  configuración: "configuration",
  contenedor: "container",
  datos: "data",
  dispositivo: "device",
  "en el navegador": "in the browser",
  extensión: "extension",
  librería: "library",
  librerías: "libraries",
  módulo: "module",
  navegador: "browser",
  programa: "program",
  página: "page",
  "servicio externo": "external service",
  "servicios externos": "external services",
  "sitio de la UTN": "UTN’s site",
  tarea: "job",
  "un archivo cada una": "one file each",
  "ya existía": "already existed",
  Navegador: "Browser",
  Repositorio: "Repository",
  "Mi computadora": "My computer",
  "Rama principal": "Main branch",

  // UTN.BA Helper
  "Planificar una carrera": "Planning a degree",
  "Lo que sumé en cada momento, y las decisiones que tomé. Son cuatro cambios que esperan revisión.":
    "What I added at each point, and the decisions I made. They are four changes awaiting review.",
  "Ver qué falta": "See what’s left",
  "Puse a la vista las correlativas de cada materia, y lo que falta para el título intermedio y las certificaciones.":
    "I made each course’s prerequisites visible, along with what’s left for the intermediate degree and the certifications.",
  "Las correlativas a la vista, con siglas": "Prerequisites in plain sight, as abbreviations",
  "Mostrarlas solo al pasar el mouse.": "Showing them only on hover.",
  "En el celular no hay mouse. Con siglas como AM1 entran en la tarjeta, y al señalar una se resalta la materia.":
    "Phones have no mouse. As abbreviations like AM1 they fit on the card, and pointing at one highlights the course.",
  "Las materias por nivel. Las correlativas no se ven.":
    "The courses by year. The prerequisites aren’t visible.",
  "Antes: las correlativas estaban escondidas.": "Before: the prerequisites were hidden.",
  "Elegir cuándo": "Choose when",
  "Hice un planificador para elegir cuándo cursar cada materia. Avisa qué falta para cursarla y cuáles atrasarían el título.":
    "I built a planner to choose when to take each course. It says what’s missing before you can take it and which ones would delay the degree.",
  "Se puede planificar sin las correlativas, pero queda en rojo":
    "You can plan without the prerequisites, but it shows in red",
  "No dejar hacerlo.": "Not allowing it.",
  "Un plan se arma probando. El aviso dice qué falta, y quien planifica decide.":
    "A plan takes trial and error. The notice says what’s missing, and the person planning decides.",
  "Una materia se arrastra de 2027 a 2028. Las que tienen problemas están en rojo.":
    "A course is dragged from 2027 to 2028. The ones with problems are in red.",
  "El planificador, con una carrera inventada.": "The planner, with a made-up degree.",
  "Cambiar de idea": "Change your mind",
  "Lo planificado queda en el navegador y cada paso se puede deshacer.":
    "The plan stays in the browser and every step can be undone.",
  "Actualizar el historial nunca mueve ni borra lo planificado":
    "Updating the transcript never moves or deletes the plan",
  "Reacomodar el plan solo.": "Rearranging the plan automatically.",
  "Lo que alguien planificó es suyo. La extensión cuenta qué cambió, y cada paso se puede deshacer.":
    "A plan belongs to whoever made it. The extension says what changed, and every step can be undone.",
  "Lo planificado se guarda en el navegador": "The plan is saved in the browser",
  "Mandarlo al servidor de la extensión.": "Sending it to the extension’s server.",
  "Son datos personales y nadie más los necesita. Tampoco hizo falta pedir permisos nuevos.":
    "It’s personal data and no one else needs it. It didn’t require any new permissions either.",
  Llevárselo: "Take it with you",
  "El plan se descarga en PDF, imagen o Excel, sin nombre ni legajo.":
    "The plan downloads as a PDF, an image or an Excel file, with no name or student ID.",
  "Los archivos PDF y Excel se arman sin librerías":
    "The PDF and Excel files are built without libraries",
  "Sumar una que los genere.": "Adding one to generate them.",
  "Solo la del PDF pesaba 344 KB, contra los 577 KB de todo el código que corre en el sitio. Para una tabla no hacía falta.":
    "The PDF one alone weighed 344 KB, against 577 KB for all the code that runs on the site. A table didn’t need it.",
  "Código en la página": "Code on the page",
  "Cuatro cambios independientes": "Four independent changes",
  "Uno solo con todo junto.": "A single one with everything.",
  "Quien mantiene la extensión puede revisar de a uno, y aceptar unos sin los otros, en cualquier orden.":
    "Whoever maintains the extension can review them one at a time, and accept some without the others, in any order.",
  "La propuesta": "The proposal",
  "Las piezas del planificador. Las punteadas ya eran parte de la extensión. CoursePlan sabe las reglas de la carrera y no dibuja nada; CoursePlanner dibuja y no sabe las reglas. Así, las reglas se prueban solas.":
    "The planner’s pieces. The dashed ones were already part of the extension. CoursePlan knows the degree’s rules and draws nothing; CoursePlanner draws and doesn’t know the rules. That way, the rules can be tested on their own.",
  "La página del plan": "The plan’s page",
  "Guarda en el navegador": "Saves in the browser",
  "Cuándo se dicta cada una": "When each one is taught",
  "Arma la pantalla": "Builds the screen",
  "Recibe cada cambio": "Receives each change",
  "Guarda y deshace": "Saves and undoes",
  "Las reglas de la carrera": "The degree’s rules",
  "Una extensión se instala desde la tienda y corre en el navegador de cada estudiante, sobre el sitio de la facultad. Mis cambios viven ahí: no agregan pedidos a ningún servidor.":
    "An extension is installed from the store and runs in each student’s browser, on top of the university’s site. My changes live there: they add no requests to any server.",
  "Publica la extensión": "Publishes the extension",
  "Notas y materias": "Grades and courses",
  "Lee el historial de la página": "Reads the transcript page",
  "Dibuja el plan de estudios": "Draws the curriculum",
  "Planificador y descargas": "Planner and downloads",
  "Código de fondo": "Background code",
  "Hace los pedidos": "Makes the requests",
  "El plan guardado": "The saved plan",
  "Servidor de la extensión": "The extension’s server",
  "Planes y correlativas": "Curricula, prerequisites",
  "Navegador Chrome": "Chrome browser",

  // Fundación Red por la Infancia
  "El caso de estudio: un título grande y la portada actual comparada con el concepto.":
    "The case study: a large title and the current home page compared with the concept.",
  "El sitio que cuenta el caso.": "The site that tells the story.",
  "La auditoría: cuatro carpetas con capturas de celular, tablet, computadora y navegación.":
    "The audit: four folders with screenshots from phone, tablet, computer and navigation.",
  "La auditoría, con 21 problemas documentados.": "The audit, with 21 documented problems.",
  "Gráficos de visitas por dispositivo, por página y por país.":
    "Charts of visits by device, by page and by country.",
  "Doce meses de Google Analytics.": "Twelve months of Google Analytics.",
  "Fichas de las personas a las que les habla el sitio, con lo que busca cada una.":
    "Cards for the people the site speaks to, with what each one is looking for.",
  "Las personas que llegan al sitio.": "The people who reach the site.",
  "De los datos al concepto": "From the data to the concept",
  "Lo que hice en cada etapa, y las decisiones que propuse.":
    "What I did at each stage, and the decisions I proposed.",
  Escuchar: "Listen",
  "Audité el sitio, analicé 12 meses de Google Analytics, entrevisté a la directora ejecutiva y comparé el sitio con otras 18 organizaciones.":
    "I audited the site, analyzed 12 months of Google Analytics, interviewed the executive director and compared the site with 18 other organizations.",
  "De dónde llegan las visitas: dispositivos, páginas y países.":
    "Where visits come from: devices, pages and countries.",
  "Lo que dicen los números.": "What the numbers say.",
  "Entender quién llega": "Understand who arrives",
  "Escribí más de 30 historias de usuario. La entrevista sumó dos públicos nuevos.":
    "I wrote more than 30 user stories. The interview added two new audiences.",
  "Una entrada para cada público: “Yo soy…”": "A way in for each audience: “Yo soy…” (I am…)",
  "Un menú con las áreas de la institución.": "A menu with the institution’s departments.",
  "Una familia, una escuela y un donante buscan cosas distintas. De los sitios que comparé, casi todos ordenan el menú según la institución y no según quien llega.":
    "A family, a school and a donor look for different things. Almost all the sites I compared organize the menu around the institution rather than around whoever arrives.",
  "Implicancias de diseño": "Design implications",
  "Una ficha por persona: qué busca, qué la frena y desde dónde entra.":
    "One card per person: what they’re looking for, what holds them back and where they come from.",
  "Acercar la ayuda": "Bring help closer",
  "Diseñé el concepto de la portada nueva: primero el celular, y la ayuda siempre a la vista.":
    "I designed the concept for the new home page: mobile first, with help always in sight.",
  "“Necesito ayuda” fijo en todas las pantallas":
    "“Necesito ayuda” (I need help) fixed on every screen",
  "Una página más dentro del menú.": "One more page in the menu.",
  "Salió de las historias de quienes llegan en una urgencia: no pueden ponerse a buscar. Explica a qué línea llamar según el caso.":
    "It came from the stories of people who arrive in an emergency: they can’t start searching. It explains which helpline to call in each case.",
  "Un botón para salir rápido": "A quick exit button",
  "Confiar en que alcanza con cerrar la página.": "Trusting that closing the page is enough.",
  "Quien pide ayuda puede no estar a solas. Ningún sitio en español de los que comparé lo tiene.":
    "Someone asking for help may not be alone. None of the Spanish-language sites I compared has one.",
  "La portada nueva, con el menú “Yo soy…” y el botón de ayuda.":
    "The new home page, with the “Yo soy…” menu and the help button.",
  "El concepto de la portada nueva.": "The concept for the new home page.",
  Contarlo: "Tell the story",
  "Programé el sitio que cuenta el proceso, sin frameworks.":
    "I coded the site that explains the process, with no frameworks.",
  "Dos páginas: un resumen y el proceso completo": "Two pages: a summary and the full process",
  "Una sola página con todo, que medía hasta 68 pantallas en el celular.":
    "A single page with everything, up to 68 screens long on a phone.",
  "Quien tiene dos minutos entiende el caso; quien quiere la evidencia la encuentra a un clic.":
    "Someone with two minutes understands the case; someone who wants the evidence finds it one click away.",
  "Estructura en dos páginas": "Two-page structure",
  "HTML, CSS y JavaScript, sin frameworks": "HTML, CSS and JavaScript, no frameworks",
  "React o un generador de sitios.": "React or a site generator.",
  "Es un sitio de lectura: no necesita más. Los contenidos están separados del código que los muestra, así se corrigen sin tocarlo.":
    "It’s a site for reading: it needs nothing more. The content is separate from the code that shows it, so it can be corrected without touching the code.",
  "La primera pantalla del caso de estudio.": "The first screen of the case study.",
  "Nada que se abra solo en las páginas de ayuda": "Nothing that pops up on the help pages",
  "Ventanas de donación, chats o suscripciones.": "Donation pop-ups, chats or subscriptions.",
  "Compiten con quien llega en crisis.": "They get in the way of someone in a crisis.",
  "El sitio no tiene clases: está hecho con módulos, que cumplen el mismo papel. Cada página carga un archivo que enciende sus secciones, y cada sección toma sus textos de un archivo de datos.":
    "The site has no classes: it’s made of modules, which play the same role. Each page loads a file that turns on its sections, and each section takes its text from a data file.",
  "Los módulos en el código": "The modules in the code",
  "El resumen del caso": "The case summary",
  "El proceso completo": "The full process",
  "Compara hoy y concepto": "Compares now and concept",
  "Calcula el estado": "Works out the state",
  "Enciende cada sección": "Turns on each section",
  Comunes: "Shared",
  "Una por sección": "One per section",
  Contenidos: "Content",
  Ayudas: "Helpers",
  "Es un sitio estático: no hay servidor propio ni base de datos. Cada cambio se prueba solo, y GitHub Pages publica la rama principal.":
    "It’s a static site: no server of its own and no database. Every change is tested automatically, and GitHub Pages publishes the main branch.",
  "Código y contenidos": "Code and content",
  "Sin paso de armado": "No build step",
  Accesibilidad: "Accessibility",
  "Teclado y enlaces": "Keyboard and links",
  "Sirve los archivos": "Serves the files",

  // DonaTrack
  "La demo en video": "The video demo",
  "Inicio de quien dona, con tres columnas: para tener en cuenta, en camino y ya llegó.":
    "A donor’s home page, with three columns: things to know, on the way and delivered.",
  "Quien dona ve en qué anda cada donación.": "Donors see how each donation is going.",
  "Un invernadero dibujado, con una planta por cada misión y las insignias abajo.":
    "A drawn greenhouse, with one plant per mission and the badges below.",
  "Las misiones: cada una hace crecer una planta.": "The missions: each one makes a plant grow.",
  "Pendientes: una tabla con las donaciones propuestas para cada necesidad y los botones para aprobar o descartar.":
    "Pending: a table with the donations proposed for each need and the buttons to approve or discard them.",
  "La administración aprueba o descarta cada propuesta.":
    "Administrators approve or discard each proposal.",
  "Mapa de Buenos Aires con un número en cada lugar donde se confirmaron entregas.":
    "Map of Buenos Aires with a number at each place where deliveries were confirmed.",
  "El mapa público de las entregas confirmadas.": "The public map of confirmed deliveries.",
  "El camino de una donación": "A donation’s journey",
  "Lo que hice en cada parada y las decisiones que registré: tres las tomamos en equipo y dos las tomé yo.":
    "What I did at each stop and the decisions I recorded: three we made as a team and two I made myself.",
  "Se carga": "It’s registered",
  "Quienes donan se pueden cargar desde una planilla. Hice que el sistema reconozca a quien ya estaba, sin traer a todas las personas por cada fila. También guardé las planillas y las fotos en un lugar privado: antes se podía leer cualquier archivo del servidor.":
    "Donors can be added from a spreadsheet. I made the system recognize people who were already there, without loading everyone for each row. I also moved spreadsheets and photos to private storage: before that, any file on the server could be read.",
  "Repetir algunos datos a propósito en la base de Donaciones":
    "Repeating some data on purpose in the Donations database",
  "Una base sin ningún dato repetido.": "A database with no repeated data.",
  "El algoritmo busca todos los días las donaciones en depósito. Con el estado actual guardado, no tiene que reconstruirlo desde el historial. Cada dato repetido se escribe en un solo lugar, para que no se contradiga.":
    "Every day the algorithm looks for donations in the warehouse. With the current status saved, it doesn’t have to rebuild it from the history. Each repeated value is written in a single place, so it can’t contradict itself.",
  "Importaciones de donantes: una planilla terminada, con tres personas actualizadas.":
    "Donor imports: a finished spreadsheet, with three people updated.",
  "La importación de donantes.": "The donor import.",
  "Se asigna": "It’s matched",
  "Programé el cálculo que propone qué donación asignar a cada necesidad. Una persona aprueba o descarta cada propuesta.":
    "I coded the calculation that proposes which donation to match with each need. A person approves or discards each proposal.",
  "Un mismo recorrido para todos los algoritmos de asignación (Template Method)":
    "The same steps for every matching algorithm (Template Method)",
  "Que cada algoritmo repitiera el recorrido entero.": "Having each algorithm repeat every step.",
  "Lo único que cambia entre algoritmos es qué donaciones sirven para cada necesidad. El resto está escrito una sola vez, y sumar uno nuevo es escribir solo ese filtro.":
    "The only thing that changes between algorithms is which donations suit each need. The rest is written once, and adding a new one means writing only that filter.",
  "Una lista de algoritmos, cada uno con su nombre (Strategy)":
    "A list of algorithms, each with its own name (Strategy)",
  "Llamar a cada clase a mano o por su posición en la lista.":
    "Calling each class by hand or by its position in the list.",
  "El código dice qué algoritmo corre en cada paso, y se puede agregar otro sin tocar a quien los usa.":
    "The code says which algorithm runs at each step, and another can be added without touching whatever uses them.",
  "Las propuestas de asignación, con los botones para aprobar o descartar.":
    "The proposed matches, with the buttons to approve or discard them.",
  "Las propuestas del algoritmo.": "The algorithm’s proposals.",
  Viaja: "It travels",
  "Programé el pedido de entregas: si un transporte lo rechaza, pasa al siguiente; si no responde, reintenta.":
    "I coded the delivery request: if a carrier rejects it, it moves on to the next; if one doesn’t answer, it tries again.",
  "Un intermediario que elige a qué servicio de logística pedirle cada entrega":
    "A broker that chooses which logistics service to ask for each delivery",
  "Avisar a todos los que escuchan y que cada uno decida.":
    "Notifying everyone listening and letting each one decide.",
  "Si dos servicios escuchaban el mismo aviso, los dos creaban la entrega. Ahora el pedido va a uno solo: si lo rechaza, pasa al siguiente; si no responde, se reintenta con el mismo, porque pudo haberle llegado.":
    "If two services heard the same notice, both created the delivery. Now the request goes to just one: if it’s rejected, it moves on to the next; if there’s no answer, it retries with the same one, because the request may have arrived.",
  "Un camión en ruta, con las donaciones que lleva y su chofer.":
    "A truck on the road, with the donations it carries and its driver.",
  "Un camión en viaje.": "A truck on its way.",
  "Se ve": "It’s seen",
  "Hice el prototipo navegable y la estética final, con guías para quien entra por primera vez. La lista de organizaciones pide todo en una sola consulta en lugar de dos.":
    "I made the clickable prototype and the final look, with guides for first-time visitors. The list of organizations asks for everything in a single query instead of two.",
  Prototipo: "Prototype",
  "Una clave propia para elegir de dónde lee sus datos la pantalla con GraphQL":
    "Its own setting to choose where the GraphQL screen reads its data from",
  "Usar la clave que ya compartían tres pantallas.":
    "Using the setting three screens already shared.",
  "Así cambia una sola pantalla, la configuración dice la verdad y volver a REST es cambiar una línea.":
    "That way only one screen changes, the configuration tells the truth and going back to REST means changing one line.",
  "Las donaciones de una persona, separadas en pendientes, en camino y entregadas.":
    "One person’s donations, split into pending, on the way and delivered.",
  "Lo que ve quien dona.": "What a donor sees.",
  "Cuatro microservicios: Donaciones, Logística, Incentivos y Notificaciones":
    "Four microservices: Donations, Logistics, Incentives and Notifications",
  "Un único sistema dividido en módulos.": "A single system divided into modules.",
  "Logística se tenía que poder desplegar aparte, y una falla en un servicio no tenía que frenar a los demás.":
    "Logistics had to be deployable on its own, and a failure in one service shouldn’t stop the others.",
  "Una base por servicio, en un mismo PostgreSQL": "One database per service, in one PostgreSQL",
  "Una base compartida, o un motor por servicio.":
    "A shared database, or one database engine per service.",
  "Cada servicio es dueño de sus datos, sin tener que mantener varios motores.":
    "Each service owns its data, without having to maintain several engines.",
  "Logística guarda en MongoDB": "Logistics stores its data in MongoDB",
  "Couchbase o una base en la nube.": "Couchbase or a cloud database.",
  "La entrega pedía una base de documentos, y MongoDB es la que se ve en la materia.":
    "The assignment asked for a document database, and MongoDB is the one covered in the course.",
  "Los servicios se avisan con mensajes, por RabbitMQ":
    "The services notify each other with messages, over RabbitMQ",
  "Que Donaciones le pregunte a Logística cada tanto.":
    "Having Donations ask Logistics every so often.",
  "Si un servicio está caído, los mensajes lo esperan en la cola.":
    "If a service is down, the messages wait for it in the queue.",
  "El mensaje se guarda junto con el cambio y se envía después (Outbox)":
    "The message is saved together with the change and sent later (Outbox)",
  "Enviarlo en el momento y deshacer a mano si algo falla.":
    "Sending it right away and undoing by hand if something fails.",
  "Nunca queda un cambio guardado sin su mensaje, ni un mensaje de algo que no se guardó.":
    "There is never a saved change without its message, or a message about something that wasn’t saved.",
  "Las pantallas se arman en el servidor, con Thymeleaf y HTMX":
    "Screens are built on the server, with Thymeleaf and HTMX",
  "Una aplicación en React o Vue.": "A React or Vue application.",
  "La entrega pedía un motor de plantillas. Además, el token de la sesión nunca llega al navegador.":
    "The assignment asked for a template engine. Besides, the session token never reaches the browser.",
  "Keycloak para las cuentas y los permisos": "Keycloak for accounts and permissions",
  "Un servidor de autenticación propio.": "Our own authentication server.",
  "Es más rápido y más seguro que programar uno.": "It’s faster and safer than coding one.",
  "El token se valida en la entrada y otra vez en cada servicio":
    "The token is checked at the entrance and again in each service",
  "Validarlo solo en la entrada.": "Checking it only at the entrance.",
  "Si alguien llega a un servicio sin pasar por la entrada, tampoco puede usarlo.":
    "If someone reaches a service without going through the entrance, they still can’t use it.",
  "Docker Swarm en un servidor, con dos copias de los servicios":
    "Docker Swarm on one server, with two copies of the services",
  "Si se cae una copia, la otra sigue atendiendo, sin la complejidad de Kubernetes.":
    "If one copy goes down, the other keeps serving, without the complexity of Kubernetes.",
  "Cada servicio, separado en paquetes. Tocá uno para abrirlo.":
    "Each service, split into packages. Select one to open it. The class names are in Spanish, as in the code.",
  "Los hicimos en equipo y están en el repositorio":
    "We made them as a team and they are in the repository",
  "Es el que hicimos en equipo para la entrega. El navegador entra a dos lugares: las pantallas y el inicio de sesión.":
    "It’s the one we made as a team for the assignment, in Spanish. The browser reaches two places: the screens and the login.",
  "Está en el repositorio, con los demás": "It’s in the repository, with the others",
  "Diagrama de componentes de DonaTrack: el navegador, las pantallas, el gateway, la autenticación, los cuatro servicios de negocio y las bases, la mensajería y los archivos que usan.":
    "DonaTrack component diagram: the browser, the screens, the gateway, authentication, the four business services and the databases, messaging and files they use.",
  Donaciones: "Donations",
  Logística: "Logistics",
  Incentivos: "Incentives",
  Notificaciones: "Notifications",
  Autenticación: "Authentication",
  "Biblioteca común": "Shared library",
  // Sus paquetes
  Puertos: "Ports",
  Seguridad: "Security",
  Cuentas: "Accounts",
  "Integración de la sesión": "Session integration",
  "Vistas de maqueta": "Mockup views",
  Repositorios: "Repositories",
  Eventos: "Events",
  Excepciones: "Exceptions",
  "Respuestas y errores": "Responses and errors",
  Registros: "Logs",
  "OpenAPI, ShedLock y pruebas": "OpenAPI, ShedLock and tests",
  "Java, Spring y OpenTelemetry": "Java, Spring and OpenTelemetry",
  Personas: "People",
  Donantes: "Donors",
  Beneficiarios: "Beneficiaries",
  Categorías: "Categories",
  "Items normalizados": "Normalized items",
  Segmentación: "Splitting",
  "Donaciones independientes": "Independent donations",
  Necesidades: "Needs",
  "Algoritmos de asignación": "Matching algorithms",
  Propuestas: "Proposals",
  Actividad: "Activity",
  Rutas: "Routes",
  Esperas: "Timeouts",
  "Límite de solicitudes": "Request limit",
  Acceso: "Access",
  "Spring y Jakarta": "Spring and Jakarta",
  Donante: "Donor",
  Misiones: "Missions",
  Insignias: "Badges",
  Métricas: "Metrics",
  Inactividad: "Inactivity",
  Entregas: "Deliveries",
  Dirección: "Address",
  Planificación: "Planning",
  Solicitudes: "Requests",
  Camiones: "Trucks",
  Choferes: "Drivers",
  "Eventos notificables": "Notifiable events",
  // Su diagrama de componentes, en palabras
  "Navegador Web": "Web browser",
  "HTTPS vía túnel → Servicio de Vistas": "HTTPS through a tunnel → Screens service",
  "HTTPS vía túnel, para iniciar sesión → Servicio de Autenticación":
    "HTTPS through a tunnel, to log in → Authentication service",
  "Servicio de Vistas": "Screens service",
  "el Cliente Liviano; guarda en una base propia de PostgreSQL":
    "the thin client; it stores data in its own PostgreSQL database",
  "OIDC → Servicio de Autenticación": "OIDC → Authentication service",
  "métricas → Observabilidad": "metrics → Observability",
  "Servicio de Autenticación": "Authentication service",
  "Keycloak con una extensión propia; guarda en su base de PostgreSQL y publica sus correos por AMQP":
    "Keycloak with our own extension; it stores data in its PostgreSQL database and publishes its emails over AMQP",
  "HTTP/REST → Servicios de negocio": "HTTP/REST → Business services",
  "usa las claves (JWKS) → Servicio de Autenticación":
    "uses the keys (JWKS) → Authentication service",
  "métricas, trazas y registros → Observabilidad": "metrics, traces and logs → Observability",
  "Servicios de negocio": "Business services",
  "Donaciones, Notificaciones, Logística e Incentivos":
    "Donations, Notifications, Logistics and Incentives",
  "usan las claves (JWKS) → Servicio de Autenticación":
    "use the keys (JWKS) → Authentication service",
  "Servicio de Donaciones": "Donations service",
  "con un broker para la integración logística; además de REST, atiende GraphQL":
    "with a broker for the logistics integration; besides REST, it serves GraphQL",
  "HTTP, opcional y solo en la demo → Proveedor de Logística Externo":
    "HTTP, optional and only in the demo → External logistics provider",
  "Servicio de Notificaciones": "Notifications service",
  "con adapters simulados de SMS, WhatsApp y correo":
    "with simulated SMS, WhatsApp and email adapters",
  "Servicio de Logística": "Logistics service",
  "con un planificador de rutas simulado": "with a simulated route planner",
  "HTTP, con el resultado → a sí mismo": "HTTP, with the result → itself",
  "Servicio de Incentivos": "Incentives service",
  automatización: "automation",
  "HTTPS → Red Social": "HTTPS → Social network",
  "Red Social": "Social network",
  "simulada con httpbin.org": "simulated with httpbin.org",
  "Proveedor de Logística Externo": "External logistics provider",
  "una base por servicio": "one database per service",
  "solo de Logística": "Logistics only",
  "almacenamiento de archivos": "file storage",
  Observabilidad: "Observability",

  // Código a Voluntad
  "La lista de proyectos, con un buscador y filtros por estado, modalidad y habilidad.":
    "The list of projects, with a search box and filters by status, mode and skill.",
  "Los proyectos que buscan ayuda.": "The projects looking for help.",
  "El panel de una organización: sus proyectos, las postulaciones por responder y la última actividad.":
    "An organization’s dashboard: its projects, the applications to answer and the latest activity.",
  "El panel de una organización.": "An organization’s dashboard.",
  "Las mejoras de accesibilidad para activar: texturas en los gráficos, errores con íconos, bordes y menos animaciones.":
    "The accessibility improvements to turn on: textures in the charts, errors with icons, borders and fewer animations.",
  "Las opciones de accesibilidad.": "The accessibility options.",
  "De la pantalla a la base de datos": "From the screen to the database",
  "Lo que hice en cada capa, y las decisiones que tomé.":
    "What I did in each layer, and the decisions I made.",
  "Lo que se ve": "What you see",
  "Hice casi todo el front: las 26 pantallas de la maqueta y su conexión con el backend. También las opciones de accesibilidad.":
    "I built almost all of the front end: the mockup’s 26 screens and their connection to the back end. The accessibility options too.",
  "Cinco niveles de piezas en las pantallas (diseño atómico)":
    "Five levels of pieces on the screens (atomic design)",
  "Que cada pantalla tuviera sus propios botones y avisos.":
    "Giving each screen its own buttons and notices.",
  "Cada nivel usa solo a los anteriores. Hay un solo botón y un solo aviso para todo el sitio: se arreglan una vez y cambian en todas partes.":
    "Each level uses only the ones before it. There is one button and one notice for the whole site: fix them once and they change everywhere.",
  "Arquitectura del front": "Front-end architecture",
  "La accesibilidad se elige y queda guardada en la cuenta":
    "Accessibility is a choice, saved in the account",
  "Un simulador de daltonismo, que era la primera versión.":
    "A color blindness simulator, which was the first version.",
  "Un simulador muestra el problema, pero no ayuda a quien lo tiene. Ahora cada persona activa lo que necesita y lo encuentra igual en cualquier dispositivo.":
    "A simulator shows the problem but doesn’t help whoever has it. Now each person turns on what they need and finds it the same on any device.",
  "El panel de una organización, armado con las mismas piezas que el resto del sitio.":
    "An organization’s dashboard, made of the same pieces as the rest of the site.",
  "Lo que viaja": "What travels",
  "Sumé los pedidos que faltaban: los proyectos de cada organización, el equipo de cada proyecto y el historial de cada persona que colabora.":
    "I added the missing requests: each organization’s projects, each project’s team and each volunteer’s history.",
  "Una capa que traduce entre el backend y las pantallas":
    "A layer that translates between the back end and the screens",
  "Que cada pantalla pidiera y acomodara los datos.":
    "Having each screen request and arrange the data.",
  "Si el backend cambia el nombre de un campo, se corrige en un solo archivo.":
    "If the back end renames a field, it’s corrected in a single file.",
  "Validar lo que llega con zod": "Checking what arrives with zod",
  "Revisar cada campo a mano.": "Checking each field by hand.",
  "La forma de los datos se declara una vez y los mensajes de error salen todos iguales.":
    "The shape of the data is declared once and all the error messages come out the same.",
  "Lo que se guarda": "What gets saved",
  "Bajé las consultas a la base: de una por cada habilidad a una sola para todas.":
    "I cut down the database queries: from one per skill to a single one for all of them.",
  "Todas las dependencias del backend se arman en un solo archivo":
    "All the back end’s dependencies are put together in one file",
  "Que cada servicio creara por su cuenta lo que necesita.":
    "Letting each service create what it needs.",
  "Cada clase recibe por constructor lo que usa. En las pruebas se le puede pasar una versión de prueba, y se ve de un vistazo quién depende de quién.":
    "Each class receives what it uses through its constructor. Tests can pass in a test version, and you can see at a glance who depends on whom.",
  "Lo que se prueba": "What gets tested",
  "Rehíce las pruebas del backend para que corran contra una base de datos real en memoria.":
    "I rebuilt the back-end tests so they run against a real in-memory database.",
  "Probar contra una base de datos real, en memoria": "Testing against a real, in-memory database",
  "Simular las respuestas de la base.": "Simulating the database’s answers.",
  "Una simulación contesta lo que uno espera. Con MongoDB de verdad, las consultas mal escritas fallan en la prueba y no con alguien usándola.":
    "A simulation answers what you expect. With a real MongoDB, badly written queries fail in the test and not with someone using it.",
  "Lo dibujé a partir de los modelos del backend, que hicimos en equipo. Muestra el recorrido principal: una organización publica un proyecto, alguien se postula a un perfil y, si la aceptan, colabora. Dejé afuera los mensajes, las notificaciones y los reportes, que solo apuntan a estas clases.":
    "I drew it from the back end’s models, which we made as a team and are named in Spanish. It shows the main path: an organization publishes a project, someone applies for a role and, if accepted, volunteers. I left out messages, notifications and reports, which only point to these classes.",
  "Los modelos en el código": "The models in the code",
  "Lo dibujé a partir de la configuración de Docker Compose del proyecto. A internet se asoma solo nginx: reparte lo que llega y ningún otro contenedor queda expuesto.":
    "I drew it from the project’s Docker Compose configuration. Only nginx faces the internet: it routes what arrives and no other container is exposed.",
  "La configuración": "The configuration",
  "Pantallas en React": "Screens in React",
  "Da el certificado": "Issues the certificate",
  "Puertos 80 y 443": "Ports 80 and 443",
  "Sirve el front": "Serves the front end",
  "Reparte los pedidos": "Routes the requests",
  "Renueva el certificado": "Renews the certificate",
  "Node.js con Express": "Node.js with Express",
  "Puerto 3000": "Port 3000",
  "Cuentas y permisos": "Accounts and permissions",
  "Puerto 8080": "Port 8080",
  "Envía los avisos": "Sends the notices",
  "Frena a los bots": "Stops bots",
  "Servidor con Docker Compose": "Server with Docker Compose",

  // Guía de Análisis Matemático II
  "El explorador del teorema de Stokes, con el cálculo al lado de la figura.":
    "The Stokes’ theorem explorer, with the calculation beside the figure.",
  "El explorador del teorema de Stokes.": "The Stokes’ theorem explorer.",
  "Una tarde de estudio": "An afternoon of studying",
  "Lo que hice para cada momento, y las decisiones que tomé.":
    "What I made for each moment, and the decisions I made.",
  Empezar: "Start",
  "Junté todo en un solo lugar: las doce unidades, los apuntes para descargar y parciales de otros años. Los escribí como si se los explicara a otra persona.":
    "I put everything in one place: the twelve units, the notes to download and past exams. I wrote it all as if I were explaining it to someone else.",
  "Una página web": "A web page",
  "Otro PDF para compartir.": "One more PDF to share.",
  "Un PDF no se puede girar, no corrige y no recuerda por dónde ibas. La página se abre con un enlace, sin instalar nada.":
    "You can’t rotate a PDF, it doesn’t mark your answers and it doesn’t remember where you were. The page opens from a link, with nothing to install.",
  "Cada unidad se descarga recién cuando se abre": "Each unit downloads only when it’s opened",
  "Cargar las doce juntas al entrar.": "Loading all twelve on arrival.",
  "La portada abre rápido aunque la guía crezca, y cada unidad se corrige en su propio archivo.":
    "The home page opens fast even as the guide grows, and each unit is edited in its own file.",
  "La portada, con una tarjeta de color por unidad.":
    "The home page, with one colored card per unit.",
  "Una tarjeta por unidad.": "One card per unit.",
  Navegación: "Navigation",
  Entender: "Understand",
  "Sumé gráficos en 3D para girar, y exploradores de los teoremas de Green, Stokes y Gauss que muestran el cálculo mientras se mueve la figura.":
    "I added 3D graphs you can rotate, and explorers for Green’s, Stokes’ and Gauss’s theorems that show the calculation as the figure moves.",
  "Librerías hechas para matemática: KaTeX, GeoGebra y JSXGraph":
    "Libraries made for math: KaTeX, GeoGebra and JSXGraph",
  "Imágenes de las fórmulas y de los gráficos.": "Images of the formulas and graphs.",
  "Las fórmulas se leen bien en cualquier tamaño y los gráficos se mueven, que es lo que hacía falta para entenderlos.":
    "The formulas read well at any size and the graphs move, which is what it took to understand them.",
  "Un cuerpo dibujado en tres dimensiones, arriba de los pasos del ejercicio.":
    "A solid drawn in three dimensions, above the steps of the exercise.",
  "Un ejercicio con su gráfico en 3D.": "An exercise with its 3D graph.",
  Practicar: "Practice",
  "Hice cuestionarios que corrigen al instante y un cronómetro de examen.":
    "I made quizzes that mark your answers instantly and an exam timer.",
  "Las preguntas falladas vuelven antes que las acertadas":
    "Questions you got wrong come back before the ones you got right",
  "Repetir siempre el cuestionario entero.": "Always repeating the whole quiz.",
  "Es repetición espaciada: el tiempo de estudio va a lo que todavía no sale.":
    "It’s spaced repetition: study time goes to what isn’t working yet.",
  Cuestionarios: "Quizzes",
  "Seguir otro día": "Pick it up another day",
  "El avance queda guardado, para retomar donde quedaste.":
    "Progress is saved, so you can pick up where you left off.",
  "El avance queda guardado en el navegador": "Progress is saved in the browser",
  "Pedir una cuenta.": "Asking for an account.",
  "Se empieza a estudiar enseguida y no hay datos personales que cuidar. Para cambiar de dispositivo, el avance se puede exportar.":
    "You start studying right away and there’s no personal data to look after. To switch devices, progress can be exported.",
  Avance: "Progress",
  "Controlar que las librerías externas no cambien":
    "Making sure the external libraries don’t change",
  "Confiar en lo que mande el servidor de otro.": "Trusting whatever someone else’s server sends.",
  "Si alguien modifica el archivo, el navegador no lo ejecuta.":
    "If someone modifies the file, the browser won’t run it.",
  "La guía no tiene clases: es una página que va sumando partes. Estas son las piezas de index.html y lo que usa cada una.":
    "The guide has no classes: it’s a page that keeps adding parts. These are the pieces of index.html and what each one uses.",
  "Las secciones": "The sections",
  "u1.html a u12.html": "u1.html to u12.html",
  "Notas, racha y repaso": "Scores, streak, review",
  Fórmulas: "Formulas",
  "GeoGebra y JSXGraph": "GeoGebra and JSXGraph",
  "Gráficos en 3D y en 2D": "3D and 2D graphs",
  "No hay servidor propio ni base de datos. Al integrar un cambio, GitHub Actions sube la carpeta tal cual está y GitHub Pages la publica.":
    "There’s no server of its own and no database. When a change is merged, GitHub Actions uploads the folder as it is and GitHub Pages publishes it.",
  "La publicación": "The deployment",
  "La guía": "The guide",
  "El avance guardado": "The saved progress",
  Librerías: "Libraries",
  Comentarios: "Comments",
  "Cuántas visitas": "How many visits",

  // Dashboard de mi actividad en GitHub
  "El tablero filtrado por DonaTrack: 135 commits, 15 pull requests integrados y 9 revisiones.":
    "The dashboard filtered by DonaTrack: 135 commits, 15 merged pull requests and 9 reviews.",
  "Con un proyecto elegido, todas las cifras hablan de él.":
    "With a project selected, every number is about it.",
  "La tabla de proyectos, con sus commits, pull requests y revisiones. Al lado, un círculo con un punto por día.":
    "The table of projects, with their commits, pull requests and reviews. Beside it, a circle with one dot per day.",
  "Los proyectos, uno por uno, y los días con commits.":
    "The projects, one by one, and the days with commits.",
  "Un commit, de GitHub al gráfico": "A commit, from GitHub to the chart",
  "Lo que hice en cada paso, y las decisiones que tomé.":
    "What I did at each step, and the decisions I made.",
  Traer: "Fetch",
  "Hice un script que le pide a GitHub mis pull requests, mis revisiones y mis contribuciones, y que lee los commits de cada repositorio.":
    "I wrote a script that asks GitHub for my pull requests, my reviews and my contributions, and reads the commits from each repository.",
  "Los commits se leen de una copia del repositorio":
    "Commits are read from a copy of the repository",
  "Pedirle a GitHub cada commit por separado.": "Asking GitHub for each commit separately.",
  "Eran cientos de pedidos, y GitHub no separa los archivos nuevos de los que ya existían.":
    "It took hundreds of requests, and GitHub doesn’t separate new files from existing ones.",
  "Los repositorios se copian sin usar mi clave": "Repositories are copied without using my key",
  "Entrar con mi cuenta.": "Logging in with my account.",
  "Si uno es privado, el script falla en lugar de publicar sus datos.":
    "If one is private, the script fails instead of publishing its data.",
  Reconocer: "Recognize",
  "Escribí las reglas que detectan qué tecnologías usa cada commit. Qué cambió en cada caso lo clasifiqué con ayuda de IA, y cada cambio lleva a su código.":
    "I wrote the rules that detect which technologies each commit uses. I classified what changed in each case with the help of AI, and every change links to its code.",
  "Una tecnología cuenta si el commit tocó un archivo que la usa":
    "A technology counts if the commit touched a file that uses it",
  "Contar líneas de código.": "Counting lines of code.",
  "Las líneas favorecen a los lenguajes que escriben más para decir lo mismo.":
    "Lines favor languages that write more to say the same thing.",
  "Lo que dice GitHub y lo que se clasificó van en dos archivos":
    "What GitHub says and what was classified go in two files",
  "Guardar todo junto.": "Keeping everything together.",
  "El primero se reescribe todos los días. Juntos, una actualización podría pisar la clasificación.":
    "The first one is rewritten every day. Together, an update could overwrite the classification.",
  Ordenar: "Organize",
  "Junté todo en una sola tabla: cada commit, pull request, revisión o cambio es una fila, con su proyecto, su fecha, sus tecnologías y su tipo.":
    "I brought everything into a single table: each commit, pull request, review or change is a row, with its project, date, technologies and type.",
  "La tabla": "The table",
  "Un modelo estrella, como en Power BI": "A star schema, as in Power BI",
  "Una lista distinta para cada gráfico.": "A different list for each chart.",
  "Los cuatro filtros son las dimensiones, y todos los gráficos suman las mismas filas. Por eso no se pueden contradecir.":
    "The four filters are the dimensions, and every chart adds up the same rows. That’s why they can’t contradict each other.",
  Explorar: "Explore",
  "Hice los gráficos y los cuatro filtros. Cada gráfico también filtra, y el enlace guarda lo que se está mirando.":
    "I built the charts and the four filters. Every chart also filters, and the link keeps what you’re looking at.",
  "La página y el navegador suman con la misma función":
    "The page and the browser add up with the same function",
  "Una cuenta al armar la página y otra al filtrar.":
    "One calculation when building the page and another when filtering.",
  "Las cifras dan igual en los dos lados, y sin JavaScript se ve el tablero completo.":
    "The numbers match on both sides, and without JavaScript the whole dashboard is still there.",
  "Filtros propios, sin React": "My own filters, without React",
  "Sumar React.": "Adding React.",
  "Lo elegido son cuatro valores guardados en un solo lugar. Todo el tablero pesa 12,7 KB; React solo, 65,6 KB.":
    "The selection is four values kept in one place. The whole dashboard weighs 12.7 KB; React alone, 65.6 KB.",
  "Gráficos propios, sin D3 ni ECharts": "My own charts, without D3 or ECharts",
  "Una librería que dibuja en el navegador.": "A library that draws in the browser.",
  "Son siete formas simples que tienen que verse distintas en cada diseño, recorrerse con el teclado y estar aunque no haya JavaScript.":
    "They are seven simple shapes that have to look different in each design, work with the keyboard and be there even without JavaScript.",
  Publicar: "Publish",
  "Hice una tarea que todos los días trae los datos, corre las pruebas y publica el tablero.":
    "I made a job that fetches the data, runs the tests and publishes the dashboard every day.",
  "Si algo falla, queda en línea lo del día anterior":
    "If anything fails, the previous day’s version stays online",
  "Publicar lo que se haya podido traer.": "Publishing whatever could be fetched.",
  "Un dato de ayer es mejor que uno incompleto.":
    "Yesterday’s data is better than incomplete data.",
  "Los datos de cada día no se guardan en el repositorio":
    "Each day’s data isn’t saved in the repository",
  "Un commit por día.": "One commit a day.",
  "Serían 365 commits por año que no dicen nada, y me obligarían a bajar cambios antes de cada subida.":
    "That would be 365 commits a year that say nothing, and I’d have to pull changes before every push.",
  Verificar: "Check",
  "El estado de cada cambio sale de GitHub": "The status of each change comes from GitHub",
  "Escribirlo a mano.": "Writing it by hand.",
  "El día que se integra un pull request, sus cambios pasan solos de “en revisión” a “integrados”.":
    "The day a pull request is merged, its changes go from “in review” to “merged” on their own.",
  "Las pruebas calculan las cifras con los datos del día":
    "The tests work out the numbers from the day’s data",
  "Comparar con un número escrito.": "Comparing with a hard-coded number.",
  "Con una cifra fija, el primer commit nuevo habría frenado la actualización.":
    "With a fixed number, the first new commit would have stopped the update.",
  "El tablero no tiene clases: son archivos que se pasan los datos, de izquierda a derecha.":
    "The dashboard has no classes: it’s files that pass the data along, from left to right.",
  "Qué repositorios se miran": "Which repositories to read",
  "Cómo se reconoce": "How to recognize",
  "cada tecnología": "each technology",
  "Lo que dice GitHub": "What GitHub says",
  "Qué cambió en cada caso": "What changed in each case",
  "Cruza los dos archivos": "Joins the two files",
  "La tabla de filas": "The table of rows",
  "Las opciones de los filtros": "The filters’ options",
  "Sale con todo calculado": "Ships fully calculated",
  "No hay servidor ni base de datos. Todos los días a las 6:17, GitHub trae los datos, los prueba y publica la página ya armada.":
    "There’s no server and no database. Every day at 6:17 a.m., GitHub fetches the data, tests it and publishes the finished page.",
  "API de GitHub": "GitHub API",
  "Pull requests, revisiones": "Pull requests, reviews",
  "y contribuciones": "and contributions",
  "Repositorios públicos": "Public repositories",
  "Los commits de cada proyecto": "Each project’s commits",
  "Trae los datos": "Fetches the data",
  "Arma la página": "Builds the page",
  "Corre las pruebas": "Runs the tests",
  Guardar: "Save",
  "Una vez por mes, si": "Once a month, if there",
  "no hubo otros cambios": "were no other changes",
  "Solo si todo salió bien": "Only if everything passed",
  "Filtra y dibuja": "Filters and draws",

  // R2D2
  "Un proceso pide lugar en la memoria": "A process asks for memory",
  "Hice los bancos de memoria, que son programas aparte, y la parte del kernel que los junta como si fueran una sola memoria.":
    "I built the memory sticks, which are separate programs, and the part of the kernel that joins them as if they were a single memory.",
  "Cada pedido se parte donde termina un banco": "Each request is split where a stick ends",
  "Pedir que los datos entren enteros en uno solo.": "Requiring the data to fit in just one.",
  "Una lectura puede empezar en un banco y terminar en otro. Quien la pidió recibe todo junto y no se entera.":
    "A read can start in one stick and end in another. Whoever asked gets it all together and never knows.",
  "Vigilar la conexión de cada banco sin leer sus datos":
    "Watching each stick’s connection without reading its data",
  "Un hilo que leía de la misma conexión.": "A thread that read from the same connection.",
  "Ese hilo se quedaba con respuestas que esperaba otro, y el sistema se colgaba. Ahora solo mira si el banco sigue ahí.":
    "That thread took answers another one was waiting for, and the system hung. Now it only checks whether the stick is still there.",
  "Hacer lugar": "Make room",
  "Hice la compactación: cuando hay lugar pero en pedazos, el planificador frena los procesos, la memoria junta los segmentos y todo sigue.":
    "I built the compaction: when there’s room but in pieces, the scheduler pauses the processes, the memory joins the segments and everything carries on.",
  "Esperar a los procesadores en un hilo aparte": "Waiting for the processors in a separate thread",
  "Esperarlos en el hilo que lee los mensajes de la memoria.":
    "Waiting for them in the thread that reads the memory’s messages.",
  "Ese hilo es el único que lee las respuestas. Si se frena, un proceso que necesita una no termina nunca, y los dos se esperan para siempre.":
    "That thread is the only one that reads the answers. If it stops, a process that needs one never finishes, and the two wait for each other forever.",
  "Esperar un recurso": "Wait for a resource",
  "Hice los mutex y las colas de los procesos que esperan un recurso o un dispositivo.":
    "I built the mutexes and the queues of processes waiting for a resource or a device.",
  "Los mutex se crean cuando un proceso los pide":
    "Mutexes are created when a process asks for them",
  "Una lista fija en la configuración.": "A fixed list in the configuration.",
  "Cada proceso define lo que necesita, sin tocar la configuración del sistema.":
    "Each process defines what it needs, without touching the system’s configuration.",
  "Soltar el candado antes de devolver la prioridad":
    "Releasing the lock before restoring the priority",
  "Hacer las dos cosas con el candado tomado.": "Doing both while holding the lock.",
  "Devolver la prioridad pide el mismo candado: el planificador se esperaba a sí mismo y nunca respondía.":
    "Restoring the priority asks for the same lock: the scheduler waited for itself and never answered.",
  "Leer y escribir": "Read and write",
  "Poner a prueba": "Put to the test",
  "Conecté la entrada y la salida de texto con la memoria de cada proceso. Antes, lo que se escribía con el teclado no se guardaba y lo que se mostraba no salía de la memoria.":
    "I connected text input and output to each process’s memory. Before, what was typed wasn’t saved and what was shown didn’t come from memory.",
  "Hice un script que compila los programas, los levanta y corre las pruebas de la cátedra.":
    "I wrote a script that compiles the programs, starts them and runs the course’s tests.",
  "Probar los programas juntos": "Testing the programs together",
  "Probar cada uno por separado.": "Testing each one separately.",
  "Los errores estaban en cómo se hablaban: el procesador y la memoria mandaban los mismos datos con formatos distintos. Aparecieron al día siguiente de tener el script.":
    "The bugs were in how they talked to each other: the processor and the memory sent the same data in different formats. They showed up the day after the script was ready.",
  "C no tiene clases: los datos se agrupan en estructuras. Estas son las principales del planificador y de la memoria. Las hicimos en equipo.":
    "C has no classes: data is grouped into structs. These are the main ones in the scheduler and the memory. We made them as a team, with names in Spanish.",
  "El código que entregamos": "The code we turned in",
  Planificador: "Scheduler",
  Memoria: "Memory",
  "Son seis programas que se hablan por TCP, así que cada uno puede correr en otra computadora. La flecha va del que se conecta al que lo espera.":
    "They are six programs that talk over TCP, so each one can run on a different computer. The arrow goes from the one that connects to the one that waits for it.",
  "Un banco de memoria": "A memory stick",
  "Uno o varios": "One or more",
  "Ejecuta instrucciones": "Runs instructions",
  "Una o varias": "One or more",
  "Reparte la memoria": "Allocates the memory",
  "Puerto 8000": "Port 8000",
  "Elige qué proceso corre": "Chooses which process runs",
  "Puerto 7000": "Port 7000",
  "Guarda en un archivo": "Saves to a file",
  "los procesos suspendidos": "the suspended processes",
  "Un dispositivo": "A device",
  "Uno por cada tipo": "One per type",

  // Gestión de bicicletería
  "Toma una tabla donde está todo mezclado, la ordena en un modelo relacional y la resume en un modelo de BI que responde once preguntas del negocio.":
    "It takes a table where everything is mixed together, organizes it into a relational model and sums it up in a BI model that answers eleven business questions.",
  "El modelo relacional lo diseñamos en equipo. Hice el análisis de los datos, la migración, el modelo de BI y sus once vistas.":
    "We designed the relational model as a team. I did the data analysis, the migration, the BI model and its eleven views.",
  "De una tabla a una respuesta": "From a table to an answer",
  "Lo que hice en cada momento, y el porqué de cada decisión.":
    "What I did at each stage, and the reason behind each decision.",
  "Mirar los datos": "Look at the data",
  "Antes de migrar, comprobé con consultas qué datos se repiten, cuáles se contradicen y cuáles sirven como clave. Encontré nueve tipos de inconsistencias.":
    "Before migrating, I used queries to check which data repeats, which contradicts itself and which works as a key. I found nine kinds of inconsistencies.",
  "Las consultas": "The queries",
  "Las inconsistencias": "The inconsistencies",
  "No confiar en el DNI para reconocer a un cliente":
    "Not trusting the national ID to recognize a customer",
  "Usar el DNI como clave única.": "Using the national ID as a unique key.",
  "Hay 126 DNI que son de dos personas distintas. Con el nombre, el apellido y la fecha de nacimiento, cada una queda separada.":
    "126 ID numbers belong to two different people. With first name, last name and date of birth, each person stays separate.",
  "La clave del cliente": "The customer key",
  Migrar: "Migrate",
  "Hice los 13 procedimientos que reparten la tabla original en 28. Después comparé cantidades e importes de los dos lados: la diferencia es 0.":
    "I wrote the 13 procedures that split the original table into 28. Then I compared counts and amounts on both sides: the difference is 0.",
  "La migración": "The migration",
  "El local de un empleado sale de sus ventas, compras y reparaciones":
    "An employee’s store comes from their sales, purchases and repairs",
  "Tomarlo de cualquier operación.": "Taking it from any operation.",
  "En los alquileres, los 25 empleados aparecen en los cinco locales. En el resto, cada uno está siempre en el mismo.":
    "In the rentals, all 25 employees show up in all five stores. Everywhere else, each one is always in the same store.",
  "La carga de empleados": "The employee load",
  "Cada línea de una venta tiene su propio número": "Each line of a sale has its own number",
  "Reconocerla por la venta y el producto.": "Identifying it by sale and product.",
  "Hay 12.826 casos con el mismo producto o repuesto en dos líneas. Juntarlas habría cambiado los datos originales.":
    "In 12,826 cases the same product or part is on two lines. Merging them would have changed the original data.",
  "El detalle de venta": "The sale lines",
  "Cuidar lo nuevo": "Protect what’s new",
  "Hice un trigger que rechaza un alquiler si la bicicleta ya está alquilada en esas fechas.":
    "I wrote a trigger that rejects a rental if the bike is already rented on those dates.",
  "El trigger": "The trigger",
  "Crear el trigger después de migrar": "Creating the trigger after migrating",
  "Crearlo junto con las tablas.": "Creating it along with the tables.",
  "La tabla original ya traía 26.919 pares de alquileres superpuestos. Con el trigger puesto, la migración se habría frenado.":
    "The original table already had 26,919 pairs of overlapping rentals. With the trigger in place, the migration would have stopped.",
  "Revisar todos los alquileres nuevos con una sola consulta":
    "Checking all new rentals with a single query",
  "Recorrerlos de a uno con un cursor.": "Going through them one by one with a cursor.",
  "Funciona igual si se carga uno o si se cargan miles juntos, sin repetir la búsqueda por cada fila.":
    "It works the same for one rental or thousands at once, without repeating the search for each row.",
  Resumir: "Sum up",
  "Diseñé el modelo de BI: siete dimensiones, que son las formas de agrupar, y ocho tablas de hechos, que guardan lo que se mide por mes y por local.":
    "I designed the BI model: seven dimensions, which are the ways to group the data, and eight fact tables, which store what is measured by month and store.",
  "Las dimensiones y los hechos": "The dimensions and facts",
  "Guardar sumas y cantidades": "Storing sums and counts",
  "Guardar el promedio de cada mes.": "Storing each month’s average.",
  "Un promedio de promedios da mal. Con la suma y la cantidad, el promedio sale bien por mes, por trimestre o por año.":
    "An average of averages comes out wrong. With the sum and the count, the average is right by month, quarter or year.",
  "El hecho de alquileres": "The rentals fact table",
  "Separar el total de una venta de su apertura por tipo de producto":
    "Keeping a sale’s total apart from its breakdown by product type",
  "Guardar los dos importes en la misma tabla.": "Storing both amounts in the same table.",
  "Las 43.500 ventas incluyen bicicletas y accesorios. El total se repetiría en cada tipo y se contaría dos veces.":
    "All 43,500 sales include both bikes and accessories. The total would repeat for each type and be counted twice.",
  "Los dos hechos de venta": "The two sales fact tables",
  Mostrar: "Show",
  "Escribí once vistas. Dicen, por ejemplo, cuánto facturó cada local por mes, qué bicicletas se alquilan más o cuánto se atrasan las reparaciones.":
    "I wrote eleven views. They show, for example, each store’s monthly revenue, which bikes are rented the most or how late repairs run.",
  "Las vistas": "The views",
  "Calcular la edad del cliente a la fecha de la venta":
    "Calculating the customer’s age on the date of the sale",
  "Usar la edad que tiene hoy.": "Using their age today.",
  "Así el resultado es el mismo sin importar qué día se consulte.":
    "That way the result is the same no matter which day it’s queried.",
  "La carga de ventas": "The sales load",
  "Calcular los porcentajes sobre el importe": "Calculating percentages on the amount",
  "Calcularlos sobre la cantidad de ventas.": "Calculating them on the number of sales.",
  "Como todas las ventas incluyen los dos tipos de producto, la cantidad daría siempre 50 %.":
    "Since every sale includes both product types, the count would always give 50%.",
  "La vista de porcentajes": "The percentages view",
  "Dejarlo listo para probar": "Make it easy to try",
  "Después de la entrega sumé una base de ejemplo y 33 controles. Se corren con un solo comando, y GitHub los repite con cada cambio.":
    "After turning it in, I added a sample database and 33 checks. They run with a single command, and GitHub repeats them on every change.",
  "La base de ejemplo": "The sample database",
  "Los controles": "The checks",
  "Inventar los datos de ejemplo": "Making up the sample data",
  "Publicar la base original.": "Publishing the original database.",
  "La original es de la cátedra. La de ejemplo tiene las mismas columnas y los mismos tipos de problemas, así cualquiera puede correr el proyecto.":
    "The original belongs to the course. The sample has the same columns and the same kinds of problems, so anyone can run the project.",
  "Modelo relacional": "Relational model",
  "Las tablas principales, de las 28 que tiene. Cada flecha es una clave foránea. Lo diseñamos en equipo.":
    "The main tables, out of 28. Each arrow is a foreign key. We designed it as a team, with names in Spanish.",
  "El diagrama completo": "The full diagram",
  "Tres de las ocho tablas de hechos y las dimensiones por las que se agrupan. Todas comparten el tiempo y el local, así que se pueden comparar entre sí.":
    "Three of the eight fact tables and the dimensions they are grouped by. They all share time and store, so they can be compared with each other.",
  "se hace en": "takes place in",
  "es parte de": "is part of",
  lleva: "includes",
  "es un": "is a",
  "por edad": "by age",
  "por tipo": "by type",
  "por categoría": "by category",
  "por mes": "by month",
  "por local": "by store",
};
