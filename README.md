# Breaking Bad, guía de un fan

Web no oficial sobre *Breaking Bad*: las cinco temporadas, sus personajes, *Better Call Saul* y *El Camino*, con los spoilers cerrados hasta que el lector los abre.

La primera versión fue un trabajo de clase en equipo (1.º de DAW, 2024). Este rediseño conserva su personalidad y rehace la estructura, los textos y el código.

## Diseño

Se mantiene la identidad de la web original: portada amarilla, cabecera negra, títulos verdes, tarjetas grises redondeadas y tipografía Oswald. Cualquier cambio visual debe partir de esa base.

## Técnica

- HTML, CSS y JavaScript (módulos ES), sin dependencias ni compilación.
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
js/vote.js               votos guardados en localStorage
assets/fonts/            Oswald (licencia OFL)
assets/images/           imágenes de la serie, propiedad de sus titulares
```

## Aviso

Proyecto de fan sin ánimo de lucro. *Breaking Bad*, *Better Call Saul* y *El Camino* pertenecen a sus respectivos titulares, que no han participado en esta web ni la respaldan.
