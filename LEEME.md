# YO AMO EDITAR 1.11.2

Herramientas gratis en el navegador para **PDF, imágenes y audio**, con un **Editor PDF avanzado integrado** (procedente de FOTOPEA). Todo se procesa en tu equipo. Antes se llamaba YO AMO EL PEDEFE.

**Web publicada:** https://amlapasion.github.io/yoamoeditar/ (repositorio `amlapasion/yoamoeditar`).

## Cómo usarlo
- **En tu ordenador:** abre `index.html` desde esta carpeta (no copies el HTML suelto: necesita `editor/` y `vendor/`).
- **En Internet:** sube la carpeta completa a un alojamiento estático (Netlify Drop, GitHub Pages…).
- **Funciona sin conexión:** el Editor PDF y todo lo que usa pdf-lib o JSZip.
- **Necesitan Internet:**
  - Las herramientas clásicas que usan PDF.js 3 desde CDN (igual que antes).
  - El OCR, la primera vez que se usa cada idioma.

## Estructura
```
index.html            Web principal (herramientas clásicas + acceso al editor)
editor/core.js        Núcleo del editor (espacio de nombres FP, aislado del resto de la web)
editor/pdf-editor.js  Interfaz del Editor PDF avanzado
editor/pdf-ops.js     Exportación, conversión, páginas, compresión, OCR, imágenes
editor/pdfcrypt.js    Cifrado AES-256 / descifrado RC4-AES
editor/tiff.js        Lectura de TIFF para convertir imágenes a PDF
editor/editor.css     Estilos del editor (todos bajo .fp, con la identidad visual de la web)
vendor/pdf-lib.min.js, vendor/jszip.min.js   Usados por toda la web (misma versión que antes, ahora locales)
vendor/pdfjs/         PDF.js 6.2 del editor, con globales renombrados (FPpdfjsLib) para no chocar con el PDF.js 3 de la web
```
- **Carga del editor:** solo se carga al abrir «Editor PDF avanzado», en la categoría «Editar y organizar PDF», o al entrar en `#editor`.
- **Navegación:** el botón «Herramientas», «Volver» y el botón atrás del móvil vuelven al inicio.
- **Al volver al editor:** el documento abierto sigue ahí.

## Editor PDF avanzado: herramientas
- **Visor:** miniaturas, zoom, ajustar a página o ancho, búsqueda (también en texto OCR) y pantalla completa.
- **Texto y objetos:**
  - Texto añadido con fuente, tamaño, color, negrita, cursiva, subrayado y alineación.
  - Sustitución visual del texto existente.
- **Imágenes:** añadir, recortar, girar o sustituir. Las imágenes originales del PDF se pueden extraer, sustituir o eliminar realmente.
- **Formas y anotaciones:**
  - Rectángulos, elipses, líneas, flechas y mano alzada.
  - Corrector blanco, resaltado, subrayado y tachado.
  - Notas adhesivas reales y enlaces.
- **Sellos:** marca de agua, numeración, encabezado y pie.
- **Firma visual:** dibujada, escrita o importada.
- **Formularios:** rellenar campos existentes y crear campos AcroForm nuevos (texto, casilla, opción y lista).
- **Páginas:**
  - Añadir en blanco, eliminar, duplicar, reordenar arrastrando, extraer, dividir y combinar.
  - Insertar desde otro PDF, rotar, cambiar el tamaño, recortar márgenes y detectar páginas en blanco.
- **Conversión:**
  - PDF a JPG, PNG o WEBP (también en ZIP).
  - Imágenes y TXT a PDF.
  - Exportar la página actual como PNG.
- **Optimización:** compresión con tres métodos, metadatos (ver, editar o eliminar), aplanado y reparación.
- **Seguridad:** contraseña y permisos con AES-256, y apertura de PDF cifrados.
- **Extracción y OCR:** extracción de texto e imágenes, y OCR multidioma con capa de texto invisible.
- **Proyectos y almacenamiento:**
  - Proyectos editables `.editar`. También abre los `.pedefe` de versiones anteriores y los `.fpdf` que creaba FOTOPEA.
  - Historial de deshacer y rehacer, autoguardado y recientes guardados solo en este navegador.

## Trabajar con agentes de IA
- **`AGENTS.md`:** instrucciones del proyecto para los agentes. Codex (ChatGPT) lo lee automáticamente.
- **`CLAUDE.md`:** puente para Claude Code; importa `AGENTS.md`, así que las reglas están en un solo sitio.
- Si cambias una regla (versionado, estructura, pruebas), edítala en `AGENTS.md`.

## Diferencias con la versión de FOTOPEA
- **Navegación:** la marca de FOTOPEA se sustituye por el botón «Herramientas».
- **«Abrir en el editor de imágenes»:** pasa a ser «Exportar página actual como imagen PNG», para no depender de FOTOPEA.
- **Datos locales:** se guardan en la base `pedefe-editor` de este navegador, separada de FOTOPEA.

