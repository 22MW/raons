> **Vigente · 2026-12-15 · No sustituye a nada (primera versión).** Artículo maquetado sobre el framework de T4 en el plan sin parar, T1 · Maqueta del Artículo (skills `preparar-contexto-visual`, `crear-maqueta-template` y `auditar-ui`). Corregido en T8 · Correcciones de fidelidad (2026-12-16): ver §8 y el [informe](qa/article/informe.md), «T8». Plan sin parar, T1 (2026-12-16): «03 Final» (A22) y aviso «Copiat» (A24): ver §8.

# Maqueta · Artículo

- **Archivo:** [article.html](article.html). Solo usa clases de [framework.css](../06-framework/framework.css) y el JS de [framework.js](../06-framework/assets/js/framework.js) (C4, R01, D11). Tiene 0 `style=` y 0 `<style>`, sin CSS ni JS propio.
- **Cómo se abre:** por http desde la raíz del proyecto en `/07-maquetacion/article.html`. Rutas absolutas, como la Home.
- **QA:** [informe](qa/article/informe.md) con capturas y JSON del detector.

## 1. Objetivo y fuentes

**Objetivo:** explicar un tema con criterio propio y llevar al contacto («Parlem del vostre projecte», en el pie). Fuente: fila `/articles/[nom-de-l-article]/` (Single:Article) de [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv). Ruta `/articles/` por N03.

**Fuentes:**
- **Wireframe:** [wireframes.md](../03-arquitectura/wireframes.md), «Artículo» y «Piezas comunes».
- **Brief visual:** [contexto-visual/article.md](../05-diseno/contexto-visual/article.md), con Taste.
- **Contrato:** [DESIGN.md](../05-diseno/DESIGN.md) v3, validado.
- **Figma:** capturas `658:5106` (desktop, 1440 × 6836) y `715:1472` (móvil, 390 × 5900) en [capturas](../00-proyecto/raons-figma-ia/capturas/); textos en [textos-completos/](../00-proyecto/raons-figma-ia/textos-completos/) (`desktop-v2-05-article-658-5106.txt`, `mobile-05-article-715-1472.txt`).
- **Paquete:** PROMPT §3 (bloques Gutenberg admitidos), §6 (iconos) y §10; documentación de la agencia («Artículo», «Barras sticky», «Carruseles»).

**Orden:** navegación → 01 Capçalera (Compartir, título, fecha y autoría, entradilla, imagen con pie) → 02 Cos (bloques) → pie. Sin franjas: el Figma del artículo no las lleva. Fuera del flujo, el menú móvil.

## 2. Modo e intención de superficie

**Modo: READ.** El visitante lee de principio a fin; la interfaz solo ordena: panel de lectura de 996, ritmo regular entre bloques, imágenes con pie y «Compartir» a mano.

**Intención de superficie:**
- **Primer pantallazo.** Desktop: «Compartir» en la columna izquierda; título en Portada, fecha y autoría, entradilla en Subtítol y el arranque de la imagen 996 × 560. Móvil: «Compartir» en fila arriba, título, fecha, entradilla; la imagen a sangre queda bajo el pliegue.
- **Secuencia:** cabecera en superficie (desktop) → cuerpo en blanco (desktop; papel en móvil) → pie oscuro.
- **Recurso firma:** ninguno propio; las fotos y el pie con «raons.coop».
- **Interacción:** «Compartir» sticky en desktop; «Copiar enllaç»; medios en 3 columnas como carrusel en móvil; menú móvil.
- Tesis y tokens en DESIGN §1–4; aquí no se repiten.

## 3. Componentes del framework usados

Ver [framework-ui.md](../06-framework/framework-ui.md) §5. Los marcados con (T1) son nuevos.

| Componente | Clases |
| --- | --- |
| Navegación | `.capcalera` + `.capcalera--superficie@d` (T1) |
| Página de lectura | `article.lectura` (T1) sobre `.quadern` |
| Compartir | `.compartir` (T1), `.boto--contorn` |
| Imagen o vídeo con pie | `.media` + `--destacada`, `--video`, `--mitja`, `--terc` (T1) |
| Cita | `.cita` (T1) |
| Medios en 3 columnas | `.carrusel.carrusel--media` (T1) |
| Medios en 2 columnas | `.reixa.reixa--parella` (T1) |
| Lista «Claus» | `.llista-numerada.llista-numerada--lectura` (T1) |
| Pie y menú móvil | `.peu`, `dialog.menu-mobil` (de la Home) |
| Texto | `.t-portada`, `.t-titol`, `.t-subtitol`, `.t-entradeta`, `.t-cos`, `.t-etiqueta`, `.tinta-*` |

**Bloques Gutenberg → clases** (para `implementar-templates-wordpress`; Paquete §3):

