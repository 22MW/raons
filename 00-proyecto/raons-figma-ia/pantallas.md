# Pantallas: qué es cada una y dónde va

Documento de referencia para el desarrollador. Fuente única de verdad: **el Figma («Raons Site», páginas «Desarrollo» y «Mobile»)**, congelado en estos ficheros.

## Reglas

1. **El diseño web debe quedar ajustado al Figma al máximo.** Las capturas de `capturas/` son la referencia visual y los PDFs de la agencia la referencia técnica.
2. **No inventar nada.** Ni textos, ni colores, ni secciones, ni animaciones, ni campos, ni funcionalidades que no estén en el diseño o en las decisiones cerradas de este documento. Si algo falta, es ambiguo o se te ocurre una mejora: **parar y preguntar a Misha antes de hacerlo.** El cliente es muy exigente con el diseño.
3. No implementar capas marcadas «(antic)», «eliminat» o «proposta Claude»: son restos del diseño. Si el documento de la agencia y el Figma no coinciden, manda el Figma.
4. Textos: usar los de `textos-completos/` (extraídos del PDF, completos). Ojo: puede haber erratas del diseño (ver más abajo); NO corregirlas por cuenta propia, preguntar.

## Cómo leer cada ficha

- **Captura**: imagen de referencia. **Textos**: texto completo (`textos-completos/`) y estructura de capas con ids de nodo de Figma (`textos/`).
- **Imágenes / SVG**: ficheros de `imagenes/` y `svg/` que aparecen en esa pantalla.

## Correcciones de texto decididas por Misha

El diseño tiene erratas. Decisión: se escriben en catalán correcto (no se copia la errata):

- «La nostra **trayectoria**» → «La nostra **trajectòria**» (Home).
- «**Transparencia**» → «**Transparència**» (Home, botón de la sección de trajectòria).
- «**Monografico**» → «**Monogràfic**» (franja destacada de la Home).
- «**QuÈ** oferim» → «**Què** oferim» (la etiqueta se muestra en mayúsculas por CSS, no por el texto).
Cualquier otra errata que se encuentre: NO corregirla sin preguntar a Misha.

## Pendientes de respuesta de la agencia (copiar el diseño tal cual mientras tanto)

- Título del 6.º eje de «La nostra metodologia» (ahora repite «Anàlisi i visualització de dades»).
- Los títulos de los 3 «Projectes destacats de l’any» de la Memòria no coinciden con los de esas mismas fotos en la Home (probablemente relleno).

## Índice