## Novedades 1.10.0
- **App instalable (PWA):** `manifest.webmanifest`, `sw.js` e `icons/`. Funciona sin conexión tras la primera visita. Requiere servir la carpeta por **https** (p. ej. GitHub Pages, Netlify); desde un archivo local (`file://`) el navegador no permite instalar. Al publicar cambios, sube `VERSION` en `sw.js`.
- **OCR (`lib/ocr-engine.js`):** modelos de idioma «best», corrección de sombras/contraste, enderezado (±15°), giro automático 90/180/270°, modo «Máxima precisión». Lo usan OCR PDF, OCR de imágenes, Escanear con cámara y el editor.
- **Escanear con cámara (OCR):** herramienta nueva (cámara en directo o cámara del sistema; requiere https en el móvil).
- **Editor en móvil:** gestos táctiles (arrastrar, pellizcar para zoom, editar texto al tocar), cabecera oculta, controles más grandes y paneles con botones.

## Cambios 1.10.1 (móvil)
- Editor: el selector de archivos ya no descarta la elección si el móvil tarda; los menús (y submenús) responden al toque, también en iPhone/iPad.
- OCR: línea de carga con fases, porcentaje y segundos; tiempos máximos con alternativa a los modelos estándar; menos memoria con fotos grandes (límite ~2600 px de lado largo en móvil).
- Avisos visibles de errores inesperados (útil en móvil, sin consola).
- `sw.js` (VERSION 1.10.1): las librerías de CDN se guardan siempre en modo CORS.

## Cambios 1.10.2 (revisión general)
- **Portada más compacta:** el bloque del Editor PDF avanzado es más pequeño y horizontal, y las tarjetas de herramientas ocupan menos.
- **Editor en el móvil:**
  - Un único botón «☰ Menú» con todos los menús, y «Guardar» siempre visible.
  - Los botones de miniaturas y propiedades están al principio de la barra; los paneles tienen botón de cerrar y se cierran al elegir una miniatura.
  - En «Organizar páginas» hay botones «Antes» y «Después» para mover páginas sin arrastrar.
  - Al añadir texto se abre el teclado en iPhone/iPad.
  - Los proyectos `.pedefe` se pueden elegir en el selector de iPhone/Android.
  - Las páginas ya no salen en blanco al hacer mucho zoom (límite de memoria de los lienzos en iPhone).
- **Correcciones del editor:** la barra de opciones y el contador de elementos se actualizan al crear, borrar o deshacer; las imágenes se colocan dentro de la página; la pantalla completa avisa si el navegador no la permite.
- **Velocidad:** las miniaturas se guardan en caché; el autoguardado y los proyectos no recomprimen el PDF ni las imágenes.
- **Dividir PDF:** propone intervalos según las páginas del documento.
- **Pruebas:** `tests/crear-pdf-prueba.js` genera un PDF de prueba en `tests/out/` (con Node: `node tests/crear-pdf-prueba.js`).

## Cambios 1.10.3
- **Herramientas más compactas por dentro:** zona de arrastre, opciones, botones, lista de archivos y miniaturas de páginas ocupan menos espacio.
- En el móvil, las casillas de opciones quedan alineadas con su texto.
- Corregido un aviso de error que podía salir al cambiar muy rápido de herramienta.

## Cambios 1.11.0
- **Nuevo nombre:** YO AMO EDITAR.
- **Portada en tres zonas:** PDF, Imágenes y Audio (se recuerda la última elegida). El buscador busca en todas.
- **Editor PDF avanzado:** ya no está en la portada; se abre con el botón «🛠️ Editor PDF» de la cabecera (y desde el buscador).
- **Imágenes (nuevas):** redimensionar, comprimir (conserva el original si no se reduce), recortar a proporción o por bordes, girar y voltear, ajustar color (brillo, contraste, saturación, gris, blanco y negro, sepia, negativo) y marca de agua. Junto con el conversor de imágenes y el OCR de fotos.
- **Audio (nuevas):** grabadora de voz (micrófono; necesita https o la app instalada), recortar con fundidos, unir varios audios, volumen y normalizar, velocidad e invertir. Las salidas son WAV o FLAC (no se crea MP3/AAC: exigiría codificadores externos).
- **Resultados:** miniatura de las imágenes y reproductor para escuchar los audios antes de descargarlos.

## Cambios 1.11.1
- **Proyectos del editor:** se guardan como `.editar`. Los `.pedefe` antiguos se siguen abriendo.
- **Nombres:** la carpeta del proyecto pasa a ser `yo-amo-editar` y el repositorio `amlapasion/yoamoeditar`. Los datos guardados en el navegador (autoguardado y ajustes del editor) se conservan.

## Cambios 1.11.2
- **Editor PDF avanzado:** aparece solo en la zona 📄 PDF, destacado al principio de «Editar y organizar PDF». Ya no está en la cabecera.
- **Icono nuevo:** el corazón con la palabra «EDITAR» (antes ponía «PDF»).

