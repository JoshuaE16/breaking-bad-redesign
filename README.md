# Breaking Bad, guía de un fan

Web no oficial sobre *Breaking Bad*: las cinco temporadas, sus personajes, *Better Call Saul* y *El Camino*, con los spoilers cerrados hasta que el lector los abre.

**[Ver la web](https://joshuae16.github.io/breaking-bad-redesign/)**

[![Portada de la web: Walter White sobre fondo amarillo](docs/portada.jpg)](https://joshuae16.github.io/breaking-bad-redesign/)

| Temporadas | Reparto |
| --- | --- |
| ![Ficha de la temporada 3 con su resumen y su tráiler](docs/temporadas.jpg) | ![Reparto con filtros por familia, socios y rivales](docs/reparto.jpg) |

> **In English:** an unofficial *Breaking Bad* fan site covering the five seasons, the characters, *Better Call Saul* and *El Camino*, with spoilers hidden until you open them. It began as a team assignment in 2024; this redesign rebuilds the structure, copy and code in plain HTML, CSS and JavaScript, with no dependencies. The site is in Spanish.

La primera versión fue un trabajo de clase en equipo (1.º de DAW, 2024). Este rediseño conserva su personalidad y rehace la estructura, los textos y el código.

## Diseño

Se mantiene la identidad de la web original: portada amarilla, cabecera negra, títulos verdes, tarjetas grises redondeadas y tipografía Oswald. Cualquier cambio visual debe partir de esa base.

## Técnica

- HTML, CSS y JavaScript (módulos ES), sin dependencias ni compilación.
- Movimiento sin librerías: animaciones CSS ligadas al scroll, View Transitions y Web Animations. Si el navegador no admite alguna, se ve el estado final.
- Las temporadas avanzan con el scroll en pantallas grandes y son un carrusel táctil en el resto.
- Funciona sin JavaScript: los tráilers son enlaces, el reparto se ve completo y los spoilers usan `<details>`.
- YouTube no se carga hasta que se abre un tráiler.
- Adaptada a móvil, navegable con teclado y respeta `prefers-reduced-motion`.

## Verla en local

```bash
python3 -m http.server 8000
```

Y abre <http://localhost:8000>. Hace falta un servidor porque los módulos ES no se cargan desde `file://`.

## Estructura

```
index.html
css/styles.css
js/main.js               arranque
js/trailers.js           reproductor bajo demanda
js/character-filter.js   filtro de personajes
js/season-scroller.js    temporadas en horizontal, ligadas al scroll
js/section-spy.js        sección activa en el menú
js/smoke.js              humo de la portada (canvas)
js/tilt.js               inclinación de retratos y portada
js/utils.js              funciones compartidas
js/vote.js               votos guardados en localStorage
assets/fonts/            Oswald (licencia OFL)
assets/images/           imágenes de la serie, propiedad de sus titulares
```

## Aviso

Proyecto de fan sin ánimo de lucro. *Breaking Bad*, *Better Call Saul* y *El Camino* pertenecen a sus respectivos titulares, que no han participado en esta web ni la respaldan.
