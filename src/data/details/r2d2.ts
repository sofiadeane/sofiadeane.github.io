// R2D2: los diagramas salen del código que entregamos (cambio cf1634b), no de lo que se
// corrigió después de la entrega.
import type { Detail } from "./types";

const code = "https://github.com/sofiadeane/tp-2026-1c-R2D2";
const commit = (id: string) => ({ label: `Cambio ${id}`, href: `${code}/commit/${id}` });
const delivered = { label: "El código que entregamos", href: `${code}/tree/cf1634b` };

export const r2d2: Detail = {
  summary: {
    does: "Decide qué proceso usa el procesador, le da un lugar en la memoria y lo hace esperar cuando lo que necesita está ocupado.",
    did: "Trabajé en la memoria y la planificación, en equipo. Hice la memoria repartida entre varios programas, la compactación que junta los huecos libres y las colas de los procesos que esperan.",
  },
  journey: {
    title: "Un proceso pide lugar en la memoria",
    lead: "Lo que hice en cada momento, y las decisiones que tomé.",
    steps: [
      {
        title: "Guardar",
        did: "Hice los bancos de memoria, que son programas aparte, y la parte del kernel que los junta como si fueran una sola memoria.",
        evidence: [commit("3f4b1b9"), commit("08a5f4e")],
        decisions: [
          {
            title: "Cada pedido se parte donde termina un banco",
            instead: "Pedir que los datos entren enteros en uno solo.",
            why: "Una lectura puede empezar en un banco y terminar en otro. Quien la pidió recibe todo junto y no se entera.",
            evidence: commit("08a5f4e"),
          },
          {
            title: "Vigilar la conexión de cada banco sin leer sus datos",
            instead: "Un hilo que leía de la misma conexión.",
            why: "Ese hilo se quedaba con respuestas que esperaba otro, y el sistema se colgaba. Ahora solo mira si el banco sigue ahí.",
            evidence: commit("ed7f4ac"),
          },
        ],
        spot: { sheet: "clases", name: "t_memory_stick_info" },
      },
      {
        title: "Hacer lugar",
        did: "Hice la compactación: cuando hay lugar pero en pedazos, el planificador frena los procesos, la memoria junta los segmentos y todo sigue.",
        evidence: [commit("f503828")],
        decisions: [
          {
            title: "Esperar a los procesadores en un hilo aparte",
            instead: "Esperarlos en el hilo que lee los mensajes de la memoria.",
            why: "Ese hilo es el único que lee las respuestas. Si se frena, un proceso que necesita una no termina nunca, y los dos se esperan para siempre.",
            evidence: commit("df5a746"),
          },
        ],
        spot: { sheet: "clases", name: "t_hueco" },
      },
      {
        title: "Esperar un recurso",
        did: "Hice los mutex y las colas de los procesos que esperan un recurso o un dispositivo.",
        evidence: [commit("60ca498"), commit("1dfd4d8")],
        decisions: [
          {
            title: "Los mutex se crean cuando un proceso los pide",
            instead: "Una lista fija en la configuración.",
            why: "Cada proceso define lo que necesita, sin tocar la configuración del sistema.",
            evidence: commit("876bf68"),
          },
          {
            title: "Soltar el candado antes de devolver la prioridad",
            instead: "Hacer las dos cosas con el candado tomado.",
            why: "Devolver la prioridad pide el mismo candado: el planificador se esperaba a sí mismo y nunca respondía.",
            evidence: commit("ed7f4ac"),
          },
        ],
        spot: { sheet: "clases", name: "t_mutex_simulado" },
      },
      {
        title: "Leer y escribir",
        did: "Conecté la entrada y la salida de texto con la memoria de cada proceso. Antes, lo que se escribía con el teclado no se guardaba y lo que se mostraba no salía de la memoria.",
        evidence: [commit("ed7f4ac")],
        decisions: [],
        spot: { sheet: "clases", name: "t_io_pedido" },
      },
      {
        title: "Poner a prueba",
        did: "Hice un script que compila los programas, los levanta y corre las pruebas de la cátedra.",
        evidence: [commit("20e5693")],
        decisions: [
          {
            title: "Probar los programas juntos",
            instead: "Probar cada uno por separado.",
            why: "Los errores estaban en cómo se hablaban: el procesador y la memoria mandaban los mismos datos con formatos distintos. Aparecieron al día siguiente de tener el script.",
            evidence: commit("2fad80a"),
          },
        ],
        spot: { sheet: "despliegue", name: "kernel_scheduler" },
      },
    ],
  },
  classes: {
    title: "Diagrama de estructuras",
    lead: "C no tiene clases: los datos se agrupan en estructuras. Estas son las principales del planificador y de la memoria. Las hicimos en equipo.",
    source: delivered,
    drawing: {
      isCode: true,
      columns: [
        [
          {
            id: "io",
            name: "t_io_modulo",
            fields: ["nombre", "socket", "cola", "pcb_actual", "semaforo"],
          },
          {
            id: "mutex",
            name: "t_mutex_simulado",
            fields: ["nombre", "libre", "pid_owner", "cola_bloqueados", "prioridad_original_owner"],
          },
        ],
        [
          {
            id: "pedido",
            name: "t_io_pedido",
            fields: ["pcb", "tipo", "param_int", "param_str", "dir_logica"],
          },
          {
            id: "pcb",
            name: "t_pcb",
            fields: ["pid", "estado", "prioridad", "quantum_restante", "motivo_desalojo"],
          },
        ],
        [
          {
            id: "registros",
            name: "t_registros_cpu",
            fields: ["pc", "eax, ebx, ecx, edx", "ax, bx, cx, dx", "si, di"],
          },
          {
            id: "proceso",
            name: "t_proceso_km",
            fields: ["pid", "path", "contexto", "segmentos", "segmentos_suspendidos"],
          },
          {
            id: "suspendido",
            name: "t_segmento_suspendido",
            fields: ["id_segmento", "tamanio", "bloques_swap"],
          },
        ],
        [
          {
            id: "hueco",
            name: "t_hueco",
            fields: ["base", "limite"],
          },
          {
            id: "segmento",
            name: "t_segmento",
            fields: ["id_segmento", "base", "limite"],
          },
          {
            id: "banco",
            name: "t_memory_stick_info",
            fields: ["socket", "tamanio", "dir_inicio", "ip, puerto"],
          },
        ],
      ],
      groups: [
        { name: "Planificador", boxes: ["io", "mutex", "pedido", "pcb"] },
        {
          name: "Memoria",
          boxes: ["registros", "proceso", "suspendido", "hueco", "segmento", "banco"],
        },
      ],
      arrows: [
        { from: "io", to: "pedido", label: "encola", many: ["1", "*"], isPart: true },
        { from: "io", to: "pcb", label: "atiende", many: ["1", "0..1"] },
        { from: "pedido", to: "pcb", label: "es de", many: ["*", "1"] },
        { from: "mutex", to: "pcb", label: "hace esperar", many: ["1", "*"] },
        { from: "pcb", to: "proceso", label: "mismo pid", many: ["1", "1"] },
        { from: "proceso", to: "registros", label: "guarda", many: ["1", "1"], isPart: true },
        { from: "proceso", to: "segmento", label: "ocupa", many: ["1", "*"], isPart: true },
        { from: "proceso", to: "suspendido", label: "en disco", many: ["1", "*"], isPart: true },
        { from: "segmento", to: "hueco", label: "se crea en", many: ["*", "1"] },
        { from: "segmento", to: "banco", label: "está en", many: ["*", "1..*"] },
      ],
    },
  },
  deployment: {
    title: "Diagrama de despliegue",
    lead: "Son seis programas que se hablan por TCP, así que cada uno puede correr en otra computadora. La flecha va del que se conecta al que lo espera.",
    source: delivered,
    drawing: {
      columns: [
        [
          {
            id: "stick",
            name: "memory_stick",
            kind: "programa",
            fields: ["Un banco de memoria", "Uno o varios"],
          },
          {
            id: "cpu",
            name: "cpu",
            kind: "programa",
            fields: ["Ejecuta instrucciones", "Una o varias"],
          },
        ],
        [
          {
            id: "memory",
            name: "kernel_memory",
            kind: "programa",
            fields: ["Reparte la memoria", "Puerto 8000"],
          },
          {
            id: "scheduler",
            name: "kernel_scheduler",
            kind: "programa",
            fields: ["Elige qué proceso corre", "Puerto 7000"],
          },
        ],
        [
          {
            id: "swap",
            name: "swap",
            kind: "programa",
            fields: ["Guarda en un archivo", "los procesos suspendidos"],
          },
          {
            id: "io",
            name: "io",
            kind: "programa",
            fields: ["Un dispositivo", "Uno por cada tipo"],
          },
        ],
      ],
      arrows: [
        {
          from: "io",
          to: "scheduler",
          label: "espera pedidos",
        },
        {
          from: "cpu",
          to: "scheduler",
          label: "pide procesos",
        },
        {
          from: "cpu",
          to: "stick",
          label: "lee y escribe",
        },
        {
          from: "cpu",
          to: "memory",
          label: "pide instrucciones",
        },
        {
          from: "scheduler",
          to: "memory",
          label: "crea y suspende",
        },
        {
          from: "stick",
          to: "memory",
          label: "se suma",
        },
        {
          from: "swap",
          to: "memory",
          label: "se suma",
        },
      ],
    },
  },
};
