# Plan · 001 Primera página

> Estado: **aprobado** por Sofía el 25/12/2026.

Dice **cómo** se construye lo que pide la [spec](spec.md).

## Resumen

Una página HTML generada con Astro. No usa JavaScript en el navegador. Las skins y el pez están en el [plan 002](../002-skins/plan.md). Cada cambio pasa por verificaciones y, si salen bien, GitHub lo publica.

## Herramientas

Versiones consultadas el 25/12/2026.

| Herramienta            | Versión     | Qué resuelve                                               | Qué se descartó                                                                                                                             |
| ---------------------- | ----------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Astro                  | 7.5         | Arma el HTML de cada página antes de publicar              | **HTML a mano:** alcanza hoy, pero repetiría código al sumar páginas. **Vite + React:** en GitHub Pages las rutas internas necesitan trucos |
| TypeScript             | 6.0         | Avisa si falta un dato o está mal escrito                  | **La 7.1, que es la última:** el verificador de Astro todavía no la admite                                                                  |
| Prettier               | 3.10        | Todo el código con el mismo formato                        | **Revisarlo a mano**                                                                                                                        |
| Playwright + axe       | 1.66 / 4.14 | Abre la página en un navegador real y prueba los criterios | **Probar solo a mano:** se olvida                                                                                                           |
| GitHub Actions + Pages | –           | Verifica y publica                                         | **Publicar a mano:** no cumple CA7                                                                                                          |

Todavía **no** entran, porque esta página no los necesita:

- **React:** el dashboard lo iba a sumar y al final no hizo falta. Ver la decisión 9 del [plan 005](../005-dashboard/plan.md).
- **ESLint:** llega con la primera lógica propia. Por ahora alcanza con el verificador de Astro.
- **Tipografías externas:** se eligen en la spec de skins.

## Archivos

```
.github/workflows/publish.yml   verifica y publica
src/
  data/profile.ts               nombre, mensaje, presentación y enlaces
  layouts/BaseLayout.astro      lo común a todas las páginas: idioma, título, vista previa
  pages/index.astro             la primera página
  styles/tokens.css             medidas comunes
  styles/base.css               estilos generales
tests/skins.spec.ts             una prueba por criterio, en cada skin
```

Además, en la raíz va la configuración de cada herramienta.

## Decisiones

1. **El contenido va separado del diseño.** Para cambiar una frase se toca solo `profile.ts`.
2. **Los componentes usan variables, nunca colores directos.** Es la idea de Código a Voluntad, y permite sumar las skins sin rehacer la página.
3. **Aspecto:** un adelanto de la skin moderna, según las [referencias](../../docs/ideas.md#referencias): fondo claro cálido, texto negro, líneas finas y el verde del logo. El verde solo se usa sobre negro o como adorno: como texto sobre fondo claro no se lee.
4. **Se publica exactamente lo que se probó.** Un solo proceso construye, verifica y publica.
5. **El código va en inglés; la documentación y los comentarios, en español.** El código lo puede leer cualquier equipo y las explicaciones quedan claras para Sofía.
6. **La forma decide el orden.** Si la pantalla es vertical, las partes van una debajo de la otra; si es horizontal, el mensaje y el logo van lado a lado. No hay ancho máximo.

## Cómo se comprueba cada criterio

| Criterio                | Cómo                                              |
| ----------------------- | ------------------------------------------------- |
| CA1 Carga sin 404       | A mano, después de publicar                       |
| CA2 Celular             | Prueba automática en 360 × 640 px                 |
| CA3 Teclado             | Prueba automática y una pasada a mano             |
| CA4 Accesibilidad       | axe, automático                                   |
| CA5 Sin JavaScript      | Prueba automática con JavaScript desactivado      |
| CA6 Vista previa        | Prueba automática de los datos y una vista a mano |
| CA7 Se publica solo     | Con el primer cambio después de publicar          |
| CA8 No publica si falla | Con un cambio de prueba que falla a propósito     |
| CA9 Pantalla entera     | Prueba automática en cinco tamaños                |

## Riesgos

| Riesgo                        | Qué hacemos                                       |
| ----------------------------- | ------------------------------------------------- |
| Una versión nueva rompe algo  | Las versiones quedan fijas en `package-lock.json` |
| El correo público recibe spam | Se acepta: ya es público en el perfil de GitHub   |

## Ajustes al construir

- **Las pruebas usan el Chrome ya instalado**, no uno que descarga Playwright. Es un paso menos acá y en GitHub.
- **Avisos de seguridad:** `npm audit` marca 5 (2 altos) en `svgo`, que Astro trae para optimizar imágenes SVG, y en piezas que `svgo` usa. No llegan a la página publicada y solo procesarían archivos propios. La corrección que propone npm es volver a Astro 5. Se espera la actualización de Astro.

## Requiere permiso de Sofía

- Crear el repositorio **público** `sofiadeane.github.io` en su cuenta.
- Hacer los commits y subirlos.
- Elegir GitHub Actions como fuente de Pages.
