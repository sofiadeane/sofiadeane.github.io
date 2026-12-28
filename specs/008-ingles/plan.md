# Plan · 008 Versión en inglés

## Cómo funciona

1. El español queda donde estaba: en `src/data/` y en los componentes.
2. `src/data/english.ts` es una lista: cada texto en español y su traducción.
3. Cada componente pregunta en qué idioma está la página (`speak(Astro.currentLocale)`) y recibe dos funciones: `t` traduce un texto y `to` arma un enlace en ese idioma.
4. Si a `t` le falta una traducción, corta la construcción con el texto que falta.

Las páginas están en `src/pages/[...lang]/`: el mismo archivo sale una vez sin nada adelante y otra con `/en`.

## Decisiones

| Decisión                        | Por qué                                                                                                    | Qué se descartó                                                                                                   |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| El texto en español es la clave | El código se lee solo. Si se corrige el español, la traducción vieja deja de coincidir y hay que revisarla | Claves inventadas, como `home.title`: obligan a buscar en otro archivo qué dice cada una                          |
| Una lista propia                | Son dos funciones cortas                                                                                   | Una biblioteca de traducción: resuelve plurales y muchos idiomas, que acá no hacen falta                          |
| Una sola página por los dos     | Un cambio de diseño vale para los dos idiomas                                                              | Copiar cada página en una carpeta `en/`                                                                           |
| La misma dirección, con `/en`   | Pasar de un idioma a otro es sumar o sacar `/en`                                                           | Traducir también las direcciones: son dos listas para mantener y los enlaces a cada sección dejarían de coincidir |
| El idioma va en el encabezado   | Es donde se lo busca. Un solo componente, `LanguageLink`, lo pone en todos                                 | Dejarlo en el menú, donde estuvo al principio: ver la spec                                                        |
