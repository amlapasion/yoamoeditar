# YO AMO EDITAR — guía para agentes de IA

Este archivo es la **fuente única de instrucciones** para cualquier agente que trabaje en el proyecto: **Codex (ChatGPT)** lo lee automáticamente como `AGENTS.md`, y **Claude Code** lo carga a través de `CLAUDE.md`. Si cambias una regla, cámbiala aquí.

Web de herramientas para **PDF, imágenes y audio** al estilo iLovePDF que funciona **solo en el navegador** (antes se llamaba YO AMO EL PEDEFE; carpeta local `yo-amo-editar`, repositorio `amlapasion/yoamoeditar`). Incluye un **Editor PDF avanzado** (estilo Acrobat), procedente de FOTOPEA, que aparece solo en la zona PDF de la portada. No hay servidor, ni build, ni npm: los archivos del usuario nunca salen de su equipo. Es una PWA instalable. Versión actual: **1.11.2**.

El usuario es el dueño (uso personal). Habla español: escribe en español la interfaz, los mensajes, los comentarios del código, los mensajes de commit y el LEEME.

## Cómo ejecutarlo
- Para probarlo basta con abrir `index.html` (`file://`). Así no se registra el service worker y la PWA no se instala.
- Para probar la PWA o la cámara: `python -m http.server 8765` y abrir `http://localhost:8765/`, o publicarlo por https (GitHub Pages, Netlify).
- Rutas por hash: `#editor` (editor PDF), `#ocrcam` (escáner con cámara) y el id de cada herramienta.
- No hay dependencias que instalar. **No ejecutes `npm install` ni añadas `package.json`**, bundlers o frameworks.

## Versionado (obligatorio en cada cambio de la web)
1. Añade una entrada **al principio** de `CHANGELOG` en `index.html` (`['x.y.z', 'descripción']`). `APP_VERSION` y el pie de página salen de ahí.
   - MAYOR = incompatible · MENOR = herramienta o función nueva · PARCHE = corrección.
2. Sube `VERSION` en `sw.js` a la misma versión para renovar la caché offline. Si añades archivos locales, añádelos también a `CORE` en `sw.js`.
3. Actualiza `LEEME.md` (título y novedades) y la «Versión actual» de este archivo.
4. `editor/core.js` tiene su propio `FP.version` (1.8.0, la versión del editor cuando se integró). Es interno del editor y no hace falta tocarlo en cada cambio.

Los cambios que solo tocan documentación para agentes (`AGENTS.md`, `CLAUDE.md`, `docs/`) no cambian la versión de la web.

