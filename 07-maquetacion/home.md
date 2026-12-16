> **Vigente · 2026-12-15 · Sustituye a la versión anterior** (piloto sobre `web/maquetas/`, retirado en C4). Home maquetada de nuevo con el framework de T4 (T5, skill `crear-maqueta-template`).

# Maqueta · Home y visor de proyecto

- **Archivo:** [home.html](home.html). Solo usa clases de [framework.css](../06-framework/framework.css) y el JS de [framework.js](../06-framework/assets/js/framework.js) (C4, R01). Tiene 0 `style=` y 0 `<style>`, sin CSS ni JS propio.
- **Cómo se abre:** por http desde la raíz del proyecto (`python3 -m http.server`) en `/07-maquetacion/home.html`. Las rutas son absolutas porque el visor cambia la URL a `/projectes/[slug]/`. Entrada directa al visor: `home.html?projecte=[slug]`.
- **QA:** [informe](qa/home/informe.md) con capturas y JSON del detector.

## 1. Objetivo y fuentes

**Objetivo:** que una administración entienda qué hace Raons y lo contacte («Explica’ns el teu projecte»). Fuente: fila `/` de [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv). El visor es la fila `/projectes/[nom-del-projecte]/`: demostrar experiencia con un caso real.

**Fuentes:**
- **Wireframe:** [wireframes.md](../03-arquitectura/wireframes.md), «Home» y «Visor de proyecto».
- **Brief visual:** [contexto-visual/home.md](../05-diseno/contexto-visual/home.md), con Taste.
- **Contrato:** [DESIGN.md](../05-diseno/DESIGN.md) v2.
- **Figma:**
  - textos en [textos-completos/](../00-proyecto/raons-figma-ia/textos-completos/);
  - [capturas](../00-proyecto/raons-figma-ia/capturas/): `658:2636` (desktop), `686:9619` (móvil) y los paneles `desktop-llista-panell-*`;
  - visor: `658:2942` y `686:9963`.

**Orden del wireframe:**
1. Navegación.
2. Franjas.
3. Hero.
4. Què fem: 5 servicios con sus proyectos.
5. Trajectòria.
6. Un equip plural.
7. Formem part.
8. Pie.

Fuera del flujo van el menú móvil y el visor, los dos `<dialog>`.

## 2. Modo e intención de superficie

**Modo:**
- **La Home es PERSUADE.** La página tiene un objetivo de contacto. Presenta los servicios con su prueba: proyectos, cifras, equipo y redes. Lleva un CTA en el hero, en el menú y en el pie.
- **El visor es EXPERIENCE.** Se abre sobre la Home, se recorre en círculo y cada proyecto tiene una URL propia.

**Intención de superficie:**
- **Primer pantallazo:** el titular grande y la ilustración de cubos sobre el beige. El CTA se ve entero en 390 × 844; en 1440 × 900 queda medio bajo el pliegue (F31).
- **Secuencia:**
  1. qué hacemos;
  2. con qué casos;
  3. desde cuándo;
  4. quién lo hace;
  5. con quién.
- **Escala:** los títulos van a tamaño Portada en cada sección.
- **Recurso firma:** las ilustraciones isométricas. En desktop, la del servicio cambia con la pestaña.
- **Interacción:** pestañas en desktop y acordeón en móvil, con el mismo HTML; carrusel en móvil; visor modal.
- La tesis y los tokens están en DESIGN §1–4; aquí no se repiten.

## 3. Componentes del framework usados

Ver [framework-ui.md](../06-framework/framework-ui.md) §5.

| Componente | Clases |
| --- | --- |
| Navegación | `.capcalera` |
| Franjas | `.franja`, `.franja--fosca` |
| Hero | `.portada` |
| Secciones | `.seccio` (`--superficie`, `--fosca`, `--pagina`, `--pb-gran`) |
| Servicios | `.quadern`, `.pestanyes` |
| Lista de «Què oferim» | `.llista-numerada` |
| Proyectos | `.carrusel` y `.targeta` |
| Trajectòria | `.xifra` |
| Equipo | `.persona` |
| Formem part | `.logotip` |
| Pie | `.peu` |
| Menú móvil | `dialog.menu-mobil` |
| Visor | `dialog.visor` |
| Botones e iconos | `.boto`, `.boto-fletxa`, `.cercle`, `.icona` (sprite [icones.svg](../06-framework/assets/svg/icones.svg)) |
| Texto | estilos `.t-*` y `.tinta-*` |

