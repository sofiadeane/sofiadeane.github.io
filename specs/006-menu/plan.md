# Plan · 006 Menú

Cómo se construye lo que dice la [spec](spec.md).

## Archivos

```
src/
  data/sections.ts          nuevo: las secciones del menú, con su ícono
  components/Menu.astro     nuevo: la barra, el botón y el lugar que ocupan
  layouts/BaseLayout.astro  suma el menú a todas las páginas que tienen skin
  styles/tokens.css         las medidas del menú y el lugar que deja libre el contenido
  styles/skins/*.css        los colores y las formas del menú en cada skin
  components/PauseButton    se corre a la izquierda del menú
  styles/base.css           el círculo al cambiar de skin
tests/menu.spec.ts          nuevo: los criterios de esta spec
```

## Decisiones

1. **El plegado lo hace `<details>`**, el desplegable propio de HTML, igual que en los proyectos. Funciona con teclado, el lector de pantalla dice si está abierto y no necesita JavaScript.
2. **Hay dos copias del menú y siempre se ve una.** En HTML, un `<details>` arranca abierto o cerrado, sin importar la pantalla. Una copia arranca abierta, para la computadora, y la otra cerrada, para el celular. La que no corresponde se oculta entera, también para el lector de pantalla.
3. **El costado del menú se reserva siempre.** `--space-end` es el margen derecho de todas las secciones. Los fondos llegan igual al borde. Al principio, plegar el menú devolvía ese lugar, pero el texto se reacomodaba y la página parecía desplazarse.
4. **El círculo lo hace el navegador**, con las transiciones entre páginas (`@view-transition`). Cada skin tiene su `view-transition-name`: si la página siguiente tiene el mismo, una se funde con la otra; si tiene otro, entra como un círculo. Son unas líneas de CSS en `base.css`. En un navegador que todavía no lo permite, cambia sin animación.
5. **La varita es un enlace** a la misma página en la skin siguiente, así que funciona sin JavaScript.
6. **Un script chico, dentro de la página, suma dos comodidades:** pliega el menú del celular al tocar "Contacto", y al cambiar de estilo recuerda la sección y deja el menú abierto. No descarga nada y, sin él, todo funciona igual.
7. **Las secciones son datos.** Sumar el dashboard es agregar un elemento a `sections.ts`.

## Qué se descartó

- **Una casilla oculta (`checkbox`) para plegar.** El lector de pantalla anunciaría una casilla, no un menú.
- **Cambiar los estilos sin cambiar de página.** Las portadas de cada skin son distintas, no solo de color: habría que cargar las tres juntas.
- **Abrir y cerrar con JavaScript.** Permitiría recordar el estado, pero la minimalista y la moderna hoy no cargan nada.
- **La barra horizontal abajo en el celular.** Sofía prefirió el botón redondo, que tapa menos.

## Cómo se comprueba

Las pruebas abren todas las páginas en las tres skins, con mouse, con teclado y sin JavaScript. Miden que el menú no se superponga con el contenido ni con el botón de pausa.
