# Cerrajería del Automotor García

Página informativa de una sola página, lista para publicar en GitHub Pages (HTML, CSS y JS estáticos, sin compilación).

## Cargar el teléfono

Editá las dos constantes al principio de `js/main.js`:

```js
const TELEFONO_VISIBLE = "291 400-0000";
const TELEFONO_INTERNACIONAL = "5492914000000";
```

Con eso se muestran el número y se activan los botones de llamada y WhatsApp. Mientras estén vacías, la página muestra 000 000-0000.

## Publicar en GitHub Pages

1. Subí el contenido de esta carpeta a un repositorio.
2. En *Settings → Pages*, elegí *Deploy from a branch*, rama `main` y carpeta `/ (root)`.
3. El archivo `.nojekyll` evita que GitHub procese el sitio con Jekyll.
