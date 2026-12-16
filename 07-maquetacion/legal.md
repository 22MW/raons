> **Vigente · 2026-12-15 · No sustituye a nada (primera versión).** Páginas legales y 404 maquetadas sobre el framework en el plan sin parar, T2 · Legales y 404 (skills `preparar-contexto-visual`, `crear-maqueta-template` y `auditar-ui`).

# Maqueta · Páginas legales y 404

- **Archivos:** [avis-legal.html](avis-legal.html), [politica-de-privadesa.html](politica-de-privadesa.html), [politica-de-cookies.html](politica-de-cookies.html) (mismo esqueleto) y [404.html](404.html). Solo clases de [framework.css](../06-framework/framework.css) y el JS de [framework.js](../06-framework/assets/js/framework.js) (C4, R01, D11): 0 `style=`, 0 `<style>`, sin CSS ni JS propio.
- **Cómo se abren:** por http desde la raíz del proyecto, en `/07-maquetacion/[archivo].html`. Rutas absolutas, como la Home.
- **QA:** [informe](qa/legal/informe.md) con capturas y JSON del detector. Sin revisión de fidelidad: no hay Figma.

## 1. Objetivo y fuentes

**Objetivo:** cumplir la ley (filas `/avis-legal/`, `/politica-de-privadesa/` y `/politica-de-cookies/` de [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv): Page, «Texto legal actual»). La 404 devuelve a la Home (D12 · Página 404 sencilla, apuntada por Misha).

**Fuentes:**
- **Wireframe:** [wireframes.md](../03-arquitectura/wireframes.md), «Páginas legales» y «Piezas comunes». La 404 no tiene wireframe.
- **Brief visual:** [contexto-visual/legal.md](../05-diseno/contexto-visual/legal.md), con Taste.
- **Contrato:** [DESIGN.md](../05-diseno/DESIGN.md) v3, validado.
- **Decisiones:** N04, D03, D09, R01, R02, D11, H03, F13; D12 (apuntada).
- **Texto:** las tres páginas de raons.coop leídas con `curl` el 2026-12-15 (solo lectura; páginas 19813, 24795 y 24802, última edición en 2021). Título de cada página: su `post_title` en la API pública de WordPress («Avís legal», «Política de privadesa», «Política de cookies»).

**Orden de las legales:** navegación → título → cuerpo → pie. **404:** navegación → título, una línea y botón «Home» → pie.

## 2. Modo e intención de superficie

**Legales · READ.** Se consultan para encontrar un dato (responsable, derechos, cookies). La interfaz ordena: el cuerpo de lectura del Artículo, títulos en ocre y medida del panel de 996.
- **Primer pantallazo.** Desktop: nav y franja de cabecera en superficie con el título en Portada, alineado al panel (la columna izquierda queda vacía, como en el Artículo); debajo, en blanco, el primer título del texto. Móvil: título y arranque del texto sobre el papel.
- **Recurso firma e interacción:** ninguno; hover y foco del framework y menú móvil.

**404 · OPERATE** mínimo: una sola acción, «Home». Una sección de página como las de la Home.

Tesis y tokens en DESIGN §1–4; aquí no se repiten.

## 3. Componentes del framework usados

| Pieza | Clases |
| --- | --- |
| Navegación | `.capcalera` (+ `--superficie@d` en las legales, como el Artículo) |
| Página legal | `article.lectura.lectura--text` (T2) sobre `.quadern` sin lateral |
| Cuerpo | `.lectura__cos`, `.lectura__encapcalament` |
| 404 | `.seccio.seccio--pagina.seccio--pb-gran`, `.seccio__intro`, `.seccio__peu`, `.boto-fletxa` (`.boto--fosc` + `.cercle`) |
| Pie y menú móvil | `.peu`, `dialog.menu-mobil` (iguales a la Home y el Artículo) |
| Texto | `.t-portada`, `.t-titol`, `.t-entradeta`, `.t-etiqueta--majuscules`, `.tinta-ocre` |

**Texto legal → HTML** (para `implementar-templates-wordpress`; E19 · Páginas legales: título, párrafo y lista):

