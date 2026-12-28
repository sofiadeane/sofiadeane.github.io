# Plan · 004 Sobre mí y contacto

Cómo se construye lo que dice la [spec](spec.md).

## Archivos

```
src/
  data/about.ts                 nuevo: presentación, recorrido y formación
  components/Contact.astro      nuevo: el cierre de todas las páginas
  pages/[skin]/sobre-mi.astro   nuevo: una sola página, que se publica en las tres skins
  pages/*.astro                 las portadas suman el enlace "Más sobre mí" y el contacto
  scripts/dive/route.ts         nuevo: el camino del pez por los espacios vacíos
  scripts/dive/guide.ts         elige el camino según la página y mueve al pez
  styles/skins/*.css            cómo se ven el recorrido y el contacto en cada skin
tests/about.spec.ts             nuevo: los criterios de esta spec
```

## Decisiones

1. **Una sola página para las tres skins.** Es lo que se aprendió con los proyectos: el contenido se escribe una vez y cambia el CSS.
2. **Los datos, aparte del diseño.** Sumar un trabajo o un curso es agregar un elemento a una lista de `about.ts`.
3. **El recorrido es una lista ordenada (`<ol>`) con una línea de tiempo dibujada en CSS.** Reemplaza a los bloques con fechas gigantes, que ocupaban mucho y se leían mal.
4. **El contacto son enlaces.** El correo se abre en el programa de cada persona. No hay formulario ni datos que cuidar.
5. **El contacto va último, después de los botones que cambian la skin.** Es lo que queda a la vista cuando ya no hay más para leer.
6. **El camino del pez sale de medir la página.** `route.ts` mira dónde quedaron los títulos y el agua, pone puntos en los huecos y los une con una curva. Si cambia un texto o el ancho de la ventana, el camino se acomoda solo.

## Qué se descartó

- **Un componente de contacto por skin.** La estructura es la misma: alcanza con el CSS.
- **Ordenar el recorrido con código.** Son cuatro etapas que cambian una vez por año. La prueba avisa si quedan desordenadas.

## Cómo se comprueba

Las pruebas abren la página en las tres skins, de 360 a 2560 px de ancho. Revisan los textos, el orden, los enlaces, el teclado, la accesibilidad y que el pez esté siempre a la vista, casi sin pisar los textos.