| Bloque | HTML y clases |
| --- | --- |
| Párrafo | `p.t-entradeta` |
| Subtítulo (etiqueta ocre) | `h2.lectura__encapcalament.t-etiqueta.t-etiqueta--majuscules.tinta-ocre` |
| Título de sección | `h3.lectura__encapcalament.t-titol.tinta-ocre` |
| Imagen con pie | `figure.media` > `.media__marc` > `img` + `figcaption.media__peu.t-etiqueta.tinta-secundaria` |
| Vídeo con pie | `figure.media.media--video` (mismo marcado) |
| Cita con atribución | `figure.cita` > `blockquote` > `p.t-subtitol` + `figcaption.cita__autoria` |
| Medios en 3 columnas | `ul.carrusel.carrusel--media` > `li` > `figure.media.media--terc` |
| Medios en 2 columnas | `div.reixa.reixa--parella` > `figure.media.media--mitja` |
| Lista «Claus» | `ol.llista-numerada.llista-numerada--lectura.t-entradeta` > `li.llista-numerada__element` |

## 4. Contenido y editabilidad

**Origen del contenido:** los textos del paquete van tal cual (D09), incluidos los prefijos de relleno del diseño («Títol —», «Entradeta —», «Cos de text —», «Subtìtol —», «Llistat —»), por Prompt §2.3 y §10, hasta que Misha diga qué hacer. Fotos de `imagenes/fotos-proyectos/`. Los dobles espacios de «Llistat  —» y «Subtìtol  —» se conservan en el HTML, pero el navegador los muestra como uno.

**Editabilidad** ([arquitectura-datos.md](../03-arquitectura/arquitectura-datos.md), «Editabilidad del contenido»):

| ID | Bloque | `data-camp` |
| --- | --- | --- |
| E16 | Artículo (entrada nativa) | `article.post_title`, `post_date`, `autoria`, `post_excerpt` (entradilla), `imatge_destacada` y `imatge_destacada.pie`, `post_content` (cuerpo con los bloques de la lista), `categoria` (nativa, en el «03 Final», sin enlace) |
| E20 | Fijo para Raons | «Compartir», «Categoria», «Copiar enllaç», «LinkedIn», «X» |
| E01 | Cabecera y menús | menús nativos |
| E09 | Contacto y pie | `contacte.*`, como la Home |

**Enlaces:**
- **LinkedIn:** `share-offsite` con la URL del artículo de [seo-tecnico.md](../03-arquitectura/seo-tecnico.md) (`/articles/monlocal/`); en WordPress, el enlace permanente.
- **Copiar enllaç:** copia la URL de la página (`[data-copiar-enllac]`) y el botón dice «Copiat» dos segundos (A24).
- **X:** `x.com/intent/post` con la URL del artículo, solo en el «03 Final».

## 5. Decisiones aplicadas

| Decisión | Cómo se ve |
| --- | --- |
| D09 · Figma cerrado | Ni barra de progreso, ni índice, ni tiempo de lectura, ni relacionados |
| D11 · framework.css única autoridad | Todo lo nuevo, en el framework |
| R01 · Estilo más cercano | Medidas fuera de escala → F33–F40 |
| R02 · clamp() en 4 tamaños | Sin clamp nuevos |
| F02 · Foco | Contorno de 2 px; claro en el pie |
| F12 · Fotos en cover | Todas las cajas de `.media`, centradas |
| F13 · Sin saltos forzados | Ningún `<br>` en el artículo |
| H03 · Hover | LinkedIn y Copiar enllaç se invierten (botón sin icono) |
| N03 · `/articles/` | Ruta de la URL compartida |
| Paquete §3 · Bloques limitados | Solo los 8 bloques de la tabla de §3 |

## 6. Desviaciones frente al Figma

| Desviación | Causa |
| --- | --- |
| Desktop: «Compartir» a 140 frente a 132; alto total 6864 frente a 6836 | F33 (48 frente a 40) y F39 |
| Móvil: alto total 6047 frente a 5900 | F34 (título +24), F35 (una línea más en la entradilla), F36 (párrafos con más líneas), F40 |
| Pie de la imagen de cabecera en móvil a 12 frente a ~9–10 | Mismo `.media__peu` para todos los pies (12, el del cuerpo): F78 · Pie de la foto de cabecera del artículo en móvil (T8) |
| «03 Final» maquetado con la composición supuesta | La captura no lo dibuja; solo hay los textos de las capas (A22, §8) |
| Vídeo sin icono de reproducción | Pendiente (§7) |

## 7. Pendientes y supuestos

