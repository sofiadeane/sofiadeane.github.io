// Gestión de bicicletería: los diagramas salen de los dos scripts que entregamos
// (sql/script_creacion_inicial.sql y sql/script_creacion_BI.sql).
import type { Detail } from "./types";

const code = "https://github.com/sofiadeane/gestion-bicicleteria/blob/6f3a75c";
const migration = (label: string, lines: string) => ({
  label,
  href: `${code}/sql/script_creacion_inicial.sql#${lines}`,
});
const bi = (label: string, lines: string) => ({
  label,
  href: `${code}/sql/script_creacion_BI.sql#${lines}`,
});

export const gestionBicicleteria: Detail = {
  summary: {
    does: "Toma una tabla donde está todo mezclado, la ordena en un modelo relacional y la resume en un modelo de BI que responde once preguntas del negocio.",
    did: "El modelo relacional lo diseñamos en equipo. Hice el análisis de los datos, la migración, el modelo de BI y sus once vistas.",
  },
  journey: {
    title: "De una tabla a una respuesta",
    lead: "Lo que hice en cada momento, y el porqué de cada decisión.",
    steps: [
      {
        title: "Mirar los datos",
        did: "Antes de migrar, comprobé con consultas qué datos se repiten, cuáles se contradicen y cuáles sirven como clave. Encontré nueve tipos de inconsistencias.",
        evidence: [
          { label: "Las consultas", href: `${code}/sql/verificacion_maestra.sql` },
          {
            label: "Las inconsistencias",
            href: `${code}/docs/estrategia.md#8-inconsistencias-encontradas-y-tratamiento`,
          },
        ],
        decisions: [
          {
            title: "No confiar en el DNI para reconocer a un cliente",
            instead: "Usar el DNI como clave única.",
            why: "Hay 126 DNI que son de dos personas distintas. Con el nombre, el apellido y la fecha de nacimiento, cada una queda separada.",
            evidence: migration("La clave del cliente", "L138-L152"),
          },
        ],
        spot: { sheet: "clases", name: "CLIENTE" },
      },
      {
        title: "Migrar",
        did: "Hice los 13 procedimientos que reparten la tabla original en 28. Después comparé cantidades e importes de los dos lados: la diferencia es 0.",
        evidence: [migration("La migración", "L533-L897")],
        decisions: [
          {
            title: "El local de un empleado sale de sus ventas, compras y reparaciones",
            instead: "Tomarlo de cualquier operación.",
            why: "En los alquileres, los 25 empleados aparecen en los cinco locales. En el resto, cada uno está siempre en el mismo.",
            evidence: migration("La carga de empleados", "L598-L619"),
          },
          {
            title: "Cada línea de una venta tiene su propio número",
            instead: "Reconocerla por la venta y el producto.",
            why: "Hay 12.826 casos con el mismo producto o repuesto en dos líneas. Juntarlas habría cambiado los datos originales.",
            evidence: migration("El detalle de venta", "L373-L386"),
          },
        ],
        spot: { sheet: "clases", name: "DETALLE_VENTA" },
      },
      {
        title: "Cuidar lo nuevo",
        did: "Hice un trigger que rechaza un alquiler si la bicicleta ya está alquilada en esas fechas.",
        evidence: [migration("El trigger", "L899-L939")],
        decisions: [
          {
            title: "Crear el trigger después de migrar",
            instead: "Crearlo junto con las tablas.",
            why: "La tabla original ya traía 26.919 pares de alquileres superpuestos. Con el trigger puesto, la migración se habría frenado.",
          },
          {
            title: "Revisar todos los alquileres nuevos con una sola consulta",
            instead: "Recorrerlos de a uno con un cursor.",
            why: "Funciona igual si se carga uno o si se cargan miles juntos, sin repetir la búsqueda por cada fila.",
          },
        ],
        spot: { sheet: "clases", name: "ALQUILER" },
      },
      {
        title: "Resumir",
        did: "Diseñé el modelo de BI: siete dimensiones, que son las formas de agrupar, y ocho tablas de hechos, que guardan lo que se mide por mes y por local.",
        evidence: [bi("Las dimensiones y los hechos", "L78-L253")],
        decisions: [
          {
            title: "Guardar sumas y cantidades",
            instead: "Guardar el promedio de cada mes.",
            why: "Un promedio de promedios da mal. Con la suma y la cantidad, el promedio sale bien por mes, por trimestre o por año.",
            evidence: bi("El hecho de alquileres", "L202-L214"),
          },
          {
            title: "Separar el total de una venta de su apertura por tipo de producto",
            instead: "Guardar los dos importes en la misma tabla.",
            why: "Las 43.500 ventas incluyen bicicletas y accesorios. El total se repetiría en cada tipo y se contaría dos veces.",
            evidence: bi("Los dos hechos de venta", "L150-L175"),
          },
        ],
        spot: { sheet: "despliegue", name: "BI_Hecho_Alquiler" },
      },
      {
        title: "Mostrar",
        did: "Escribí once vistas. Dicen, por ejemplo, cuánto facturó cada local por mes, qué bicicletas se alquilan más o cuánto se atrasan las reparaciones.",
        evidence: [bi("Las vistas", "L483-L627")],
        decisions: [
          {
            title: "Calcular la edad del cliente a la fecha de la venta",
            instead: "Usar la edad que tiene hoy.",
            why: "Así el resultado es el mismo sin importar qué día se consulte.",
            evidence: bi("La carga de ventas", "L320-L358"),
          },
          {
            title: "Calcular los porcentajes sobre el importe",
            instead: "Calcularlos sobre la cantidad de ventas.",
            why: "Como todas las ventas incluyen los dos tipos de producto, la cantidad daría siempre 50 %.",
            evidence: bi("La vista de porcentajes", "L508-L520"),
          },
        ],
        image: {
          file: "gestion-bicicleteria-vista.png",
          alt: "Una consulta en SQL que numera las categorías de cada año según sus alquileres. Debajo, el resultado de 2025: Gravel 6654, Electrica 6266, Urbana/Paseo 5248, Infantil 2315 y MTB 2031.",
          caption: "Una de las once vistas: las categorías más alquiladas de cada año.",
        },
      },
      {
        title: "Dejarlo listo para probar",
        did: "Después de la entrega sumé una base de ejemplo y 33 controles. Se corren con un solo comando, y GitHub los repite con cada cambio.",
        evidence: [
          { label: "La base de ejemplo", href: `${code}/ejemplo/maestra_de_ejemplo.sql` },
          { label: "Los controles", href: `${code}/tests/pruebas.sql` },
        ],
        decisions: [
          {
            title: "Inventar los datos de ejemplo",
            instead: "Publicar la base original.",
            why: "La original es de la cátedra. La de ejemplo tiene las mismas columnas y los mismos tipos de problemas, así cualquiera puede correr el proyecto.",
          },
        ],
      },
    ],
  },
  classes: {
    title: "Modelo relacional",
    lead: "Las tablas principales, de las 28 que tiene. Cada flecha es una clave foránea. Lo diseñamos en equipo.",
    source: { label: "El diagrama completo", href: `${code}/docs/der_relacional.jpg` },
    drawing: {
      isCode: true,
      columns: [
        [
          {
            id: "cliente",
            name: "CLIENTE",
            fields: ["id_cliente", "dni, nombre, apellido", "fecha_nacimiento"],
          },
        ],
        [
          {
            id: "reparacion",
            name: "REPARACION",
            fields: [
              "nro_reparacion",
              "fecha_ingreso",
              "fecha_entrega_estimada",
              "fecha_entrega_real",
              "precio_total",
            ],
          },
          { id: "venta", name: "VENTA", fields: ["nro_venta", "fecha_hora", "total"] },
          {
            id: "alquiler",
            name: "ALQUILER",
            fields: [
              "nro_alquiler",
              "fecha_inicio",
              "fecha_fin_pactada",
              "fecha_devolucion_real",
              "importe_total",
            ],
          },
        ],
        [
          {
            id: "detalle_reparacion",
            name: "DETALLE_REPARACION",
            fields: ["id_detalle_reparacion", "cantidad", "subtotal"],
          },
          {
            id: "detalle_venta",
            name: "DETALLE_VENTA",
            fields: ["id_detalle_venta", "cantidad", "precio_unitario", "subtotal"],
          },
          {
            id: "bici_alquiler",
            name: "BICICLETA_ALQUILER",
            fields: ["nro_serie", "precio_hora", "precio_dia"],
          },
        ],
        [
          { id: "repuesto", name: "REPUESTO", fields: ["id_repuesto", "codigo", "precio"] },
          {
            id: "producto",
            name: "PRODUCTO",
            fields: ["id_producto", "codigo", "nombre", "precio_venta"],
          },
          {
            id: "modelo",
            name: "MODELO_BICICLETA",
            fields: ["id_modelo", "nombre", "rodado, cuadro, color"],
          },
        ],
        [
          { id: "local", name: "LOCAL", fields: ["id_local", "nombre", "id_localidad"] },
          { id: "accesorio", name: "ACCESORIO", fields: ["id_producto", "talle", "color"] },
          { id: "bici_venta", name: "BICICLETA_VENTA", fields: ["id_producto", "meses_garantia"] },
        ],
      ],
      arrows: [
        { from: "reparacion", to: "cliente", label: "es de", many: ["*", "1"] },
        { from: "venta", to: "cliente", label: "es de", many: ["*", "1"] },
        { from: "alquiler", to: "cliente", label: "es de", many: ["*", "1"] },
        { from: "venta", to: "local", label: "se hace en", many: ["*", "1"] },
        { from: "reparacion", to: "local", label: "se hace en", many: ["*", "1"] },
        { from: "bici_alquiler", to: "local", label: "está en", many: ["*", "1"] },
        { from: "detalle_reparacion", to: "reparacion", label: "es parte de", many: ["1..*", "1"] },
        { from: "detalle_venta", to: "venta", label: "es parte de", many: ["1..*", "1"] },
        { from: "alquiler", to: "bici_alquiler", label: "usa", many: ["*", "1"] },
        { from: "detalle_reparacion", to: "repuesto", label: "lleva", many: ["*", "1"] },
        { from: "detalle_venta", to: "producto", label: "lleva", many: ["*", "1"] },
        { from: "bici_alquiler", to: "modelo", label: "es un", many: ["*", "1"] },
        { from: "accesorio", to: "producto", label: "es un", many: ["0..1", "1"] },
        { from: "bici_venta", to: "producto", label: "es un", many: ["0..1", "1"] },
        { from: "bici_venta", to: "modelo", label: "es un", many: ["*", "1"] },
      ],
    },
  },
  deployment: {
    title: "Modelo de BI",
    lead: "Tres de las ocho tablas de hechos y las dimensiones por las que se agrupan. Todas comparten el tiempo y el local, así que se pueden comparar entre sí.",
    source: {
      label: "El diagrama completo",
      href: `${code}/docs/estrategia.md#19-diagrama-der-del-modelo-de-bi`,
    },
    drawing: {
      isCode: true,
      columns: [
        [
          { id: "tipo", name: "BI_Dim_Tipo_Producto", fields: ["descripcion"] },
          { id: "tiempo", name: "BI_Dim_Tiempo", fields: ["anio", "trimestre", "mes"] },
        ],
        [
          { id: "venta", name: "BI_Hecho_Venta_Tipo", fields: ["importe", "cant_ventas"] },
          {
            id: "reparacion",
            name: "BI_Hecho_Reparacion",
            fields: ["importe_total", "total_dias_desvio", "cant_reparaciones"],
          },
          {
            id: "alquiler",
            name: "BI_Hecho_Alquiler",
            fields: ["importe_total", "total_horas", "cant_alquileres"],
          },
        ],
        [
          {
            id: "rango",
            name: "BI_Dim_Rango_Etario",
            fields: ["descripcion", "edad_min", "edad_max"],
          },
          { id: "local", name: "BI_Dim_Local", fields: ["nombre", "localidad", "provincia"] },
          { id: "categoria", name: "BI_Dim_Categoria_Bicicleta", fields: ["descripcion"] },
        ],
      ],
      arrows: [
        { from: "venta", to: "rango", label: "por edad", many: ["*", "1"] },
        { from: "venta", to: "tipo", label: "por tipo", many: ["*", "1"] },
        { from: "alquiler", to: "categoria", label: "por categoría", many: ["*", "1"] },
        { from: "venta", to: "tiempo", label: "por mes", many: ["*", "1"] },
        { from: "alquiler", to: "tiempo", label: "por mes", many: ["*", "1"] },
        { from: "reparacion", to: "tiempo", label: "por mes", many: ["*", "1"] },
        { from: "venta", to: "local", label: "por local", many: ["*", "1"] },
        { from: "alquiler", to: "local", label: "por local", many: ["*", "1"] },
        { from: "reparacion", to: "local", label: "por local", many: ["*", "1"] },
      ],
    },
  },
};