## 4. Contenido y editabilidad

**Origen del contenido:**
- Los textos del paquete van tal cual (D09).
- **F10 · «Municipal».** Se aplica la versión completa, la del móvil.
- Se corrigen las erratas ya decididas: trajectòria, Transparència, Monogràfic y Què oferim.
- Fotos, logos e ilustraciones vienen de [raons-figma-ia](../00-proyecto/raons-figma-ia/). El logo de Pamapam es el original del paquete.

**Editabilidad.** Cada texto o imagen editable lleva `data-camp` con su campo de [arquitectura-datos.md](../03-arquitectura/arquitectura-datos.md), «Editabilidad del contenido». Un campo vacío no se pinta (E05).

| ID | Bloque | `data-camp` |
| --- | --- | --- |
| E01 | Cabecera y menús | menús nativos; logo y «Menú» fijos |
| E02 | Franjas: grupos fijos `franja_groga` y `franja_fosca`, solo las activas, amarilla primero; en móvil solo la 1.ª activa (A09, A21) | `franja_groga.*` y `franja_fosca.*`: `etiqueta`, `text`, `text_boto`, `enllac` |
| E03 | Hero (A08) | `home.hero_context/hero_titular/hero_intro` |
| E04 | Què fem (5, orden nativo, A55) | `servei.post_title/descripcio/ilustracio/que_oferim.element/projectes`, `arxius.cataleg_serveis` (el número del acordeón es la posición en la lista) |
| E05 | Proyectos y visor | `projecte.post_title/servei/client/imatge_destacada/subtitol/dates/el_repte/que_vam_fer/cita/cita_atribucio` |
| E06 | Trajectòria (4 fijas) | `home.trajectoria.xifra/text/enllac` |
| E07 | Equip (LinkedIn con ↗, F09 y F09b) | `persona.post_title/imatge_destacada/linkedin`, `home.equip_intro` |
| E08 | Formem part | `home.xarxes.logo`, `home.formem_part_intro` |
| E09 | Contacto y pie | `contacte.email/telefon/adreca/linkedin/whatsapp/newsletter` |
| E20 | Fijo para Raons | etiquetas «Què oferim» y «Projectes relacionats», textos de los botones, ilustración del hero, «raons.coop» |

**Destinos de los enlaces:**
- **A01 · Tarjetas:** son enlaces reales a `/projectes/[slug]/`. Con JS abren el visor; sin JS, navegan.
- **A18 · Destinos internos:** cerrada el 2026-12-15. El CTA lleva al `mailto:` de opciones y «Serveis» a `/#que-fem`. Los comentarios `[pendiente A18]` del HTML quedan por limpiar en la próxima tarea de maqueta.
- **A12 · Newsletter:** sin destino (`#`), marcado con `[pendiente A12]`.
- **A15 · Contexto del visor fuera de un servicio:** no se aplica. Las tarjetas de la Home siempre están dentro de un servicio.
- **Sin destino (`#`) en el paquete:** «Catàleg Serveis PDF», los LinkedIn y WhatsApp del pie y los círculos de Trajectòria.

## 5. Decisiones aplicadas