| En la web actual | HTML y clases |
| --- | --- |
| Título de la página (`post_title`) | `h1.t-portada` |
| Título de un documento («LLEI DELS SERVEIS…», «POLÍTICA DE PRIVACITAT», «POLÍTICA DE COOKIES») | `h2.lectura__encapcalament.t-titol.tinta-ocre` (título de sección del Artículo) |
| Apartado («1. DADES IDENTIFICADORES», «Ús de Cookies»…) | `h3.lectura__encapcalament.t-etiqueta.t-etiqueta--majuscules.tinta-ocre` (subtítulo del Artículo) |
| Párrafo | `p.t-entradeta` (párrafo del Artículo) |
| Negrita, cursiva y enlace dentro del texto | `strong` (a 500), `em`, `a` |
| Lista con viñetas | `ul` sin clase > `li.t-entradeta` (viñeta y sangría del navegador) |

## 4. Contenido y editabilidad

**Conversión, sin cambiar el texto** (N04, D03, D09; Taste §11.F: el texto legal no se toca sin permiso). Comparado palabra a palabra con el original: idéntico, salvo lo que sigue.
- **Quitado (maquetación vacía):** `<p>&nbsp;</p>`, `<p><strong> </strong></p>`, `<h3></h3>` y tablas vacías.
- **Quitado (formato):** el subrayado `<u>` de «https://raons.coop/» (no era enlace y parecía uno).
- **Cambiado de etiqueta:** en Política de privadesa, «INFORMACIÓ PER A L’USUARI» e «INFORMACIÓ A L’USUARI» eran una lista numerada de un elemento usada como título; pasan a título de apartado con su «1.» visible, como el «2.», «3.»… de los siguientes. Los párrafos enteros en negrita («Qui és el responsable…?») se quedan como párrafo con negrita, igual que en el original.
- **No copiado, con `[pendiente]` en su sitio** (solo en Política de cookies):
  - Tablas «Cookies utilitzades en aquest lloc web» (4 tablas, 15 cookies de Google y de la web actual: `_ga`, `wpml_current_language`…).
  - Tabla «Proveïdors externs» (Google Analytics y Google, con enlaces a sus políticas).
  - Tablas «Com gestionar les cookies des del navegador» (eliminar, gestionar y bloquear cookies; enlaces de Chrome, Internet Explorer 11, Firefox 65, Safari 5.1 y Opera).
  - Motivo: el encargo pide no copiar tablas raras (celdas con párrafos rotos, tablas vacías intercaladas) y el framework no tiene tabla. Además describen las cookies de la web actual (WordPress con WPML y Google Analytics), que cambiarán.
  - El texto completo sigue en raons.coop/politica-de-cookies/.
- **Enlace sin destino:** «Panell de cookies» abría el panel del plugin de cookies de la web actual (`#_bookmark0`, ancla rota): `href="#"` hasta que se decida la herramienta de cookies.
- **Sin scripts ni formularios:** las páginas actuales no tienen formulario en el texto; el aviso y los scripts de cookies de la web actual no se copian.

**Editabilidad** ([arquitectura-datos.md](../03-arquitectura/arquitectura-datos.md), «Editabilidad del contenido»):

| ID | Bloque | `data-camp` |
| --- | --- | --- |
| E19 | Página legal (Page nativa) | `pagina.post_title`, `pagina.post_content` |
| E01 | Cabecera y menús | menús nativos |
| E09 | Contacto y pie | `contacte.*`, como la Home |

La 404 no tiene campos: su texto irá fijo en la plantilla del tema (`[pendiente: texto de la 404]`).

## 5. Decisiones aplicadas

| Decisión | Cómo se ve |
| --- | --- |
| N04 · Legales con su texto actual | Mismas URL y texto; plantilla sencilla con cabecera y pie |
| D09 · Nada se añade | Ni índice, ni acordeones, ni «volver arriba», ni fecha de actualización |
| D12 · 404 sencilla | Solo piezas existentes: título, línea y botón |
| D11 · framework.css única autoridad | Lo que faltaba, al framework (§8) |
| R02 · clamp() en 4 tamaños | Sin clamp nuevos |
| F13 · Sin saltos forzados | Ningún `<br>` en el cuerpo (el del pie es el de siempre) |
| H03 · Hover | Enlaces del texto subrayados al pasar el ratón; «Home» cambia solo el icono |
| F02 · Foco | Contorno de 2 px; claro en el pie |

## 6. Desviaciones