| Pantalla | Nodo Figma | Captura |
| --- | --- | --- |
| [Home (desktop)](#desktop-v2-01-home-658-2636) | `658:2636` | 1440×5248 |
| [Panel «Què fem» · Urbanisme participatiu](#desktop-llista-panell-urbanisme-participatiu-686-8806) | `686:8806` | 1344×1006 |
| [Panel «Què fem» · Disseny col·laboratiu d’equipaments](#desktop-llista-panell-disseny-col-laboratiu-d-equipaments-686-8920) | `686:8920` | 1344×790 |
| [Panel «Què fem» · Administració deliberativa](#desktop-llista-panell-administracio-deliberativa-686-9102) | `686:9102` | 1344×996 |
| [Panel «Què fem» · Sostenibilitat i ciència ciutadana](#desktop-llista-panell-sostenibilitat-i-ciencia-ciutadana-686-9263) | `686:9263` | 1344×823 |
| [Panel «Què fem» · Participació ciutadana](#desktop-llista-panell-participacio-ciutadana-686-9400) | `686:9400` | 1344×942 |
| [Pop-up de proyecto (desktop)](#desktop-v2-02-pop-up-projecte-658-2942) | `658:2942` | 1440×900 |
| [Transparència · todo plegado (desktop)](#desktop-v2-03-transparencia-658-4492) | `658:4492` | 1440×3527 |
| [Transparència · un apartado abierto (desktop)](#desktop-v2-03-transparencia-658-2989) | `658:2989` | 1440×9384 |
| [Transparència · todo abierto (desktop)](#desktop-v2-03-transparencia-658-3592) | `658:3592` | 1440×15201 |
| [Memòria anual 2025 (desktop)](#desktop-v2-04-memoria-2025-658-4886) | `658:4886` | 1440×5806 |
| [Artículo (desktop)](#desktop-v2-05-article-658-5106) | `658:5106` | 1440×6836 |
| [Monogràfics · listado (desktop)](#desktop-v2-06-monografics-feed-658-5245) | `658:5245` | 1440×2638 |
| [Monogràfic · plantilla SIN contenido destacado (desktop)](#desktop-v2-07-monografic-plantilla-658-5387) | `658:5387` | 1440×2983 |
| [Monogràfic · plantilla CON contenido destacado (desktop)](#desktop-v2-07-monografic-amb-destacat-plantilla-658-5579) | `658:5579` | 1440×3743 |
| [Home (móvil)](#mobile-01-home-686-9619) | `686:9619` | 390×7455 |
| [Menú abierto (móvil)](#mobile-00-menu-obert-686-9904) | `686:9904` | 390×844 |
| [Menu_Nav (índice flotante de Transparència, móvil)](#mobile-menu-nav-682-8229) | `682:8229` | 310×418 |
| [Visor de proyecto · bottom sheet (móvil)](#mobile-02-projecte-viewport-full-sheet-686-9963) | `686:9963` | 390×844 |
| [Visor de proyecto · pantalla completa (móvil)](#mobile-02-projecte-pantalla-completa-scroll-sencer-686-9936) | `686:9936` | 390×1414 |
| [Transparència · plegado (móvil)](#mobile-03-transparencia-tancat-686-9993) | `686:9993` | 390×3593 |
| [Transparència · todo desplegado (móvil)](#mobile-03-transparencia-tot-desplegat-715-946) | `715:946` | 390×15524 |
| [Memòria anual 2025 (móvil)](#mobile-04-memoria-2025-715-1786) | `715:1786` | 390×6268 |
| [Artículo (móvil)](#mobile-05-article-715-1472) | `715:1472` | 390×5900 |
| [Monogràfics · listado (móvil)](#mobile-06-monografics-feed-715-1597) | `715:1597` | 390×3400 |
| [Monogràfic · plantilla con destacado (móvil)](#mobile-07-monografic-amb-destacat-plantilla-715-1680) | `715:1680` | 390×3846 |

## <a id="desktop-v2-01-home-658-2636"></a>Home (desktop)

- **Nodo Figma:** `658:2636` · **URL / uso:** / (portada)
- **Captura:** `capturas/desktop/desktop-v2-01-home-658-2636.jpg` (1440×5248)
- **Textos:** `textos-completos/desktop-v2-01-home-658-2636.txt` · estructura de capas: `textos/desktop-v2-01-home-658-2636.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-3-protegim-escoles.jpg`, `urbanisme-2-taules-ciutadanes-barcelona.jpg`, `urbanisme-1-poum-tarragona.jpg`; `imagenes/equipo/` → `uri-josa.jpg`, `renata-pasero.jpg`, `oriol-agullo.jpg`, `maria-vila.jpg`, `maria-barenys.jpg`, `andres-martinez-de-la-riva.jpg`, `lucia-zandigiacomi.jpg`, `alicia-calvo.jpg`, `carlos-lopez.jpg`; `imagenes/logos-formem-part/` → `cel-coop.jpg`, `pamapam.png`, `compromis-22.png`, `oidp.png`, `som-energia.png`, `som-coop-federada.png`, `xes.png`, `barcelona-mes-sostenible.png`, `coop57.png`, `arquitecturas-colectivas.png`
- **SVG:** `svg/home-hero-ilustracion.svg` (hero), `svg/home-quefem-urbanisme-ilustracion.svg` (ilustración del primer servicio), `svg/icono-boton-flecha-circulo.svg` (botón flecha)

Página de inicio. Orden de secciones (según capas de Figma): cabecera con logo y botones «Transparència» y «Monogràfics» → franja «Article» destacado (amarilla) y franja «Monogràfic» destacado (oscura) → 01 Hero → 02 Serveis («Què fem») → 03 Trajectòria → 04 Equip («Un equip plural», 9 personas) → 05 Xarxes («Formem part», 10 logos) → 07 Footer.

- «Què fem» (sección 02) es una lista vertical de 5 servicios a la izquierda y un panel a la derecha que cambia según el servicio seleccionado: los 5 estados están en las capturas `desktop-llista-panell-…` de más abajo. En desktop el primer servicio va abierto por defecto.
- Cada panel de servicio: título, descripción, «Què oferim» (lista numerada), ilustración y 3 proyectos relacionados (al hacer clic abren el visor de proyecto, ver «Pop-up projecte»).
- Botón «Catàleg Serveis PDF» junto al título de «Què fem».
- Equipo: foto + nombre + iconos (LinkedIn y enlace). Las fotos originales son 3:2 (2000×1333) y en el diseño se muestran recortadas en vertical; el encuadre exacto es el de la captura.
- Logos «Formem part»: se muestran en gris/atenuados en el diseño; las imágenes que hay en el PDF son de baja resolución (pendiente de que el cliente entregue SVG).

## <a id="desktop-llista-panell-urbanisme-participatiu-686-8806"></a>Panel «Què fem» · Urbanisme participatiu

- **Nodo Figma:** `686:8806` · **URL / uso:** No es página: es un estado de la sección «Què fem» de la Home
- **Captura:** `capturas/desktop/desktop-llista-panell-urbanisme-participatiu-686-8806.jpg` (1344×1006)
- **Textos:** `textos-completos/desktop-llista-panell-urbanisme-participatiu-686-8806.txt` · estructura de capas: `textos/desktop-llista-panell-urbanisme-participatiu-686-8806.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-3-protegim-escoles.jpg`, `urbanisme-2-taules-ciutadanes-barcelona.jpg`, `urbanisme-1-poum-tarragona.jpg`
- **SVG:** `svg/panel-urbanisme-participatiu-ilustracion.svg`

Estado de la sección «Què fem» de la Home con este servicio seleccionado (lista de 5 servicios + panel).

- No crear una página por servicio: son pestañas de la Home (en móvil, un acordeón: ver `mobile-01-home`).

## <a id="desktop-llista-panell-disseny-col-laboratiu-d-equipaments-686-8920"></a>Panel «Què fem» · Disseny col·laboratiu d’equipaments

- **Nodo Figma:** `686:8920` · **URL / uso:** No es página: es un estado de la sección «Què fem» de la Home
- **Captura:** `capturas/desktop/desktop-llista-panell-disseny-col-laboratiu-d-equipaments-686-8920.jpg` (1344×790)
- **Textos:** `textos-completos/desktop-llista-panell-disseny-col-laboratiu-d-equipaments-686-8920.txt` · estructura de capas: `textos/desktop-llista-panell-disseny-col-laboratiu-d-equipaments-686-8920.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-3-protegim-escoles.jpg`, `urbanisme-2-taules-ciutadanes-barcelona.jpg`, `urbanisme-1-poum-tarragona.jpg`
- **SVG:** `svg/panel-disseny-colaboratiu-ilustracion.svg`

Estado de la sección «Què fem» de la Home con este servicio seleccionado (lista de 5 servicios + panel).

- No crear una página por servicio: son pestañas de la Home (en móvil, un acordeón: ver `mobile-01-home`).

## <a id="desktop-llista-panell-administracio-deliberativa-686-9102"></a>Panel «Què fem» · Administració deliberativa

- **Nodo Figma:** `686:9102` · **URL / uso:** No es página: es un estado de la sección «Què fem» de la Home
- **Captura:** `capturas/desktop/desktop-llista-panell-administracio-deliberativa-686-9102.jpg` (1344×996)
- **Textos:** `textos-completos/desktop-llista-panell-administracio-deliberativa-686-9102.txt` · estructura de capas: `textos/desktop-llista-panell-administracio-deliberativa-686-9102.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-3-protegim-escoles.jpg`, `urbanisme-2-taules-ciutadanes-barcelona.jpg`, `urbanisme-1-poum-tarragona.jpg`
- **SVG:** `svg/panel-administracio-deliberativa-ilustracion.svg`

Estado de la sección «Què fem» de la Home con este servicio seleccionado (lista de 5 servicios + panel).

- No crear una página por servicio: son pestañas de la Home (en móvil, un acordeón: ver `mobile-01-home`).

## <a id="desktop-llista-panell-sostenibilitat-i-ciencia-ciutadana-686-9263"></a>Panel «Què fem» · Sostenibilitat i ciència ciutadana

- **Nodo Figma:** `686:9263` · **URL / uso:** No es página: es un estado de la sección «Què fem» de la Home
- **Captura:** `capturas/desktop/desktop-llista-panell-sostenibilitat-i-ciencia-ciutadana-686-9263.jpg` (1344×823)
- **Textos:** `textos-completos/desktop-llista-panell-sostenibilitat-i-ciencia-ciutadana-686-9263.txt` · estructura de capas: `textos/desktop-llista-panell-sostenibilitat-i-ciencia-ciutadana-686-9263.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-3-protegim-escoles.jpg`, `urbanisme-2-taules-ciutadanes-barcelona.jpg`, `urbanisme-1-poum-tarragona.jpg`
- **SVG:** `svg/panel-sostenibilitat-ilustracion.svg`

Estado de la sección «Què fem» de la Home con este servicio seleccionado (lista de 5 servicios + panel).

- No crear una página por servicio: son pestañas de la Home (en móvil, un acordeón: ver `mobile-01-home`).

## <a id="desktop-llista-panell-participacio-ciutadana-686-9400"></a>Panel «Què fem» · Participació ciutadana

- **Nodo Figma:** `686:9400` · **URL / uso:** No es página: es un estado de la sección «Què fem» de la Home
- **Captura:** `capturas/desktop/desktop-llista-panell-participacio-ciutadana-686-9400.jpg` (1344×942)
- **Textos:** `textos-completos/desktop-llista-panell-participacio-ciutadana-686-9400.txt` · estructura de capas: `textos/desktop-llista-panell-participacio-ciutadana-686-9400.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-3-protegim-escoles.jpg`, `urbanisme-2-taules-ciutadanes-barcelona.jpg`, `urbanisme-1-poum-tarragona.jpg`
- **SVG:** `svg/panel-participacio-ciutadana-ilustracion.svg`

Estado de la sección «Què fem» de la Home con este servicio seleccionado (lista de 5 servicios + panel).

- No crear una página por servicio: son pestañas de la Home (en móvil, un acordeón: ver `mobile-01-home`).

## <a id="desktop-v2-02-pop-up-projecte-658-2942"></a>Pop-up de proyecto (desktop)

- **Nodo Figma:** `658:2942` · **URL / uso:** /projectes/nom-del-projecte/ (propuesta de la agencia): abre la Home con el visor abierto; la URL se actualiza con History API
- **Captura:** `capturas/desktop/desktop-v2-02-pop-up-projecte-658-2942.jpg` (1440×900)
- **Textos:** `textos-completos/desktop-v2-02-pop-up-projecte-658-2942.txt` · estructura de capas: `textos/desktop-v2-02-pop-up-projecte-658-2942.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-1-poum-tarragona.jpg`
- **SVG:** —

Visor de proyecto: pop-up ajustado a la pantalla con scroll interno. Se abre desde los «Projectes relacionats» de cada servicio.

- En móvil es un «bottom sheet» (ver `mobile-02-projecte-…`).
- Cada proyecto: cliente, fechas y descripción (ver textos completos).

## <a id="desktop-v2-03-transparencia-658-4492"></a>Transparència · todo plegado (desktop)

- **Nodo Figma:** `658:4492` · **URL / uso:** /transparencia/ (propuesta de la agencia)
- **Captura:** `capturas/desktop/desktop-v2-03-transparencia-658-4492.jpg` (1440×3527)
- **Textos:** `textos-completos/desktop-v2-03-transparencia-658-4492.txt` · estructura de capas: `textos/desktop-v2-03-transparencia-658-4492.md`
- **Imágenes:** —
- **SVG:** —

Página de transparencia con todos los apartados plegados. Índice fijo (sticky) a la izquierda + apartados plegables: Els nostres fonaments, La nostra metodologia, Memòries (destacat), Premis i reconeixements, El nostre equip, La nostra organització, Les nostres finances, Documentació.

- Las tres capturas de Transparència son estados de la misma página: plegado (658:4492), un apartado abierto (658:2989) y todo abierto (658:3592).

## <a id="desktop-v2-03-transparencia-658-2989"></a>Transparència · un apartado abierto (desktop)

- **Nodo Figma:** `658:2989` · **URL / uso:** /transparencia/ (propuesta de la agencia)
- **Captura:** `capturas/desktop/desktop-v2-03-transparencia-658-2989.jpg` (1440×9384)
- **Textos:** `textos-completos/desktop-v2-03-transparencia-658-2989.txt` · estructura de capas: `textos/desktop-v2-03-transparencia-658-2989.md`
- **Imágenes:** `imagenes/transparencia-ilustraciones/` → `02-visio.png`, `03-valors.png`, `01-missio.png`, `07-eix-estrategia-de-comunicacio.png`, `06-eix-coordinacio-i-acompanyament.png`, `05-eix-treball-collaboratiu-i-co-creacio.png`, `04-eix-activacio-agents-i-dinamitzacio.png`, `09-eix-analisi-i-visualitzacio-de-dades-DUPLICADO.png`, `08-eix-analisi-i-visualitzacio-de-dades.png`; `imagenes/equipo/` → `foto-grupal-equipo.jpg`
- **SVG:** —

Mismo contenido que el estado plegado, con un apartado abierto.

- Ver nota en 658:4492. Las capas marcadas «(antic)» o «proposta Claude» NO se implementan.

## <a id="desktop-v2-03-transparencia-658-3592"></a>Transparència · todo abierto (desktop)

- **Nodo Figma:** `658:3592` · **URL / uso:** /transparencia/ (propuesta de la agencia)
- **Captura:** `capturas/desktop/desktop-v2-03-transparencia-658-3592.jpg` (1440×15201)
- **Textos:** `textos-completos/desktop-v2-03-transparencia-658-3592.txt` · estructura de capas: `textos/desktop-v2-03-transparencia-658-3592.md`
- **Imágenes:** `imagenes/transparencia-ilustraciones/` → `02-visio.png`, `03-valors.png`, `01-missio.png`, `07-eix-estrategia-de-comunicacio.png`, `06-eix-coordinacio-i-acompanyament.png`, `05-eix-treball-collaboratiu-i-co-creacio.png`, `04-eix-activacio-agents-i-dinamitzacio.png`, `09-eix-analisi-i-visualitzacio-de-dades-DUPLICADO.png`, `08-eix-analisi-i-visualitzacio-de-dades.png`; `imagenes/equipo/` → `foto-grupal-equipo.jpg`
- **SVG:** —

Mismo contenido, todos los apartados abiertos (incluye «La nostra metodologia» con sus 6 ejes y las ilustraciones).

- «La nostra metodologia» dice «sis eixos» pero el 5.º y el 6.º llevan el mismo título («Anàlisi i visualització de dades»). DECISIÓN: copiar tal cual y dejarlo marcado como PENDIENTE; Misha pregunta a la agencia el título del 6.º eje (la agencia ya lo lista como contenido de relleno).

## <a id="desktop-v2-04-memoria-2025-658-4886"></a>Memòria anual 2025 (desktop)

- **Nodo Figma:** `658:4886` · **URL / uso:** /memories/2025/ (propuesta de la agencia; una página por año)
- **Captura:** `capturas/desktop/desktop-v2-04-memoria-2025-658-4886.jpg` (1440×5806)
- **Textos:** `textos-completos/desktop-v2-04-memoria-2025-658-4886.txt` · estructura de capas: `textos/desktop-v2-04-memoria-2025-658-4886.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-3-protegim-escoles.jpg`, `urbanisme-2-taules-ciutadanes-barcelona.jpg`, `urbanisme-1-poum-tarragona.jpg`, `memoria-fites-cartell.jpg`, `memoria-patis-entrevista.jpg`, `memoria-cercle-de-persones-hero.jpg`
- **SVG:** `svg/memoria-grafic-equip.svg`, `-equitat`, `-fons-ingressos`, `-financament`, `-projectes`, `-cooperacio`, `-clients`, `-pressupost`

Página de una memoria anual. Orden: cabecera con imagen grande → barra «Totes les memòries» + botón «PDF» → 01 Benvinguda → 02 Dades (8 gráficos) → dos bloques destacados siempre presentes: A «Monogràfic de l’any» (fondo oscuro) y B «Reflexió de l’any» (fondo claro) → 04 Projectes destacats (3) → 05 Fites de l’any (4) → selector de otras memorias (botones por año) → 06 Gràcies / cierre (activable en cada memoria) → 07 Footer.

- 8 gráficos de datos (7 donuts y 1 de barras): SVG exportados en `svg/memoria-grafic-*.svg` (referencia exacta de formas y colores; los números van dentro como trazados, no como texto).
- DECISIONES: los bloques A y B van SIEMPRE en todas las memorias (campos «destacado A» y «destacado B» de la memòria). El cierre «Gràcies» es ACTIVABLE en cada memoria (interruptor en el editor; el texto de agradecimiento se escribe en cada memoria).
- Botón «PDF»: la descarga con PDF generado automáticamente es el opcional «PDF automático de cada memoria»; ver sección de opcionales.
- Si hay más de 4 botones de año, «uno debajo de otro» (respuesta de la agencia; pendiente de aclarar si es otra fila de 4 o lista vertical).

## <a id="desktop-v2-05-article-658-5106"></a>Artículo (desktop)

- **Nodo Figma:** `658:5106` · **URL / uso:** /articles/nom-de-l-article/ (URL propuesta por la agencia; artículos nativos de WordPress)
- **Captura:** `capturas/desktop/desktop-v2-05-article-658-5106.jpg` (1440×6836)
- **Textos:** `textos-completos/desktop-v2-05-article-658-5106.txt` · estructura de capas: `textos/desktop-v2-05-article-658-5106.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-3-protegim-escoles.jpg`, `urbanisme-1-poum-tarragona.jpg`, `memoria-fites-cartell.jpg`, `memoria-patis-entrevista.jpg`, `memoria-cercle-de-persones-hero.jpg`
- **SVG:** —

Plantilla de artículo: 01 Capçalera (título, entradilla, imagen principal) → 02 Cos article (bloques limitados del editor) → 03 Final article → 07 Footer.

- Campos acordados con la agencia: título, subtítulo (entradilla), imagen principal y un conjunto limitado de bloques del editor.

## <a id="desktop-v2-06-monografics-feed-658-5245"></a>Monogràfics · listado (desktop)

- **Nodo Figma:** `658:5245` · **URL / uso:** /monografics/ (propuesta de la agencia)
- **Captura:** `capturas/desktop/desktop-v2-06-monografics-feed-658-5245.jpg` (1440×2638)
- **Textos:** `textos-completos/desktop-v2-06-monografics-feed-658-5245.txt` · estructura de capas: `textos/desktop-v2-06-monografics-feed-658-5245.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `monografic-3-deliberar.jpg`, `monografic-6-espais-en-disputa.jpg`, `monografic-4-jugar-el-barri.jpg`, `monografic-1-habitar-en-comu.jpg`, `monografic-5-transicions-de-proximitat.jpg`, `monografic-2-la-ciutat-que-cuida.jpg`
- **SVG:** —

Listado de monogràfics: navegación sticky → 01 Capçalera → 04 Llista de monogràfics (6 en el diseño) → 07 Footer.

- Acordado: en cualquier página de monogràfics el botón «Monogràfics» de la cabecera pasa a ser «Home» (comprobar en la captura).

## <a id="desktop-v2-07-monografic-plantilla-658-5387"></a>Monogràfic · plantilla SIN contenido destacado (desktop)

- **Nodo Figma:** `658:5387` · **URL / uso:** /monografics/habitar-en-comu/ (ejemplo de la agencia)
- **Captura:** `capturas/desktop/desktop-v2-07-monografic-plantilla-658-5387.jpg` (1440×2983)
- **Textos:** `textos-completos/desktop-v2-07-monografic-plantilla-658-5387.txt` · estructura de capas: `textos/desktop-v2-07-monografic-plantilla-658-5387.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-3-protegim-escoles.jpg`, `urbanisme-1-poum-tarragona.jpg`, `memoria-fites-cartell.jpg`, `memoria-patis-entrevista.jpg`, `memoria-cercle-de-persones-hero.jpg`, `monografic-3-deliberar.jpg`, `monografic-recurs-miniatura.jpg`
- **SVG:** —

Plantilla de un monogràfic sin bloque destacado: navegación sticky con «color d’edició» → 01 Capçalera → 02 Presentació → continuts (rejilla de piezas: Article, Entrevista, Eina oberta, Vídeo, Guia…) → 07 Footer.

- Cada monogràfic tiene su «color d’edició» (colorea navegación y cabecera): es un campo por monogràfic.
- Los recursos pertenecen a cada monogràfic (máx. 6–8).
- La capa «06 · Arxiu visual · eliminat» está eliminada: NO se implementa.

## <a id="desktop-v2-07-monografic-amb-destacat-plantilla-658-5579"></a>Monogràfic · plantilla CON contenido destacado (desktop)

- **Nodo Figma:** `658:5579` · **URL / uso:** /monografics/habitar-en-comu/ (ejemplo de la agencia)
- **Captura:** `capturas/desktop/desktop-v2-07-monografic-amb-destacat-plantilla-658-5579.jpg` (1440×3743)
- **Textos:** `textos-completos/desktop-v2-07-monografic-amb-destacat-plantilla-658-5579.txt` · estructura de capas: `textos/desktop-v2-07-monografic-amb-destacat-plantilla-658-5579.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-3-protegim-escoles.jpg`, `urbanisme-1-poum-tarragona.jpg`, `memoria-fites-cartell.jpg`, `memoria-patis-entrevista.jpg`, `memoria-cercle-de-persones-hero.jpg`, `monografic-3-deliberar.jpg`, `monografic-recurs-miniatura.jpg`
- **SVG:** —

Igual que la anterior más el bloque «04 · Contingut destacat · Opció A (article)».

- Si un monogràfic no tiene contenido destacado, el bloque simplemente no se muestra.

## <a id="mobile-01-home-686-9619"></a>Home (móvil)

- **Nodo Figma:** `686:9619` · **URL / uso:** / (portada)
- **Captura:** `capturas/mobile/mobile-01-home-686-9619.jpg` (390×7455)
- **Textos:** `textos-completos/mobile-01-home-686-9619.txt` · estructura de capas: `textos/mobile-01-home-686-9619.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-3-protegim-escoles.jpg`, `urbanisme-2-taules-ciutadanes-barcelona.jpg`, `urbanisme-1-poum-tarragona.jpg`; `imagenes/equipo/` → `uri-josa.jpg`, `renata-pasero.jpg`, `oriol-agullo.jpg`, `maria-vila.jpg`, `maria-barenys.jpg`, `andres-martinez-de-la-riva.jpg`, `lucia-zandigiacomi.jpg`, `alicia-calvo.jpg`, `carlos-lopez.jpg`; `imagenes/logos-formem-part/` → `cel-coop.jpg`, `pamapam.png`, `compromis-22.png`, `oidp.png`, `som-energia.png`, `som-coop-federada.png`, `xes.png`, `barcelona-mes-sostenible.png`, `coop57.png`, `arquitecturas-colectivas.png`
- **SVG:** —

Home en móvil: franja «Article» destacado → 01 Hero → 02 Serveis como ACORDEÓN (cerrado por defecto, sin autocierre) → 03 Trajectòria → 04 Equip → 05 Xarxes → 07 Footer.

- En móvil hay una sola franja destacada (en desktop hay dos): se replica tal cual el diseño.

## <a id="mobile-00-menu-obert-686-9904"></a>Menú abierto (móvil)

- **Nodo Figma:** `686:9904` · **URL / uso:** Menú de cabecera (todas las páginas)
- **Captura:** `capturas/mobile/mobile-00-menu-obert-686-9904.jpg` (390×844)
- **Textos:** `textos-completos/mobile-00-menu-obert-686-9904.txt` · estructura de capas: `textos/mobile-00-menu-obert-686-9904.md`
- **Imágenes:** —
- **SVG:** —

Menú desplegado a pantalla completa en móvil.

- Acordado: el menú es igual en todas las páginas salvo en Monogràfics, donde «Monogràfics» pasa a ser «Home».

## <a id="mobile-menu-nav-682-8229"></a>Menu_Nav (índice flotante de Transparència, móvil)

- **Nodo Figma:** `682:8229` · **URL / uso:** Solo Transparència (móvil)
- **Captura:** `capturas/mobile/mobile-menu-nav-682-8229.jpg` (310×418)
- **Textos:** `textos-completos/mobile-menu-nav-682-8229.txt` · estructura de capas: `textos/mobile-menu-nav-682-8229.md`
- **Imágenes:** —
- **SVG:** —

Botón flotante «Menu_Nav» con el índice de apartados de Transparència en móvil.


## <a id="mobile-02-projecte-viewport-full-sheet-686-9963"></a>Visor de proyecto · bottom sheet (móvil)

- **Nodo Figma:** `686:9963` · **URL / uso:** Mismo visor de proyecto, con URL propia
- **Captura:** `capturas/mobile/mobile-02-projecte-viewport-full-sheet-686-9963.jpg` (390×844)
- **Textos:** `textos-completos/mobile-02-projecte-viewport-full-sheet-686-9963.txt` · estructura de capas: `textos/mobile-02-projecte-viewport-full-sheet-686-9963.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-1-poum-tarragona.jpg`
- **SVG:** —

Visor de proyecto en móvil como bottom sheet.


## <a id="mobile-02-projecte-pantalla-completa-scroll-sencer-686-9936"></a>Visor de proyecto · pantalla completa (móvil)

- **Nodo Figma:** `686:9936` · **URL / uso:** Mismo visor de proyecto
- **Captura:** `capturas/mobile/mobile-02-projecte-pantalla-completa-scroll-sencer-686-9936.jpg` (390×1414)
- **Textos:** `textos-completos/mobile-02-projecte-pantalla-completa-scroll-sencer-686-9936.txt` · estructura de capas: `textos/mobile-02-projecte-pantalla-completa-scroll-sencer-686-9936.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-1-poum-tarragona.jpg`
- **SVG:** —

Estado a pantalla completa con scroll entero del visor (barra superior fija + contenido).


## <a id="mobile-03-transparencia-tancat-686-9993"></a>Transparència · plegado (móvil)

- **Nodo Figma:** `686:9993` · **URL / uso:** /transparencia/ (propuesta de la agencia)
- **Captura:** `capturas/mobile/mobile-03-transparencia-tancat-686-9993.jpg` (390×3593)
- **Textos:** `textos-completos/mobile-03-transparencia-tancat-686-9993.txt` · estructura de capas: `textos/mobile-03-transparencia-tancat-686-9993.md`
- **Imágenes:** —
- **SVG:** —

Apartados plegados, en lista con líneas separadoras y títulos grandes en dorado (sin fondos alternos).

- DECISIÓN CERRADA: esta es la versión válida (la de la página «Mobile» de Figma). Existe otra exportación de la página «Desarrollo» con fondos alternos beige/crema (`capturas/mobile/mobile-03-transparencia-tancat-686-9993__DESCARTADA.jpg`): NO usarla.

## <a id="mobile-03-transparencia-tot-desplegat-715-946"></a>Transparència · todo desplegado (móvil)

- **Nodo Figma:** `715:946` · **URL / uso:** /transparencia/ (propuesta de la agencia)
- **Captura:** `capturas/mobile/mobile-03-transparencia-tot-desplegat-715-946.jpg` (390×15524)
- **Textos:** `textos-completos/mobile-03-transparencia-tot-desplegat-715-946.txt` · estructura de capas: `textos/mobile-03-transparencia-tot-desplegat-715-946.md`
- **Imágenes:** `imagenes/transparencia-ilustraciones/` → `02-visio.png`, `03-valors.png`, `01-missio.png`, `07-eix-estrategia-de-comunicacio.png`, `06-eix-coordinacio-i-acompanyament.png`, `05-eix-treball-collaboratiu-i-co-creacio.png`, `04-eix-activacio-agents-i-dinamitzacio.png`, `09-eix-analisi-i-visualitzacio-de-dades-DUPLICADO.png`, `08-eix-analisi-i-visualitzacio-de-dades.png`; `imagenes/equipo/` → `foto-grupal-equipo.jpg`
- **SVG:** —

Todos los apartados abiertos; los apartados con subapartados llevan acordeones anidados.

- Los acordeones de móvil empiezan cerrados y no se autocierran.

## <a id="mobile-04-memoria-2025-715-1786"></a>Memòria anual 2025 (móvil)

- **Nodo Figma:** `715:1786` · **URL / uso:** /memories/2025/ (propuesta de la agencia)
- **Captura:** `capturas/mobile/mobile-04-memoria-2025-715-1786.jpg` (390×6268)
- **Textos:** `textos-completos/mobile-04-memoria-2025-715-1786.txt` · estructura de capas: `textos/mobile-04-memoria-2025-715-1786.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-3-protegim-escoles.jpg`, `urbanisme-2-taules-ciutadanes-barcelona.jpg`, `urbanisme-1-poum-tarragona.jpg`, `memoria-fites-cartell.jpg`, `memoria-patis-entrevista.jpg`, `memoria-cercle-de-persones-hero.jpg`
- **SVG:** —

Misma estructura que desktop: 01 Benvinguda, 02 Dades, bloques destacados A y B (siempre ambos), 04 Projectes, 05 Fites de l’any, 06 Tancament i xarxes (activable en cada memoria), 07 Footer.

- Los gráficos son los mismos 8 SVG de `svg/memoria-grafic-*.svg`. Mismas decisiones que en desktop: bloques A y B siempre; cierre activable.
- Si se descarga el PDF desde el móvil, el PDF mantiene el diseño de desktop (opcional 2).

## <a id="mobile-05-article-715-1472"></a>Artículo (móvil)

- **Nodo Figma:** `715:1472` · **URL / uso:** /articles/nom-de-l-article/ (propuesta de la agencia)
- **Captura:** `capturas/mobile/mobile-05-article-715-1472.jpg` (390×5900)
- **Textos:** `textos-completos/mobile-05-article-715-1472.txt` · estructura de capas: `textos/mobile-05-article-715-1472.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-3-protegim-escoles.jpg`, `urbanisme-1-poum-tarragona.jpg`, `memoria-fites-cartell.jpg`, `memoria-patis-entrevista.jpg`, `memoria-cercle-de-persones-hero.jpg`
- **SVG:** —

01 Capçalera, imagen principal sencera, 02 Cos article, 07 Footer.


## <a id="mobile-06-monografics-feed-715-1597"></a>Monogràfics · listado (móvil)

- **Nodo Figma:** `715:1597` · **URL / uso:** /monografics/ (propuesta de la agencia)
- **Captura:** `capturas/mobile/mobile-06-monografics-feed-715-1597.jpg` (390×3400)
- **Textos:** `textos-completos/mobile-06-monografics-feed-715-1597.txt` · estructura de capas: `textos/mobile-06-monografics-feed-715-1597.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `monografic-3-deliberar.jpg`, `monografic-6-espais-en-disputa.jpg`, `monografic-4-jugar-el-barri.jpg`, `monografic-1-habitar-en-comu.jpg`, `monografic-5-transicions-de-proximitat.jpg`, `monografic-2-la-ciutat-que-cuida.jpg`
- **SVG:** —

Navegación sticky, 01 Capçalera, 04 Llista de monogràfics, 07 Footer.


## <a id="mobile-07-monografic-amb-destacat-plantilla-715-1680"></a>Monogràfic · plantilla con destacado (móvil)

- **Nodo Figma:** `715:1680` · **URL / uso:** /monografics/habitar-en-comu/ (ejemplo de la agencia)
- **Captura:** `capturas/mobile/mobile-07-monografic-amb-destacat-plantilla-715-1680.jpg` (390×3846)
- **Textos:** `textos-completos/mobile-07-monografic-amb-destacat-plantilla-715-1680.txt` · estructura de capas: `textos/mobile-07-monografic-amb-destacat-plantilla-715-1680.md`
- **Imágenes:** `imagenes/fotos-proyectos/` → `urbanisme-3-protegim-escoles.jpg`, `urbanisme-1-poum-tarragona.jpg`, `memoria-fites-cartell.jpg`, `memoria-patis-entrevista.jpg`, `memoria-cercle-de-persones-hero.jpg`, `monografic-3-deliberar.jpg`, `monografic-recurs-miniatura.jpg`
- **SVG:** —

Navegación sticky con color d’edició, 01 Capçalera, 02 Presentació, 04 Contingut destacat, Continguts, Recursos per continuar, 07 Footer.

- En móvil solo existe la plantilla CON destacado. Si un monogràfic no lo tiene, ese bloque se quita (decisión de Misha).