## Git
- Se trabaja **solo en la rama `main`**: es la única rama, la que se publica en GitHub Pages (https://amlapasion.github.io/yoamoeditar/) y la que usan Codex y Claude Code.
- No se crean ramas por versión: la versión se lleva en `CHANGELOG` (y en `VERSION` de `sw.js`). Cada `git push` a `main` publica la web en unos minutos.
- Haz commit o push **solo si el usuario lo pide**. Nunca reescribas historia publicada (`push --force`, `rebase` de ramas remotas).
- Mensajes de commit en español, breves y descriptivos.

## Reglas del proyecto (no romper)
1. **Sin build ni módulos ES.** Solo scripts clásicos (`<script src>`), para que siga funcionando con `file://`. Nada de `import`/`export`, TypeScript ni JSX.
2. **El editor está aislado del resto de la web:**
   - Su JavaScript vive en el espacio de nombres `window.FP`.
   - Su CSS va entero bajo la clase `.fp` (`editor/editor.css`). Las clases que podían chocar se renombraron a `fp-*`.
   - Usa **PDF.js 6.2 local** (`vendor/pdfjs/`) con los globales renombrados a `FPpdfjsLib` / `FPpdfjsWorker`. Así no choca con el **PDF.js 3.11 de CDN** (`pdfjsLib`) que usan las herramientas clásicas de `index.html`.
   - No mezcles un PDF.js con el otro.
3. **Carga diferida:** el editor (`editor/*.js`) solo se carga al abrir «Editor PDF avanzado» o al entrar en `#editor`.
4. **Funciona sin conexión** con el editor, pdf-lib y JSZip (en `vendor/`). **Necesitan Internet la primera vez:** PDF.js 3 (cdnjs), Tesseract.js 5.1.1 (jsDelivr) y los modelos de idioma del OCR (tessdata).
5. **Funcionalidad real.** Nada de botones simulados. Si algo tiene límites, se dicen en la interfaz.
6. **Independiente de FOTOPEA.** El editor guarda sus proyectos como `.editar` (también abre los `.pedefe` de versiones anteriores y los `.fpdf` de FOTOPEA). Sus datos locales siguen en la base IndexedDB `pedefe-editor` y en claves `pedefe.editor.*` de localStorage: son nombres heredados que no se cambian para no perder el autoguardado ni los ajustes.
7. **Privacidad:** los archivos del usuario no se envían a ningún servidor. No añadas analítica, rastreadores ni llamadas a APIs externas con datos del usuario.
8. **Probar en móvil:** el usuario lo usa en iPhone/iPad y Android (táctil, menús, selector de archivos, cámara). En móvil no hay consola, así que los errores inesperados se muestran como aviso visible.
9. **No edites `vendor/`** (librerías de terceros minificadas) salvo para actualizar una librería a propósito; en ese caso, dilo en el CHANGELOG.

## Estructura
| Ruta | Qué es |
|---|---|
| `index.html` | Toda la web «clásica» en un solo archivo (~160 KB): estilos, la lista de herramientas `T`, `renderTool(id)`, `home()` (zonas `AREAS` PDF/Imágenes/Audio, buscador con `KW`, categorías `CATS`/`CATMAP`), herramientas de imagen (`imgEach`, `encImg`) y de audio (`audEach`, `encWav`, `encFlac`, grabadora `REC`), estado global `S`, firma (`SG`, AutoFirma), cámara (`camStop`), conversores, `CHANGELOG` y registro del service worker |
| `editor/core.js` | Núcleo del editor (`FP`): DOM, modales, menús, IndexedDB, carga diferida |
| `editor/pdf-editor.js` | Interfaz del Editor PDF avanzado (visor, herramientas, gestos táctiles) |
| `editor/pdf-ops.js` | Exportación, conversión, páginas, compresión, OCR e imágenes (pdf-lib) |
| `editor/pdfcrypt.js` | Cifrado AES‑256 y descifrado RC4/AES |
| `editor/tiff.js` | Lectura de TIFF |
| `editor/editor.css` | Estilos del editor, bajo `.fp` |
| `lib/ocr-engine.js` | `window.EditarOCR` (alias antiguo `PedefeOCR`): OCR compartido (Tesseract.js + modelos «best» con alternativa; preprocesado de sombras, contraste y enderezado; modo «Máxima precisión»). Lo usan OCR PDF, OCR de imágenes, la cámara y el editor |
| `sw.js`, `manifest.webmanifest`, `icons/` | PWA: caché primero para `vendor/`, `icons/`, `lib/` y CDN; red primero para lo demás |
| `vendor/` | pdf-lib, JSZip y `pdfjs/` (PDF.js 6.2 del editor, con cmaps, fuentes estándar y wasm) |
| `AGENTS.md` / `CLAUDE.md` | Instrucciones para agentes de IA (este archivo y el puente para Claude Code) |

`index.html` es grande: búscalo por nombre (`const T=`, `const CHANGELOG=`, `const CATMAP=`, `const KW=`, `function renderTool`) en lugar de leerlo entero.

**Añadir una herramienta clásica:** añade una entrada a `T` (`id`, `n` nombre, `i` icono, `d` descripción, `k` tipo, `act`…). Después asígnale una categoría en `CATMAP` (cada categoría de `CATS` pertenece a una zona de `AREAS`) (si falta, la página lanza «Herramienta sin categoría») y unas palabras clave en `KW`. Por último, implementa su caso en `renderTool`/procesado.

## Estilo de código
- JavaScript de navegador moderno (ES2020) sin transpilar; debe funcionar en Safari de iOS reciente.
- Sigue el estilo del archivo que tocas (el código de `index.html` es compacto; no lo reformatees entero).
- Cambios pequeños y localizados. No renombres ni muevas archivos sin necesidad: rompería la caché del service worker y las rutas relativas.

## Pruebas
No hay suite automática. Antes de dar algo por terminado:
- Abre la web (en `file://` y por http) y comprueba la consola.
- Prueba la herramienta tocada y el Editor PDF.
- Prueba en vista móvil (Playwright con un dispositivo emulado, si lo usas).
- Si tu entorno no tiene navegador (p. ej. Codex en la nube sin red), revisa al menos la sintaxis con `node --check archivo.js` cuando haya Node, y di claramente qué no has podido probar.

Si añades pruebas, déjalas en `tests/` (su salida en `tests/out/`, ignorada por git) y no las añadas a `CORE` del service worker.

## Trabajar con varios agentes (Claude Code y Codex)
El usuario puede alternar entre Claude Code y Codex en este mismo proyecto.
- **Una sola fuente de reglas:** `AGENTS.md`. No dupliques instrucciones en `CLAUDE.md`.
- **No trabajéis a la vez sobre los mismos archivos.** Antes de empezar, mira `git status` y `git log -5`: si hay cambios sin commit que no son tuyos, pregunta al usuario antes de tocarlos o descartarlos.
- **Deja el trabajo en un estado limpio** al terminar: resume qué cambiaste, qué probaste y qué queda pendiente, para que el otro agente pueda continuar.
- Respeta el versionado: si otro agente ya abrió la versión `x.y.z` en el CHANGELOG y aún no se ha publicado, añade tu cambio a esa misma entrada en lugar de crear otra versión.

## Historial breve
Está completo en `CHANGELOG` (`index.html`). Hitos:
- **1.8.0:** editor PDF integrado desde FOTOPEA.
- **1.9.0:** firma con la app AutoFirma del móvil.
- **1.10.0:** PWA, OCR mejorado, escáner con cámara y editor táctil.
- **1.10.1:** arreglos para móvil.
- **1.10.2:** portada compacta y editor revisado (móvil, velocidad, correcciones).
- **1.10.3:** interior de las herramientas más compacto.
- **1.11.0:** pasa a llamarse YO AMO EDITAR; zonas PDF, Imágenes y Audio con herramientas nuevas; editor PDF en la cabecera.
- **1.11.1:** proyectos del editor `.editar`; carpeta y repositorio renombrados a YO AMO EDITAR.
- **1.11.2:** editor PDF solo en la zona PDF; icono nuevo (corazón con «EDITAR»).
