// Los cambios de changes.json en inglés. Un commit nuevo aparece en español hasta que se
// clasifica; al clasificarlo, su texto se traduce acá. Una prueba avisa si falta alguno.
export const changesEnglish: Record<string, string> = {
  "Actualización de la documentación de la API y del diagrama de clases":
    "Updated the API documentation and the class diagram",
  "El servidor vuelve a arrancar y avisa cada error con el código y mensaje que corresponde":
    "The server starts again and reports each error with the right code and message",
  "Ya se pueden registrar y consultar colaboraciones: estaban programadas pero desconectadas":
    "Collaborations can now be recorded and looked up: they were coded but not connected",
  "Segunda dirección en la API para finalizar un proyecto y dirección del recurso al crear":
    "A second API address to finish a project, and the resource’s address on creation",
  "Se puede consultar si el servidor está funcionando y hace cuánto está encendido":
    "You can check whether the server is running and how long it has been up",
  "Se deja de guardar en el repositorio la configuración personal del editor":
    "The editor’s personal settings are no longer kept in the repository",
  "Al crear un proyecto ya no se acepta un tipo de compromiso o modalidad que no exista":
    "Creating a project no longer accepts a commitment type or work mode that doesn’t exist",
  "Reorganización de cómo se conectan las partes del backend y validaciones reescritas con zod":
    "Reorganized how the backend parts connect and rewrote the validations with zod",
  "Agregar un perfil a un proyecto ya no falla, y el alta de habilidades responde bien":
    "Adding a role to a project no longer fails, and creating skills responds correctly",
  "Primera suite de pruebas automáticas del backend: reglas de negocio y modelos":
    "First automated test suite for the backend: business rules and models",
  "Documentación de la entrega 2 y envío de mails configurable desde un solo lugar":
    "Documentation for the second delivery, and email sending set up in a single place",
  "Editar un perfil de un proyecto sin tocar sus habilidades ya no las borra":
    "Editing a project role without touching its skills no longer deletes them",
  "Pruebas rehechas: cada servicio por separado y la API completa con pedidos reales":
    "Rebuilt tests: each service on its own and the whole API with real requests",
  "El armado del servidor se separó del arranque para poder probarlo":
    "Setting up the server was separated from starting it, so it can be tested",
  "Se puede activar un modo de colores para personas con daltonismo":
    "A color mode for people with color blindness can be turned on",
  "Los listados y las búsquedas de proyectos, colaboradoras y colectivos vienen por páginas":
    "Lists and searches of projects, volunteers and organizations now come in pages",
  "Pruebas de la paginación y ajuste de las que usaban los listados":
    "Tests for the pagination, and adjustments to the ones that used the lists",
  "Se puede ver una portada con cifras reales y las páginas informativas":
    "There’s a home page with real figures, plus the information pages",
  "Se pueden recorrer proyectos, ver su detalle y pedir los que encajan con las propias habilidades":
    "You can browse projects, see their details and ask for the ones that match your skills",
  "Se pueden recorrer colectivos y ver sus proyectos y valoraciones":
    "You can browse organizations and see their projects and ratings",
  "Se puede crear una cuenta de colaboradora o de organización desde la web":
    "You can create a volunteer or organization account from the website",
  "Una colaboradora puede postularse a un proyecto y seguir el estado de cada postulación":
    "A volunteer can apply to a project and follow the status of each application",
  "Se puede ver quién colabora en cada proyecto, dar de baja una colaboración y valorarla":
    "You can see who collaborates on each project, end a collaboration and rate it",
  "Una organización puede publicar, editar y finalizar proyectos, con los perfiles que busca":
    "An organization can publish, edit and finish projects, with the roles it’s looking for",
  "Una organización puede aceptar o rechazar las postulaciones que recibe":
    "An organization can accept or reject the applications it receives",
  "Una organización puede buscar colaboradoras que encajen con lo que necesita":
    "An organization can search for volunteers who match what it needs",
  "Una organización y una colaboradora pueden mandarse mensajes":
    "An organization and a volunteer can message each other",
  "Cada cuenta puede editar su perfil": "Each account can edit its own profile",
  "Cada cuenta tiene un panel de inicio con sus cifras, novedades y notificaciones":
    "Each account has a home panel with its figures, news and notifications",
  "Los proyectos sugeridos ya no incluyen búsquedas cerradas o vencidas":
    "Suggested projects no longer include closed or expired searches",
  "Dar de baja un colectivo o una colaboradora ahora funciona":
    "Removing an organization or a volunteer now works",
  "Se rechazan postulaciones repetidas y datos inválidos con un error claro":
    "Repeated applications and invalid data are rejected with a clear error",
  "Pruebas de los endpoints nuevos y de la pantalla de postulaciones":
    "Tests for the new endpoints and the applications screen",
  "Maqueta inicial, documentación del código, consultas más livianas y despliegue":
    "First mockup, code documentation, lighter queries and deployment",
  "Se puede reportar un problema o una sugerencia sin tener cuenta":
    "You can report a problem or make a suggestion without an account",
  "Un colectivo puede ver los contactos privados de una colaboradora solo si trabajan juntos":
    "An organization can see a volunteer’s private contact details only if they work together",
  "Los listados de proyectos y colaboradoras ahora se pueden buscar y filtrar":
    "Project and volunteer lists can now be searched and filtered",
  "El perfil suma sitio web y las habilidades se eligen con un buscador":
    "Profiles now include a website, and skills are picked with a search box",
  "Denunciar a un colectivo desde la web ahora funciona y avisa si ya lo denunciaste":
    "Reporting an organization from the website now works and tells you if you already did",
  "Al ingresar con otro tipo de cuenta ya no se termina en «No tenés permiso»":
    "Signing in with another type of account no longer ends in “You don’t have permission”",
  "La carga de datos de ejemplo vuelve a andar después de sumar el inicio de sesión":
    "Loading sample data works again after adding sign-in",
  "Las pruebas del backend vuelven a andar con el inicio de sesión; casos nuevos sin permiso":
    "The backend tests work again with sign-in; new cases without permission",
  "Comentarios en el código y limpieza de documentos tras unir ramas":
    "Code comments and document cleanup after merging branches",
  "El equipo administrador puede revisar denuncias y problemas, y dar de baja cuentas":
    "The admin team can review reports and problems, and remove accounts",
  "Se puede subir, cambiar y quitar la foto de perfil o el logo":
    "You can upload, change and remove your profile photo or logo",
  "Rediseño de portada, mensajes, detalle de proyecto, perfiles, paneles y formularios":
    "Redesigned home page, messages, project details, profiles, panels and forms",
  "Pruebas de filtros, problemas reportados, contactos, fotos, bajas y denuncias":
    "Tests for filters, reported problems, contacts, photos, removals and reports",
  "Más datos de ejemplo, nombres de estilos más claros, documentación y dependencias":
    "More sample data, clearer style names, documentation and dependencies",
  "Cargar logros, denunciar y valorar ahora exige iniciar sesión con la cuenta que corresponde":
    "Adding achievements, reporting and rating now require signing in with the right account",
  "Ya no se puede dar de baja una colaboración ajena ni editar o borrar el perfil de otra persona":
    "You can no longer end someone else’s collaboration or edit or delete another person’s profile",
  "Pruebas con inicio de sesión real de prueba y casos de permisos por tipo de cuenta":
    "Tests with real sign-in on test accounts, and permission cases for each type of account",
  "Mensajes y postulaciones dejan de pedir datos que el servidor ya sacaba de la sesión":
    "Messages and applications stop asking for data the server already got from the session",
  "Las ayudas visuales se eligen una por una, suman texto grande y se guardan en la cuenta":
    "Visual aids are chosen one by one, now include large text and are saved to the account",
  "Pruebas de las opciones de accesibilidad y de su guardado":
    "Tests for the accessibility options and for saving them",
  "Arreglo de la carga de datos de ejemplo y cuentas de prueba para trabajar en local":
    "Fixed loading the sample data and the test accounts for working locally",
  "Gráficos más altos y centrados, pantalla de carga con la marca y tablas más prolijas":
    "Taller, centered charts, a loading screen with the brand and tidier tables",
  "Tema con la marca para la pantalla de ingreso y servicio de ingreso en local":
    "Branded theme for the sign-in screen, and the sign-in service running locally",
  "El servidor recorta y achica las fotos (hasta 10 MB) y se ven también en los mensajes":
    "The server crops and shrinks photos (up to 10 MB), and they also show in messages",
  "Al ingresar se vuelve a la pantalla que se había pedido, y se puede reintentar si falla":
    "After signing in you return to the screen you asked for, and you can retry if it fails",
  "Mientras se confirma la sesión se ve el esqueleto de la página":
    "While the session is being confirmed, you see the outline of the page",
  "Pruebas de la compresión de fotos": "Tests for photo compression",
  "Orden del código del front, nombres más claros, comentarios y documentación":
    "Tidier frontend code, clearer names, comments and documentation",
  "Levantar todo el sistema en la computadora con un solo comando":
    "Start the whole system on your computer with a single command",
  "Primer modelo de bienes, categorías y stock, todavía sin uso desde ninguna pantalla o servicio":
    "First model of goods, categories and stock, not yet used by any screen or service",
  "Base del cálculo que propone a qué necesidad asignar cada donación":
    "Groundwork for the calculation that suggests which need each donation should go to",
  "Pruebas de los dos criterios de asignación, las propuestas, el stock y la comparación de textos":
    "Tests for the two matching criteria, the suggestions, the stock and the text comparison",
  "El sistema propone qué donación asignar a cada necesidad, y cada propuesta se aprueba o rechaza":
    "The system suggests which donation to match to each need, and each suggestion is approved or rejected",
  "Tarea nocturna de asignación aún sin activar, controles de datos vacíos y orden del código":
    "Nightly matching job, not active yet, checks for empty data and tidier code",
  "Se puede registrar una donación con su donante, sus bienes y el depósito que la recibe":
    "You can record a donation with its donor, its goods and the warehouse receiving it",
  "La asignación ahora lee las donaciones cargadas, y su dirección dejó de estar duplicada":
    "Matching now reads the donations that were entered, and its address is no longer duplicated",
  "Pruebas de la carga de donaciones: controlador, servicio, guardado y conversión de datos":
    "Tests for entering donations: controller, service, storage and data conversion",
  "Servicios y repositorios reordenados en carpetas":
    "Services and repositories rearranged into folders",
  "Pruebas con los servicios levantados juntos, sumadas al control automático del repositorio":
    "Tests with the services running together, added to the repository’s automatic checks",
  "Configuración para levantar los servicios juntos con un solo comando":
    "Setup to start all the services together with a single command",
  "La asignación suma las necesidades recurrentes de un segundo listado y detalla más su registro":
    "Matching now includes recurring needs from a second list and logs more detail",
  "Un solo listado de necesidades para todo el servicio y repositorios con nombres parejos":
    "A single list of needs for the whole service, and consistent repository names",
  "Pruebas de la renovación de necesidades y de la asignación adaptadas al listado único":
    "Tests for renewing needs and for matching, adapted to the single list",
  "Interfaces para los controladores de asignación y propuestas":
    "Interfaces for the matching and suggestion controllers",
  "Al aprobar una propuesta, el sistema le avisa a logística para que registre la entrega":
    "When a suggestion is approved, the system tells logistics to record the delivery",
  "Ahora también se consultan las donaciones, todas las entidades y una necesidad puntual":
    "You can now also look up donations, all organizations and a specific need",
  "Pruebas del aviso a logística y de las consultas nuevas":
    "Tests for the notice to logistics and the new lookups",
  "Pruebas de la asignación manual, incluido el caso de una necesidad que no existe":
    "Tests for manual matching, including the case of a need that doesn’t exist",
  "Marcar a mano una donación como asignada ahora guarda a qué necesidad va":
    "Marking a donation as matched by hand now records which need it goes to",
  "Una prueba de inactividad de donantes dejó de fallar con el paso de los días":
    "A donor inactivity test stopped failing as days went by",
  "Se quitó el cliente simulado del proveedor externo de rutas y su configuración":
    "Removed the simulated client for the external route provider and its settings",
  "Cambio de nombre de los servicios de asignación y propuestas":
    "Renamed the matching and suggestion services",
  "La regla que detecta personas duplicadas pasó a la clase Persona, con el mismo resultado":
    "The rule that detects duplicate people moved to the Person class, with the same result",
  "Pruebas de la detección de personas duplicadas": "Tests for detecting duplicate people",
  "Si falla otro servicio, la respuesta ya no muestra sus detalles internos":
    "If another service fails, the response no longer shows its internal details",
  "Pruebas del manejo de errores y del reconocimiento de bienes con datos vacíos":
    "Tests for error handling and for recognizing goods with empty data",
  "Cambio de nombre de los servicios de asignación y propuestas, y un dato repetido en el registro":
    "Renamed the matching and suggestion services, and a repeated field in the log",
  "Limpieza de importaciones en pruebas y comentarios de pendientes":
    "Cleaned up imports in tests and to-do comments",
  "El sistema ya no acepta marcar una donación como asignada sin indicar para qué necesidad es":
    "The system no longer lets you mark a donation as matched without saying which need it’s for",
  "Procesar una donación ya no puede cortarse con un error al emitir sus avisos internos":
    "Processing a donation can no longer be cut short by an error when sending its internal notices",
  "Pruebas de las dos correcciones": "Tests for both fixes",
  "Clases de asignación y comparación de textos separadas del framework, sin cambiar qué hacen":
    "Matching and text comparison classes separated from the framework, without changing what they do",
  "Notificaciones ahora rechaza avisos incompletos o con fecha futura y dice qué falta":
    "Notifications now rejects notices that are incomplete or dated in the future, and says what’s missing",
  "Un contacto sin indicar si es el principal ya no hace fallar el envío del aviso":
    "A contact that doesn’t say whether it’s the main one no longer makes the notice fail",
  "Casos de prueba para notificaciones, sus cambios de estado y los medios de contacto":
    "Test cases for notifications, their status changes and the contact methods",
  "Reorganización del código de notificaciones, limpieza y documentación":
    "Reorganized the notifications code, cleanup and documentation",
  "Cada día el sistema da por vencidas las donaciones con bienes vencidos y avisa a administración":
    "Every day the system marks donations with expired goods as expired and notifies the admins",
  "Al dar de baja a una persona ahora también se borran su correo y su teléfono":
    "Removing a person now also deletes their email and phone number",
  "La baja de una persona se comunica a notificaciones por el mismo camino que una actualización":
    "Removing a person is reported to notifications the same way as an update",
  "Pruebas de avisos de logística repetidos y de fallas al comunicarse con otros servicios":
    "Tests for repeated logistics notices and for failures when talking to other services",
  "Cambios de estado separados en métodos, fechas en una sola zona horaria y listas protegidas":
    "Status changes split into methods, dates in a single time zone and protected lists",
  "Donaciones avisa a los otros servicios por una cola de mensajes, ya no llamándolos directo":
    "Donations notifies the other services through a message queue instead of calling them directly",
  "Protecciones ante datos vacíos, borrado de código sin uso y documentación":
    "Safeguards against empty data, removal of unused code and documentation",
  "El sistema pide cada entrega a un proveedor de logística y, si falla, reintenta o prueba con otro":
    "The system requests each delivery from a logistics provider and, if it fails, retries or tries another",
  "Pruebas del pedido a proveedores, también con la cola de mensajes real, y demo en Postman":
    "Tests for requests to providers, also with the real message queue, and a Postman demo",
  "Las pruebas entre servicios se pueden correr contra logística y la cola de mensajes en la nube":
    "The tests between services can run against logistics and the message queue in the cloud",
  "Al buscar donantes por medio de contacto ya no salen los dados de baja ni los anonimizados":
    "Searching donors by contact method no longer returns removed or anonymized ones",
  "La importación de donantes ya no deja datos personales en los registros del servidor":
    "Importing donors no longer leaves personal data in the server logs",
  "Ajuste menor de código y documentación de decisiones":
    "Small code adjustment and documentation of decisions",
  "Donantes, entidades, donaciones y propuestas se guardan en base de datos y no se pierden":
    "Donors, organizations, donations and suggestions are saved in a database and aren’t lost",
  "La importación reconoce mejor a donantes repetidos y no une personas con documentos distintos":
    "The import is better at recognizing repeated donors and doesn’t merge people with different IDs",
  "Ya no se puede borrar una categoría en uso ni cargar una donación sin descripción":
    "You can no longer delete a category in use or enter a donation without a description",
  "Pruebas del guardado de datos contra una base de datos real":
    "Tests for saving data against a real database",
  "Reorganización de necesidades y asignaciones, limpieza de código y documentación":
    "Reorganized needs and matching, code cleanup and documentation",
  "Se pueden subir fotos de los bienes donados y verlas después con un enlace temporal":
    "You can upload photos of the donated goods and view them later with a temporary link",
  "El archivo de donantes ahora se sube y se revisa; antes se indicaba una ruta del servidor":
    "The donor file is now uploaded and checked; before, you had to type a server path",
  "Pruebas de subida de archivos y fotos con el almacenamiento y la base de datos reales":
    "Tests for uploading files and photos with the real storage and database",
  "Configuración del almacenamiento de archivos y documentación":
    "File storage setup and documentation",
  "Quien administra tiene su propia bandeja de notificaciones":
    "Admins have their own notifications inbox",
  "Las pantallas para donar, que eran solo para empresas, ahora también existen para personas":
    "The donation screens, which were only for companies, now exist for individuals too",
  "El registro avisa los errores en español, los resume y muestra en qué paso vas":
    "Sign-up shows errors in Spanish, sums them up and tells you which step you’re on",
  "La lista pública de entidades muestra su misión, cuánto se cubrió y sus pedidos desplegables":
    "The public list of organizations shows their mission, how much was covered and their requests, which unfold",
  "El mapa público y el del seguimiento pasan de un dibujo fijo a un mapa real que se puede mover":
    "The public map and the tracking map go from a fixed drawing to a real map you can move",
  "Las listas de administración se pueden buscar, filtrar y ordenar":
    "Admin lists can be searched, filtered and sorted",
  "En notificaciones se puede buscar, ordenar, agrupar y marcar varias como leídas o no leídas":
    "In notifications you can search, sort, group and mark several as read or unread",
  "Las misiones se recorren en una huerta donde cada planta se toca para ver su detalle":
    "Missions are explored in a vegetable garden where you tap each plant to see its details",
  "Camiones se separa por estado y muestra el viaje, la carga y el chofer de cada uno":
    "Trucks are split by status and show each one’s trip, load and driver",
  "Los filtros y paneles se actualizan sin recargar la página":
    "Filters and panels update without reloading the page",
  "Nuevo estilo de todo el sitio, con la huerta y las abejas, y pantallas rediseñadas":
    "New style for the whole site, with the garden and the bees, and redesigned screens",
  "Pruebas que recorren las pantallas de la persona que dona":
    "Tests that walk through the donor’s screens",
  "Variantes de prueba de la mesa de asignaciones y documentación de la interfaz":
    "Trial versions of the matching desk and interface documentation",
  "Quien dona ve la lista completa de entidades y a cuáles ya les donó":
    "Donors see the full list of organizations and which ones they’ve already donated to",
  "Las pantallas muestran pistas de ayuda, que se cierran y no vuelven a aparecer":
    "Screens show help tips, which you can close and don’t come back",
  "Los avisos de éxito se anuncian a lectores de pantalla y se aceptan más formatos de identificador":
    "Success messages are announced to screen readers, and more ID formats are accepted",
  "Menús con íconos, menú de administración en el celular, abejas animadas y pantallas de carga":
    "Menus with icons, an admin menu on phones, animated bees and loading screens",
  "El listado público de necesidades ahora sale siempre ordenado por descripción":
    "The public list of needs is now always sorted by description",
  "Pruebas de la nueva forma de leer entidades y necesidades":
    "Tests for the new way of reading organizations and needs",
  "Entidades y necesidades públicas se leen con una sola consulta GraphQL en vez de dos pedidos":
    "Public organizations and needs are read with a single GraphQL query instead of two requests",
  "Las entregas confirmadas públicas se buscan y filtran por categoría, organización y fechas":
    "Public confirmed deliveries can be searched and filtered by category, organization and date",
  "Organizaciones públicas: lista alfabética completa, por tipo y con el motivo de cada emergencia":
    "Public organizations: full alphabetical list, by type and with the reason for each emergency",
  'Los filtros más usados quedan a la vista y el resto en "Más filtros", con cuenta y limpiar':
    "The most used filters stay in view and the rest go under “More filters”, with a count and a clear button",
  '"Cómo funciona" se recorre paso a paso con un control deslizante':
    "“How it works” is explored step by step with a slider",
  "Tablas que se pliegan en el celular, tarjetas parejas, menú centrado y retoques de textos":
    "Tables that fold on phones, even cards, a centered menu and small text edits",
  "Pruebas de los filtros, de las organizaciones y de las entregas públicas":
    "Tests for the filters, the organizations and the public deliveries",
  "Documentación de la interfaz y configuración de ejemplo":
    "Interface documentation and sample settings",
  "La organización ve sus necesidades por vencimiento, con lo que viene, y publica con vista previa":
    "Organizations see their needs by due date, with what’s coming, and publish with a preview",
  "Camiones muestra con datos reales el chofer, el viaje, la carga y cuáles esperan en el depósito":
    "Trucks shows, with real data, each one’s driver, trip and load, and which are waiting at the warehouse",
  "Desde Pendientes se resuelven conflictos, solicitudes y donaciones por vencer sin salir":
    "From Pending you can settle conflicts, requests and donations about to expire without leaving",
  "En la lista pública de organizaciones se ven las entregas confirmadas de cada una, con foto":
    "The public list of organizations shows each one’s confirmed deliveries, with photos",
  "Quien dona ve cuánto falta cubrir de cada necesidad, no solo cuánto se pide":
    "Donors see how much of each need is left to cover, not just how much is requested",
  "Si un alta o un descarte es rechazado, se muestra el motivo en vez de una página de error":
    "If creating or discarding something is rejected, you see the reason instead of an error page",
  "El sitio real deja de mostrar pantallas de ejemplo y completa datos que faltaban":
    "The live site no longer shows sample screens and fills in missing data",
  "Inicios en tres columnas, misiones en pestañas, tarjetas nuevas y ventanas emergentes":
    "Three-column home pages, missions in tabs, new cards and pop-up windows",
  "Pruebas de camiones, pendientes, necesidades, organizaciones y rechazos":
    "Tests for trucks, pending items, needs, organizations and rejections",
  "Documentación de los cambios y del catálogo de componentes":
    "Documentation of the changes and the component catalog",
  "Las tarjetas de propuestas quedan alineadas y el motivo de descarte se abre sin otra caja adentro":
    "Suggestion cards are aligned, and the reason for discarding opens without another box inside",
  "La asignación automática no repite propuestas pendientes ni vuelve a ofrecer las descartadas":
    "Automatic matching doesn’t repeat pending suggestions or offer discarded ones again",
  "Pruebas de propuestas repetidas y de descartes vigentes":
    "Tests for repeated suggestions and discards still in force",
  "El total del carrito descuenta un 30 % si la persona es cliente preferencial":
    "The cart total gets a 30% discount if the person is a preferred customer",
  "Tipos de datos, formato del README y archivos del editor ignorados":
    "Data types, README formatting and ignored editor files",
  "Se puede elegir una unidad y un tipo de ejercicio y ver los pasos y un ejemplo resuelto":
    "You can choose a unit and a type of exercise and see the steps and a solved example",
  "Se puede repasar la teoría con tarjetas que corrigen cada respuesta y dan un resultado":
    "You can review theory with flashcards that check each answer and give you a score",
  "Se pueden descargar los apuntes de cada unidad y abrir parciales viejos en PDF":
    "You can download the notes for each unit and open past exams as PDFs",
  "Los exámenes en PDF llevan un título que describe cada uno para lectores de pantalla":
    "PDF exams have a title describing each one for screen readers",
  "Los exámenes viejos pasan de visor dentro de la página a botones que abren el PDF":
    "Past exams go from a viewer inside the page to buttons that open the PDF",
  "Se suman las unidades 6 y 7 y el cuestionario de teoría del primer parcial":
    "Added units 6 and 7 and the theory quiz for the first midterm",
  "Las unidades y los parciales vuelven a cargar: la página los buscaba en carpetas equivocadas":
    "Units and midterms load again: the page was looking for them in the wrong folders",
  "Se puede practicar con un cronómetro de examen que sigue visible al cambiar de sección":
    "You can practice with an exam timer that stays in view when you change sections",
  "El avance y la racha de días quedan guardados en el navegador y se pueden exportar":
    "Your progress and day streak are saved in the browser and can be exported",
  "Se pueden girar y explorar gráficos 3D en ejemplos de las unidades 9 y 10":
    "You can rotate and explore 3D graphs in examples from units 9 and 10",
  "Los cuestionarios guardan notas, dejan releer la pregunta y repasar solo lo pendiente":
    "Quizzes save scores, let you reread the question and review only what’s left",
  "Errores de contenido en unidades y preguntas, y fórmulas largas que se cortaban":
    "Content errors in units and questions, and long formulas that were cut off",
  "Colores por unidad, tarjetas y centrado": "Colors for each unit, cards and centering",
  "Configuración para ver el sitio en la computadora y versión de los estilos":
    "Setup to view the site on your computer, and style versioning",
  "Se suben imágenes para la guía de gráficos 3D": "Uploaded images for the 3D graphs guide",
  "Se puede proponer la solución de una ecuación y comprobar al instante si es correcta":
    "You can suggest the solution to an equation and check instantly whether it’s right",
  "Se pueden mover gráficos en vivo para explorar curvas de nivel, Green, Stokes y Gauss":
    "You can move live graphs to explore level curves, Green, Stokes and Gauss",
  "Se ven las imágenes de la guía de gráficos 3D y las fórmulas no se cortan a la mitad":
    "Images in the 3D graphs guide show up, and formulas aren’t cut in half",
  "Ícono del sitio, colores con más contraste y barra lateral más prolija":
    "Site icon, higher-contrast colors and a tidier sidebar",
  "Se puede seguir una guía paso a paso para encontrar límites de integración":
    "You can follow a step-by-step guide to find the limits of integration",
  "Etiqueta del campo de respuesta de la unidad 1 para lectores de pantalla":
    "Label for the answer field in unit 1, for screen readers",
  "Control de integridad de las librerías externas": "Integrity check for external libraries",
  "El formulario de comentarios apunta a un formulario real en lugar de uno de ejemplo":
    "The feedback form points to a real form instead of a sample one",
  "Las opciones de las preguntas de la guía se pueden elegir con el teclado":
    "The guide’s answer options can be chosen with the keyboard",
  "Los exploradores de Green, Stokes y Gauss muestran el cálculo paso a paso en vivo":
    "The Green, Stokes and Gauss explorers show the calculation step by step, live",
  "Medición de visitas al sitio": "Visit tracking for the site",
  "Licencia, sitio separado en archivos, publicación automática y limpieza de código":
    "License, site split into files, automatic publishing and code cleanup",
  "Se puede recorrer el caso por etapas, con una barra que marca en cuál estás":
    "You can go through the case in stages, with a bar that marks where you are",
  "Se pueden abrir las capturas de los problemas por dispositivo y pasarlas en un visor":
    "You can open the screenshots of the problems by device and flip through them in a viewer",
  "Se pueden filtrar los problemas por categoría y las historias por prioridad y persona":
    "You can filter the problems by category and the stories by priority and persona",
  "Se puede elegir un perfil de usuario y ver su ficha, su recorrido y sus hipótesis":
    "You can choose a user profile and see its details, journey and hypotheses",
  "Se pueden comparar organizaciones: filtrarlas y ver la evidencia de cada criterio":
    "You can compare organizations: filter them and see the evidence for each criterion",
  "La comparación pasa de 5 a 18 organizaciones y se puede filtrar por país":
    "The comparison grows from 5 to 18 organizations and can be filtered by country",
  "Cada perfil suma un mapa de empatía que se explora por partes":
    "Each profile now has an empathy map you can explore piece by piece",
  "Se puede comparar la portada actual con la propuesta moviendo un control":
    "You can compare the current home page with the proposed one by moving a slider",
  "Se puede escribir por correo, copiar la dirección o ir a LinkedIn desde el sitio":
    "You can send an email, copy the address or go to LinkedIn from the site",
  "El caso se divide en un resumen corto y una página con el proceso completo":
    "The case is split into a short summary and a page with the full process",
  "El sitio vuelve a publicarse: una carpeta privada enlazada cortaba la publicación":
    "The site publishes again: a linked private folder was stopping it",
  "En el comparador se recorren las capturas completas y hay botones Hoy y Concepto":
    "The comparison tool lets you scroll the full screenshots and has Today and Concept buttons",
  "Tabla que estiraba la página en el celular, títulos tapados por la barra y número cortado":
    "A table that stretched the page on phones, titles hidden by the bar and a cut-off number",
  "Colores, tarjetas, barra superior y capturas nuevas del comparador":
    "Colors, cards, top bar and new screenshots in the comparison tool",
  "Textos y datos del caso: perfil internacional, entrevista, estado del proyecto y README":
    "Case text and data: international profile, interview, project status and README",
  "Las correlativas se ven en cada materia y, al señalarlas, se resalta cuál es":
    "Each course shows its prerequisites and, when you point at them, highlights which one it is",
  "La tabla del plan usa tarjetas redondeadas, sin bordes, con siglas en lugar de códigos":
    "The curriculum table uses rounded cards, without borders, with short names instead of codes",
  "Pruebas de las correlativas en pantalla y de las siglas de materias":
    "Tests for prerequisites on screen and for the courses’ short names",
  "Piezas de armado de pantalla separadas para poder reutilizarlas":
    "Screen-building pieces separated so they can be reused",
  "Se puede ver qué pide el título intermedio o una certificación y cuánto falta":
    "You can see what the intermediate degree or a certification requires and how much is left",
  "Pruebas de los requisitos de títulos y de los controles nuevos":
    "Tests for the degree requirements and the new controls",
  "Controles reutilizables: botón, selector, ícono y barra de herramientas":
    "Reusable controls: button, picker, icon and toolbar",
  "Se puede descargar el plan de estudios en PDF, imagen o planilla, con vista previa":
    "You can download the curriculum as a PDF, image or spreadsheet, with a preview",
  "Pruebas de la descarga del plan en cada formato":
    "Tests for downloading the curriculum in each format",
  "El cálculo del estado de cada materia pasa a un archivo propio":
    "The calculation of each course’s status moves to its own file",
  "Se puede planificar cuándo cursar cada materia, con avisos de correlativas y de atraso":
    "You can plan when to take each course, with alerts about prerequisites and delays",
  "Pruebas del planificador, sus textos y el guardado en el navegador":
    "Tests for the planner, its texts and saving in the browser",
  "Política de privacidad actualizada y ajustes para guardar el plan por estudiante":
    "Updated privacy policy and adjustments to save the plan for each student",
  "GitHub corre la revisión del código y las pruebas en cada cambio":
    "GitHub runs the code check and the tests on every change",
  "La revisión del código pasa sin errores: se quitaron dos reglas que no aplican a la versión de React":
    "The code check passes without errors: removed two rules that don’t apply to this version of React",
  "Prueba que rechaza una credencial firmada con otra clave":
    "Test that rejects a credential signed with another key",
  "La revisión del código ahora mira todo el backend, y se sacó lo que no se usaba":
    "The code check now covers the whole backend, and what wasn’t used was removed",
  "Un pedido con listas enormes ya no puede agotar la memoria del servidor":
    "A request with huge lists can no longer use up the server’s memory",
  "Un pedido mal armado recibe un error que dice qué dato falla, y ya no una falla del servidor":
    "A badly formed request gets an error saying which field is wrong, no longer a server failure",
  "Pruebas de datos inválidos en todas las rutas que reciben datos":
    "Tests for invalid data on every route that receives data",
  "La librería que conecta el front con el servidor pasa a una versión sin fallas de seguridad":
    "The library that connects the frontend with the server moves to a version without security flaws",
  "Los textos se leen con más contraste y el foco del teclado ya no se pierde al avanzar":
    "Text has more contrast, and keyboard focus is no longer lost when moving forward",
  "Pruebas automáticas de accesibilidad, anchos, enlaces y teclado en cada cambio":
    "Automated tests for accessibility, widths, links and keyboard on every change",

  // Las aclaraciones
  "Después se reemplazó por ayudas que se eligen una por una":
    "Later replaced by aids you choose one by one",
  "Hice la pantalla y la conecté; la mayor parte del servicio ya la había hecho el equipo":
    "I built the screen and connected it; the team had already built most of the service",
  "La hicimos en equipo: yo programé el pedido a proveedores y otra parte del equipo lo conectó":
    "We built it as a team: I coded the request to providers and another part of the team connected it",
  "Funcionaba con datos de ejemplo": "It worked with sample data",
};
