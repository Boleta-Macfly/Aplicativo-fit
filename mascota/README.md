# Mascota: gorila (versión 1)

Personaje 2D original, dibujado por código como vector.

- `gorila-hoja.png`: vista general de las poses.
- `poses/`: cada pose en SVG y PNG transparente, y el curl animado en GIF.
- `fuente/rig.js`: el personaje articulado (colores, expresiones y poses).
- `fuente/render.js`: vuelve a generar las imágenes en `fuente/out/`. Requiere Node, Playwright y ffmpeg. Ejecutar desde `fuente/` con `node render.js`.

Pendiente: vista de lado y de espaldas, versiones por rango, giro de muñeca en el curl y nombre del personaje.
