# Gorilón, la mascota de Gorilón Fit (diseño aprobado)

Personaje 2D original, dibujado por código como vector.

- `gorila-hoja.png`: vista general de las poses.
- `poses/`: cada pose en SVG y PNG transparente, y el curl animado en GIF.
- `fuente/rig.js`: el personaje articulado (colores, expresiones y poses).
- `fuente/render.js`: vuelve a generar las imágenes en `fuente/out/`. Requiere Node, Playwright y ffmpeg. Ejecutar desde `fuente/` con `node render.js`.

Pendiente: vista de lado, versiones por rango y giro de muñeca en el curl.
