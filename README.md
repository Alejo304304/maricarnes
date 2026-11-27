# Mari Carnes Frías

Página estática mobile-first en HTML, CSS y JavaScript, sin compilación ni servidor de aplicación. Preparada para GitHub Pages.

## Configuración actual

- WhatsApp: `+57 318 858 4737`, confirmado por el usuario y coincidente con el PDF. El mensaje original se conserva en `config.js`.
- Menú: el PDF original de dos páginas está incluido en `assets/menu.pdf`, sin cambios. El visor utiliza dos imágenes WebP de alta resolución renderizadas desde ese PDF para funcionar sin servicios externos, con controles de zoom y enlace al PDF original. Si cambias el menú, reemplaza el PDF y también las imágenes `menu-pagina-1.webp` y `menu-pagina-2.webp` (o actualiza la lista `paginas` en `config.js`).
- Alternativa Google Drive: si se requiere, comparte el archivo públicamente y agrega su ID a `driveId` en `config.js`. Esta opción tiene prioridad.
- Imágenes: el logo oficial proporcionado por el usuario se conserva en `assets/logo-original.png`. La versión web optimizada es `assets/logo.webp`; `assets/avatar.webp` utiliza la ilustración del mismo logo para el botón de WhatsApp y el favicon. La portada proviene del encabezado del PDF.

## Probar localmente

Abre `index.html` directamente o ejecuta `python -m http.server 8000` desde esta carpeta y visita `http://localhost:8000`. El visor no requiere CDN ni bibliotecas externas.

## Publicar en GitHub Pages

1. Crea un repositorio público, por ejemplo `mari-carnes-frias`, en https://github.com/new.
2. Sube **el contenido** de esta carpeta a la raíz del repositorio, incluido `.nojekyll` si usas Git.
3. En `Settings → Pages`, selecciona `Deploy from a branch`, rama `main` y carpeta `/ (root)`. Guarda.
4. Cuando la web esté publicada, entra a `Settings → Pages → Custom domain` e indica tu dominio. Configura el DNS de acuerdo con el tipo de dominio y las instrucciones de GitHub, y activa `Enforce HTTPS` cuando esté disponible.
5. Verifica el menú y los enlaces en un celular antes de compartir el dominio.

Documentación oficial: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

El repositorio y el dominio todavía no están creados ni configurados. No se requieren tokens o claves privadas en el código.