| Decisión | Cómo se ve |
| --- | --- |
| F02 · Foco claro sobre fondo oscuro | En Trajectòria y en el pie |
| F03 · Menú móvil sin divisores | Los enlaces del menú móvil van sin líneas |
| F04 · Ocre al 50 % | Título «Què fem», desde 1024 |
| F05 · Visor en bucle | Anterior desde el 1 va al 3 |
| F06 · Hero hasta «Què fem» | El beige llega hasta «Què fem», sin franja blanca, con el botón dentro |
| F07 · Ritmo de sección | Ritmo medido del Figma |
| F09 / F09b · LinkedIn con ↗ | Equipo: icono de LinkedIn y la flecha ↗ al lado, dentro del mismo enlace (la flecha es dibujo) |
| H1 · Tarjeta del equipo clicable entera (2026-12-16) | El mismo enlace `.persona__xarxa` (aria-label «LinkedIn de [nombre]») estira su zona de clic a foto, nombre e icono; al pasar el ratón solo cambia el círculo de la flecha. Una persona sin LinkedIn va sin enlace, sin «in» y sin flecha (variante en el framework; la Home actual tiene LinkedIn en todas) |
| H03 · Hover (ampliado el 2026-12-16, revisión de Misha) | Una sola regla del framework para toda la Home: el círculo del icono se invierte según su zona (en papel, a negro); en botón con texto solo cambia el círculo; las pestañas de «Què fem» (lista de pestañas común, F82) se pintan como la activa, sin subrayado |
| F11 · Carrusel móvil | Tarjetas de 280, gap 16 |
| F12 / F14 · Fotos en cover | Centradas, sin deformar |
| F13 · Sin saltos forzados | Ningún `<br>` en los textos. El único es la dirección postal |
| R02 · clamp() en 4 tamaños | Solo en Portada, Títol, Subtítol y Entradeta |
| SVG de T4 | Logo, flechas, descarga, más / menos, cerrar y LinkedIn desde el sprite |
| Paquete §9 · Acordeón cerrado | Acordeón móvil cerrado de inicio y sin autocierre |
| F28 · Catàleg bajo el título | En móvil, bajo el título, como el Figma |
| A16 · Lista en dos columnas | «Què oferim» en dos columnas automáticas (Participació queda 4 + 4) |

## 6. Desviaciones frente al Figma

Las medidas son de las capturas a 1440 y a 390 con el servicio 1 abierto.

| Desviación | Causa |
| --- | --- |
| «Què fem» desktop +66, con el título 58 más abajo | F06 + F07: el beige llega a 976 y la sección suma su padding superior de 80 |
| Formem part 704 frente a 832 (móvil 691 / 787) | Tokens de sección. F29 para Misha |
| Pill de Trajectòria de 44 frente a 40 | F25 |
| Visor móvil: el divisor de Dates / Client a 662 frente a 670 | Título y foto quedan 8–12 más arriba (título del visor, F19) |
| Què fem móvil abierto 2259 frente a 2772 | Carrusel (F11) en lugar de tarjetas apiladas |
| Texto de cifras y nombres del equipo en móvil: Cos 15/22 frente a 14/20 | Estilo más cercano (R01). F30 |
| Nombre y descripción del servicio en móvil, una línea más | F16 y F17 |
| Fila 04 de «Què oferim» en móvil en dos líneas | Render de Inter, unos 3 px |
| Dirección del pie en móvil: «30» pasa de línea | F21: pie a 15 |
| Participació 4 + 4 frente a 5 + 3 | A16: reparto automático |
| Ilustración de Participació sin arcos (`686:9400`) e ilustración móvil de Urbanisme (`686:9652`) | No están en el paquete. Se usa la que hay. Hueco para la agencia |
| Acordeón cerrado frente a abierto en la captura | Paquete §9. Captura comparable: `home-390-servei-obert` |

**Alto total:** 5189 frente a 5248 a 1440 (tras T7).

## 7. Pendientes y supuestos

- **Del paquete:**
  - «reglaa ments» (Administració deliberativa) se deja tal cual.
  - Las intros de Equip y Formem part repiten la de Urbanisme.
  - La agencia sustituirá una cifra de Trajectòria.
- **Visor:**
  - Los proyectos 2 y 3 solo tienen título, cliente e imagen; lo demás no se pinta.
  - Reparto de los párrafos del POUM: 1 en `el_repte` y 2 en `que_vam_fer`. Es un supuesto.
  - «Copiar enllaç» no da aviso visible.
- **Proyectos relacionados:** los tres son los mismos en los 5 servicios, como en los paneles del Figma.
- **Para Misha** ([framework-ui.md](../06-framework/framework-ui.md) §10):
  - F29 · Espacios de «Formem part»;
  - F30 · Texto de cifras y nombres del equipo en móvil;
  - F31 · Botón del hero en el primer pantallazo de escritorio;
  - F32 · Logo de XES en alta resolución (el archivo de 68 × 68 se ve borroso ampliado a 104);
  - los P1 de contraste (ocre de 12 px y F04).
- **Abiertos de arquitectura:**
  - A12 · Destino de «Newsletter»;
  - A15 · Contexto del visor fuera de un servicio;
  - A18 · Destinos internos.
