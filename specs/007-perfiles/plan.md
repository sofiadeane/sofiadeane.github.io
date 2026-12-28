# Plan · 007 Proyectos por área

Dice **cómo** se construye lo que pide la [spec](spec.md). No suma herramientas.

## Archivos

```
src/
  data/areas.ts                         nuevo: las tres áreas, su texto y el orden de los proyectos
  data/projects.ts, data/about.ts       cada contribución, trabajo y estudio dice a qué áreas suma
  components/AreaNav.astro              nuevo: los enlaces a cada área
  components/Contributions.astro        sale de ProjectStory: una lista de contribuciones
  components/Studies.astro              sale de "Sobre mí": una lista de estudios o trabajos
  pages/[skin]/proyectos/[...area].astro  la página de proyectos, que ahora también arma las áreas
tests/areas.spec.ts                     nuevo: los criterios de esta spec
```

## Decisiones

1. **Una sola página para todo.** `[...area]` le dice a Astro que esa parte de la dirección puede faltar: sin área son todos los proyectos. La alternativa era otra página casi igual, y cada arreglo habría que hacerlo dos veces.
2. **Las áreas se marcan en cada contribución.** Con `areas: ["datos"]` alcanza para que aparezca y para que el proyecto suba. Nadie ordena listas a mano.
3. **No se esconde nada.** Los demás proyectos y contribuciones siguen en la página, más abajo o plegados.