No hay Figma de estas páginas. Las elecciones de composición son las del wireframe («título y cuerpo con los estilos del cuerpo del artículo, sin nada nuevo; se enseña a Misha antes de darla por buena»).

## 7. Pendientes y supuestos

- **Decisiones nuevas para Misha** (no resueltas):
  - **Enlaces dentro del texto en reposo:** hoy solo se subrayan al pasar el ratón (H03). Dentro de un párrafo un enlace no se distingue del texto (WCAG 1.4.1, P1 del [informe](qa/legal/informe.md)). Propuesta: subrayado siempre dentro del texto corrido, solo en `.lectura__cos`.
  - **Tablas y panel de la política de cookies** (§4): qué cookies listará la web nueva y con qué herramienta de consentimiento.
- **Para Misha y Raons:** la propuesta de estilos del wireframe (§3) está hecha; falta su visto bueno. Y un riesgo de contenido: el texto legal describe la web actual (formularios de contacto y descarga, «banner flotant», Google Analytics, Google+, correo `info@raons.coop` frente a `hola@raons.coop` del pie). N04 manda copiarlo tal cual; conviene que Raons lo revise antes de publicar.
- **404:** `[pendiente: texto de la 404]` en título, línea y `<title>`.
- **Ritmo:** el cuerpo usa el aire del Artículo (48 / 32 entre bloques). En el Avís legal, las líneas de «Dades identificadores» quedan muy separadas; es el ritmo decidido, se señala para el visto bueno.
- **Supuesto:** el enlace de la 404 va a `/` (la Home); en la maqueta, a [home.html](home.html).
- **Enlaces entre maquetas (T6):** En la maqueta, los enlaces internos llevan a las otras maquetas; en WordPress serán las URLs reales de la fila de [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv). Índice: [index.html](index.html) ([index.md](index.md)).

## 8. Evolución del framework

Lo que faltaba se ha añadido al framework (OK previo de Misha para piezas nuevas, plan sin parar). Esta plantilla no tiene decisiones locales. Medidas sin estilo (F41 en adelante): ninguna, no hay Figma.

| Detección | Cambio en [framework.css](../06-framework/framework.css) |
| --- | --- |
| La negrita del texto legal salía a 700 inventado (Inter solo tiene 400 y 500) | Base: `strong, b { font-weight: var(--pes-mitja) }` |
| Sin lateral, el panel caía en la columna de 300 | Layout: `.quadern__panell { grid-column: 2 }` desde 1024 (el lateral es opcional). Sin efecto donde ya hay lateral |
| Sin «Compartir» ni imagen, el título quedaba a 16 de la nav en móvil y la franja de superficie cerraba pegada al título en desktop | Variante `.lectura--text`: título a `--lectura-pt` y franja con `--seccio-gap` debajo en desktop |
| Los enlaces del texto no tenían hover | `.lectura__cos a:hover` en la regla única de subrayado (H03, §8 del CSS) |
| 404: en pantallas altas quedaba una franja de papel bajo el pie | `.peu`: relleno de color bajo el pie (`box-shadow` sin desenfoque, como `.lectura__capcalera`); en páginas largas queda fuera del documento |

**JS:** sin cambios. **Demo:** nota de negrita en «Tipografía» y ejemplo de `.lectura--text` tras la lectura de artículo en [demo-guia-estilo.html](../06-framework/demo-guia-estilo.html). **Guía:** [framework-ui.md](../06-framework/framework-ui.md) §3, §4, §5 y §9.

**Home y Artículo:** sin cambios visibles a 1440 y 390 (detalle en el [informe](qa/legal/informe.md), §6).

## 9. Motion

No aplica. Hover y foco (H03, F02) y el menú móvil del framework. Con `prefers-reduced-motion: reduce`, 0 animaciones y 0 transiciones (verificado). Sin JS, todo el contenido se ve; el menú móvil no abre (los mismos enlaces están en el pie).

## 10. Comprobaciones

**Cuentas del CSS:** propiedades de letra solo en §4 (`strong` cambia solo el peso, al token `--pes-mitja`); sin clamp nuevos; ningún px nuevo.

**QA:** pruebas, detector y preflight de Taste en el [informe](qa/legal/informe.md). **Capturas** en [qa/legal/](qa/legal/).