- **Enlaces entre maquetas (T6):** En la maqueta, los enlaces internos llevan a las otras maquetas; en WordPress serán las URLs reales de la fila de [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv). Índice: [index.html](index.html) ([index.md](index.md)).

## 8. Evolución del framework

Todo lo que faltaba se ha añadido al framework (C4). Esta plantilla no tiene decisiones locales.

| Detección (medida frente al Figma) | Cambio en [framework.css](../06-framework/framework.css) |
| --- | --- |
| Pestañas a 56 de paso (Figma 52) | `.pestanyes--js .pestanyes__llista` sin `gap` |
| Texto de «Què oferim» a 50 (Figma 42/44) | `.llista-numerada__element` con `column-gap` de 16 |
| Cifras y nombres: Cos Gran en desktop, Cos en móvil | Variante nueva `.t-cos-gran@d` (tipografía, §4) |
| Ilustración del hero móvil 320 × 318 (caja 320 × 266) | Token `--portada-il-lustracio-alcada` (266 móvil, `auto` desktop); `object-fit: contain`; margen 56 |
| Filas del acordeón demasiado altas | `.pestanyes__boto` con `padding-block` de 16 (filas de 102 con dos líneas) |
| F83 · A (2026-12-16): el nombre del acordeón de móvil era otra versión de la lista de pestañas | `.pestanyes__nom` pasa a ser `.llista-pestanyes__pestanya` (relleno 12 en lugar de 16; abierto = amarilla). Cambia el alto de la fila en móvil. Sin `ordre` (A55): el número es la posición |
| Espacios de cifra y persona en móvil | `.xifra__enllac` a 12 en móvil y `.persona__peu` a 8 en móvil y 16 en desktop |

**T7 · Correcciones de la revisión de fidelidad (T6).** Medidas en tinta frente a `658:2636` y `686:9963`; detalle en el [informe](qa/home/informe.md) §7.

| Corrección | Cambio |
| --- | --- |
| Logos que no llenan su caja (XES 68 frente a 104) | `.logotip > img` con `width` y `height` de la caja y `contain`: llenan 194 × 104 y amplían. En móvil no cambia |
| Divisor de Dates / Client del visor móvil en 20–369 | `.visor__dades` a sangre: margen `-var(--marge)` y relleno `var(--marge)`, como la imagen |
| Trajectòria: título → cifras 70, texto → círculo 32, círculo → botón 48 | `.reixa--xifres` con `padding-block: var(--space-16)` y `.xifra__enllac` a `var(--space-16)` en desktop |
| Què fem: cabecera → pestañas 16 de más; ilustración 23 alta | `--seccio-cos-gap` nuevo (`.seccio__cos` lo usa; `.quadern` lo pone a `var(--space-32)`) e ilustración a `calc(var(--space-48) + var(--space-24))` |

Documentado en [framework-ui.md](../06-framework/framework-ui.md): cabecera y lista `@d`.

## 9. Motion

- Solo la subida de la hoja del visor en móvil: 0,3 s (DESIGN §7).
- Con `prefers-reduced-motion: reduce` no hay ninguna animación ni transición (verificado).
- Las pestañas, el acordeón y el carrusel no llevan animación.
- Sin JS, todo el contenido se ve.

## 10. Comprobaciones

**Cuentas del CSS:**
- **Letra:** las propiedades de letra solo están en §4 Tipografía. Fuera de ella solo hay:
  - los `@font-face`;
  - 2 `inherit` en el reset de `button`;
  - 1 `font-variant-numeric: tabular-nums` en la lista numerada (cifras de igual ancho).
- **clamp():** 4 reales.
- **px:** 0 fuera de tokens, salvo los `@media (min-width: 1024px)`.

**QA:** pruebas, detector y preflight en el [informe](qa/home/informe.md).

**Capturas** en [qa/home/](qa/home/):
- `home-1440.jpg`, `home-1024.jpg`, `home-390.jpg` y `home-390-servei-obert.jpg`;
- `visor-1440.png`, `visor-390.png`, `carrusel-390.png` y `menu-390.png`.

**Pendiente:** la revisión de fidelidad independiente (`revisar-fidelidad-visual`) en una sesión nueva.