- **Decisiones nuevas para Misha** (no resueltas; anotar en decisiones pendientes como «Propuesto»):
  - **Composición del «03 Final»** (A22, `658:5205`): la captura no lo dibuja y no hay Figma a mano; se ha maquetado con los textos de las capas (Categoria · Participació; Compartir · LinkedIn, X, Copiar enllaç) y las piezas existentes (etiqueta, `.compartir`), en dos grupos al pie del panel y solo en desktop. Falta compararlo con el Figma.
  - **Vídeo del cuerpo:** no hay vídeo real en el paquete (archivo o incrustado, por decidir) ni icono de reproducción en el sprite (Prompt §6: no se dibuja). Se ve el fotograma con su pie.
  - **Aviso «Copiat»:** hecho (A24): el propio botón dice «Copiat» un momento y lo anuncia el lector de pantalla.
- **Supuestos:** la autoría «Raons» es texto (`autoria`), no un usuario de WordPress. Los textos alternativos de las fotos van vacíos (`alt=""`) porque el paquete no los da; en WordPress salen del adjunto.
- **Para Misha** ([framework-ui.md](../06-framework/framework-ui.md) §10): F33 a F40 y F78 (pie de la foto de cabecera en móvil, T8); el contraste del ocre en etiquetas de 12 px (P1 abierto del contrato).
- **Revisión de fidelidad independiente:** hecha en T7 ([fidelidad.md](qa/article/fidelidad.md), `fix`). En T8 solo se registra el pie de la foto en §10 (F78); el reparto de columnas del pie común queda para Misha (A43).
- **Enlaces entre maquetas (T6):** En la maqueta, los enlaces internos llevan a las otras maquetas; en WordPress serán las URLs reales de la fila de [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv). Índice: [index.html](index.html) ([index.md](index.md)).

## 8. Evolución del framework

Todo lo que faltaba se ha añadido al framework, con OK previo de Misha para componentes nuevos. Esta plantilla no tiene decisiones locales.

| Detección (medida frente al Figma) | Cambio en [framework.css](../06-framework/framework.css) |
| --- | --- |
| Página de lectura: columna con «Compartir» sticky y panel de 996; cabecera en superficie a todo el ancho en desktop, cuerpo en blanco | `.lectura` (7.18) con `__lateral`, `__compartir`, `__capcalera`, `__meta`, `__entradeta`, `__imatge`, `__cos`, `__encapcalament`; tokens `--lectura-pt` (28 → 48) y `--capa-lateral` |
| La nav del artículo es superficie en desktop y papel en móvil | Variante `.capcalera--superficie@d` |
| Etiqueta y botones de compartir: fila en móvil, columna en desktop | `.compartir` (7.19) |
| Imágenes y vídeo con pie en 5 proporciones | `.media` (7.20) + `--destacada`, `--video`, `--mitja`, `--terc` |
| Cita entre dos líneas | `.cita` (7.21) |
| «03 Final» (A22): categoría y compartir al pie del panel, solo desktop | `.lectura__final` (7.19) con etiqueta, texto y un segundo `.compartir`; sin pieza nueva más que el contenedor |
| Medios en 3 columnas: 260 con gap 12 en móvil | `.carrusel--media` y token `--carrusel-media` |
| Medios en 2 columnas (2 × 490, gap 16) | `.reixa--parella` |
| Lista «Claus» en una columna, texto a 52 del número | `.llista-numerada--lectura` y token `--llista-index` |
| QA: una palabra larga desbordaba el título a 320 | `overflow-wrap: break-word` en `.t-portada`, `.t-titol` y `.t-subtitol` (§4); no cambia ningún corte normal |

**JS:** módulo 4 de [framework.js](../06-framework/assets/js/framework.js), `[data-copiar-enllac]` (Clipboard API; el botón dice «Copiat» y lleva `aria-live`, A24).

**Demo:** sección 9 «Lectura de artículo» en [demo-guia-estilo.html](../06-framework/demo-guia-estilo.html).

**La Home no cambia:** render a 390 y 1440 idéntico al del framework de HEAD (detalle en el [informe](qa/article/informe.md)).

**T8 · Correcciones de fidelidad:** sin cambio visible en el artículo. Solo se registra el pie de la foto de cabecera en móvil en §10 (F78). Render a 1440 y 390 idéntico al de antes de T8.

## 9. Motion

No aplica. Solo hover y foco (H03, F02) y el menú móvil del framework. Con `prefers-reduced-motion: reduce`, 0 animaciones y 0 transiciones (verificado). Sin JS, todo el contenido se ve; solo «Copiar enllaç» no hace nada.

## 10. Comprobaciones

**Cuentas del CSS:** propiedades de letra solo en §4; sin clamp nuevos; px nuevos solo en `:root` (`--carrusel-media`). Sin sombras visibles: la `box-shadow` de `.lectura__capcalera` es solo relleno de color sin desenfoque, recortada a su alto.

**QA:** pruebas, detector y preflight en el [informe](qa/article/informe.md).

**Capturas** en [qa/article/](qa/article/): `article-1440.jpg`, `article-1024.jpg`, `article-390.jpg`, `article-320.jpg`, `compartir-sticky-1440.jpg`, `foco-390.png`, `home-control-1440.jpg` y `home-control-390.jpg`.
