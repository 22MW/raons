> **Vigente · 2026-12-16 · Sustituye a la versión del 2026-12-15.** El orden de servicios y apartados pasa al «Ordre» nativo (A55); antes: A01–A11, A13 y A14 cerradas; F05, F10, F11 y F12 incorporadas.

# Wireframes — Raons (raons.coop)

> **INSTRUCCIÓN PARA GENERACIÓN VISUAL:** Este documento describe wireframes estructurales. Si se genera una representación visual, debe ser en ESCALA DE GRISES, con estilos mínimos, sin colores de marca ni diseño decorativo. Lo importante es mostrar la JERARQUÍA de elementos, el ORDEN de las secciones y la IMPORTANCIA relativa de cada bloque. Esto son wireframes de arquitectura, no diseño.

Estructura por plantilla, sacada del [paquete Figma](../00-proyecto/raons-figma-ia/) sin cambiarla (D02 · El paquete es la fuente; D09 · Diseño y textos tal cual). **No se añade ni se quita ninguna sección**: donde el método LMB sugeriría otra (FAQ, prueba social, migas), no se añade. La referencia visual exacta son las [capturas](../00-proyecto/raons-figma-ia/capturas/) a 1440 y 390 px; los textos, [textos-completos/](../00-proyecto/raons-figma-ia/textos-completos/); los nodos de sección salen de [textos/](../00-proyecto/raons-figma-ia/textos/).

Fuentes: Prompt = [PROMPT-agente-desarrollo.md](../00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) · Agencia = [documentación de la agencia](../00-proyecto/raons-figma-ia/documentacion-agencia/raons-web-documentacion-desarrollo.txt) · URLs = [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv). Los IDs `E..` remiten a «Editabilidad del contenido» de [arquitectura-datos.md](arquitectura-datos.md); estados y casos límite de cada pieza, en [sistema.md](sistema.md) §3.

Reglas comunes (Agencia «Layout»): desktop 1440, margen 48, columna izquierda 300 + 48 + panel 996; móvil 390, margen 20, una columna (la columna izquierda se reubica). Capas «(antic)», «eliminat» y «proposta Claude» no se construyen (Prompt §2.3).

---

## Piezas comunes

| Pieza | Desktop (1440) | Móvil (390) | Nodo · editable |
| --- | --- | --- | --- |
| Navegación | Sticky 92 px: logo a la izquierda; botones «Transparència» y «Monogràfics» | Sticky 72 px: logo y botón «Menú» | Captura de cada pantalla · E01 |
| Navegación Monogràfics | Fondo amarillo, «/ monogràfics» junto al logo; botones «Transparència» y «Home» | Amarilla + «Menú» | `658:5248`, `715:1598` · E01 |
| Menú móvil | — | Capa completa: «Tancar»; Transparència y Monogràfics con flecha; «Parlem del vostre projecte», CTA «Explica'ns el teu projecte», email · teléfono | `686:9904` (`686:9922`) · E01, E09 |
| Franja destacada | Bajo la nav: etiqueta, título, botón + flecha; toda la franja es enlace. Amarilla (Article) y oscura (Monogràfic) | Solo la primera franja activa (A09 · Dos franjas en desktop): etiqueta encima, solo flecha | `658:2656`, `661:6700`, `686:9637` · E02 |
| Pie | Oscuro: «Parlem del vostre projecte» + botón «Escriu-nos a hola@raons.coop»; 4 columnas (dirección y teléfono · LinkedIn, WhatsApp, Newsletter · secciones · legales); «raons.coop» 72 px | Apilado; enlaces 2 × 2; «raons.coop» 56 px | `661:6602`, `686:9880` · E09 |

Destino del CTA «Explica'ns el teu projecte»: `mailto:` al email de opciones (A18 · Destinos internos; sin formularios, Prompt §1). «Newsletter»: **A12 · Destino de «Newsletter», abierta**; mientras tanto el enlace del pie no lleva a ningún sitio (ver [seo-tecnico.md](seo-tecnico.md)).

---

## Home (`/`) — Home

**Objetivo:** que una administración entienda qué hace Raons y la contacte · **Perfil:** administraciones (prioritario), ciudadanía, red cooperativa · **CTA:** «Explica'ns el teu projecte» · **Modo:** PERSUADE (decidir con evidencia: servicios, proyectos, trayectoria, equipo y redes).
**Pantallas:** desktop `658:2636` + paneles `686:8806`, `686:8920`, `686:9102`, `686:9263`, `686:9400` · móvil `686:9619`.

1. **Franjas destacadas** (`658:2656`, `661:6700` · móvil `686:9637`) — Qué comunica: novedad (artículo o monogràfic). Función: llevar a contenido actual sin tapar el mensaje. Solo si están activas (Agencia «Franja destacada»); en desktop las dos a la vez (A09). E02.
2. **01 Hero** (`658:2664` · `686:9642`) — Contexto «Cooperativa d'Innovació Social Urbana», titular, intro y CTA; ilustración a la derecha (móvil: debajo del CTA). Función: decir quién es Raons y abrir el contacto. E03.
3. **02 Què fem** (`658:2679` · `686:9652`) — Título + «Catàleg Serveis PDF» (móvil: botón al final). Desktop: pestañas verticales (5 servicios «1 — Título», ilustración del servicio 300 × 300 debajo) + panel: título, descripción, «Què oferim» (lista numerada en 2 columnas), «Projectes relacionats» (3 tarjetas que abren el visor). Primer servicio activo. Móvil: acordeón cerrado por defecto y sin autocierre (Prompt §9); proyectos en carrusel con scroll-snap (F11 · Carrusel en móvil, no apilados). Reparto de «Què oferim» en 2 columnas: propuesta A16. Función: la oferta y su prueba. E04, E05.
4. **03 Trajectòria** (`658:2793` · `686:9762`) — Fondo oscuro, 4 cifras con texto (móvil 2 × 2), botón «Transparència». Función: confianza. E06.
5. **04 Un equip plural** (`658:2819` · `686:9784`) — Intro, 9 personas (foto, nombre, LinkedIn), 5 columnas (móvil 2), botón «Més sobre l'equip» → `/transparencia/#equip`. E07.
6. **05 Formem part** (`658:2891` · `686:9855`) — Intro + 10 logos atenuados, 6 columnas (móvil 3). E08.
7. **07 Pie** (`661:6602` · `686:9880`).

Notas: «Què fem» desktop abre el servicio 1; el orden de servicios lo da su «Ordre» nativo, que Raons cambia arrastrando en la lista (A55 · Orden nativo y arrastre en todos los tipos ordenables; oferta prioritaria `[pendiente]`, auditoría). Ancla `#que-fem` para el enlace «Serveis» del pie: propuesta A18 · Destinos internos sin fijar `[pendiente]`.

## Visor de proyecto (`/projectes/[nom]/`) — Single:Projecte

**Objetivo:** demostrar experiencia con un caso real · **Perfil:** administraciones · **CTA:** «Parlem del vostre projecte» (pie) · **Modo:** READ.
**Pantallas:** desktop `658:2942` (`658:2943`) · móvil hoja `686:9963` (`686:9964`) y pantalla completa `686:9936` (barra `686:9937`, contenido `686:9940`).

1. **Barra superior** — Desktop: Dates, Client (un solo texto para desktop y móvil, F10; Àmbit y Ubicació solo si hay dato) y cerrar. Móvil (fija): «Projecte 1 de 3 · [Servei]» + cerrar.
2. **Cabecera** — Servicio, título, subtítulo e imagen (móvil: título, subtítulo, imagen a sangre, datos en 2 columnas).
3. **Texto** — «El repte», «Què vam fer», cita y atribución (desktop: columna derecha con scroll interno).
4. **Barra inferior** — «Copiar enllaç» + anterior / siguiente (proyectos del mismo servicio, en círculo: F05).

Notas: visor único para Home y Memòria (Prompt §9). Entrada directa por URL: la Home con el visor abierto (A01 · URL de proyecto = Home con visor, ver [stack.md](stack.md)). Anterior/siguiente desde la Memòria y por URL directa: propuesta A15 · Contexto del visor `[pendiente]`.

## Transparència (`/transparencia/`) — Page

**Objetivo:** que la transparencia sea fácil de consultar y genere confianza · **Perfil:** quien evalúa a la cooperativa · **CTA:** «Parlem del vostre projecte» (pie) · **Modo:** OPERATE (encontrar un dato o documento concreto).
**Pantallas:** desktop plegado `658:4492`, un apartado abierto `658:2989`, todo abierto `658:3592` · móvil plegado `686:9993`, todo desplegado `715:946`, índice `682:8229`.

1. **Índice** — Desktop: lista sticky en la columna izquierda (activo en pill amarilla; capa `658:4843`, mal nombrada «Llista de serveis»). Móvil: botón flotante abajo a la izquierda que despliega chips (`682:8229`). El activo sigue al scroll. E11.
2. **01 Hero** (`658:4512` · móvil en `686:9993`) — Título «Una cooperativa d'iniciativa social», intro, «Origen i història» en 2 columnas, línea de tiempo (años; móvil vertical). E10.
3. **Apartados plegables**, en su «Ordre» nativo, que Raons cambia arrastrando en la lista (Prompt §5.3; A48, A55): Els nostres fonaments · La nostra metodologia · Memòries (oscuro, no se pliega) · Premis i reconeixements · El nostre equip (foto de grupo) · La nostra organització · Les nostres finances · Documentació. Cada uno: título + «+/−» + intro; dentro, subapartados cerrados con «+» y sus filas (formas 1–11). E11–E14.
4. **07 Pie** (`661:6427`).

Notas: comportamiento según Prompt §5.3 y §9 (todo cerrado, varios abiertos a la vez, ancla abre su apartado). En `658:4492` el orden es Metodologia antes que Fonaments y el índice repite «Fonaments»; en `658:3592` el orden es Fonaments, Metodologia: manda el «Ordre» nativo (A55) y el orden de §5.3. Los textos del índice («Qui en forma part»…) no coinciden con los títulos (punto abierto de la agencia): campo propio, A06 · Etiqueta del índice. Bloques sin acordeón: A07 · Sense capçalera. En móvil, `textos/mobile-03-…` indica 390 × 3754 (tamaño de la versión descartada): manda la captura válida de 390 × 3593 (Prompt §9).

## Memòria anual (`/memories/[any]/`) — Single:Memòria

**Objetivo:** rendir cuentas del año con datos claros · **Perfil:** quien consulta la transparencia, red cooperativa · **CTA:** «Parlem del vostre projecte» (pie) · **Modo:** READ.
**Pantallas:** desktop `658:4886` · móvil `715:1786`.

1. **Foto de cabecera** a sangre (1440 × 600; móvil 390 × 260).
2. **Barra sticky** — «Totes les memòries» (`/transparencia/#memories`, A18 · Destinos internos) · «PDF» + descarga.
3. **01 Benvinguda** (`658:4915` · `715:1812`) — etiqueta, título, texto, centrado.
4. **02 Dades** (`658:4921` · `715:1818`) — 8 gráficos (7 donuts, 1 barras) en 2 filas de 4 (móvil 2 columnas), con el dato también en texto; se dibujan desde `valors` (A10).
5. **Bloque A «Monogràfic de l'any»** (`658:4989` · `715:1885`, oscuro) y **Bloque B «Reflexió de l'any»** (`658:5000` · `715:1894`, claro) — siempre los dos (Prompt §9).
6. **04 Projectes destacats** (`658:5012` · `715:1903`) — 3 tarjetas que abren el visor.
7. **05 Fites de l'any** (`658:5036` · `715:1923`) — imagen + 4 hitos numerados.
8. **Navegación entre memorias** — anterior · siguiente («Memoria 2024 / Memoria 2026»); extremos y memoria única: A17 · Anterior/siguiente en los extremos.
9. **06 Gràcies** (`658:5075` · `715:1959`) — solo si está activado en esa memoria.
10. **07 Pie** (`658:5079` · `715:1963`).

E15. Notas: el Prompt (ficha 658:4886) habla de «botones por año» y de «uno debajo de otro» con más de 4; la captura muestra anterior · siguiente. Manda la captura; la regla de más de 4 queda `[pendiente]` (Prompt §10). Los «Projectes destacats» del diseño son relleno (Prompt §10).

## Artículo (`/articles/[nom]/`) — Single:Article

**Objetivo:** explicar un tema con criterio propio y llevar al contacto · **Perfil:** administraciones y red cooperativa · **CTA:** «Parlem del vostre projecte» (pie) · **Modo:** READ.
**Pantallas:** desktop `658:5106` · móvil `715:1472`.

1. **01 Capçalera** (`658:5126` · `715:1490`) — Desktop: columna «Compartir» sticky (LinkedIn, Copiar enllaç; `658:5127`) + título, fecha · autoría, entradilla, imagen 996 × 560 con pie. Móvil: «Compartir» arriba, título, fecha · autoría, entradilla; imagen a sangre (`715:1501`).
2. **02 Cos** (`658:5142` · `715:1505`) — bloques limitados (Prompt §3): párrafo, subtítulo, título de sección, imagen con pie, vídeo con pie, cita con atribución, medios en 2 y 3 columnas (móvil: carrusel de vídeos), lista numerada «Claus».
3. **03 Final** (`658:5205`, solo desktop) — categoría («Participació») y compartir (LinkedIn, X, Copiar enllaç).
4. **07 Pie** (`661:6577` · `715:1573`).

E16. Discrepancias (manda el Figma): la agencia dice «Compartir» al final en móvil, la captura móvil lo pone arriba; el «03 Final» no está en móvil; el desktop añade «X» solo en el final.

## Monogràfics (`/monografics/`) — Archive:Monogràfic

**Objetivo:** mostrar el pensamiento de Raons por temas · **Perfil:** ciudadanía, red cooperativa, administraciones · **CTA:** entrar en un monogràfic · **Modo:** EXPERIENCE.
**Pantallas:** desktop `658:5245` · móvil `715:1597`.

1. **Navegación Monogràfics** (`658:5248` · `715:1598`).
2. **01 Capçalera** (`658:5269` · `715:1617`) — fondo amarillo: «Una col·lecció editorial de Raons» y presentación. E18.
3. **04 Llista** (`658:5275` · `715:1619`) — una fila por monogràfic: imagen 300 × 200, título, descripción, flecha (móvil: tarjeta, imagen arriba). 6 en el diseño. E17.
4. **07 Pie** (`661:6477` · `715:1656`).

## Monogràfic (`/monografics/[nom]/`) — Single:Monogràfic, con y sin destacado

**Objetivo:** reunir artículos y recursos de un tema · **Perfil:** ciudadanía, red, administraciones · **CTA:** «Llegir l'article» · **Modo:** READ.
**Pantallas:** sin destacado `658:5387` · con destacado `658:5579` · móvil (solo con destacado) `715:1680`.

1. **Navegación** con color de edición (`658:5388` / `658:5580` · `715:1681`).
2. **01 Capçalera** (`658:5409` / `658:5601` · `715:1700`) — fondo de color hasta media imagen; título, subtítulo, imagen 996 × 560.
3. **02 Presentació** (`658:5424` / `658:5616` · `715:1704`) — «Sobre aquest monogràfic» + texto.
4. **04 Contingut destacat** (solo si hay: `658:5623` · `715:1707`) — oscuro: etiqueta, título, texto, «Llegir l'article», imagen vertical 420 × 520 (móvil horizontal).
5. **Continguts** (`658:5431` / `658:5639` · `715:1717`) — piezas en 2 columnas (móvil 1): tipo (Article, Entrevista, Eina oberta, Vídeo, Guia), título, autoría.
6. **Recursos per continuar** (mismo nodo desktop · `715:1726`) — filas: título, texto, formato (PDF · páginas) e icono. Máximo 6–8.
7. **Altres monogràfics** — franja amarilla: anterior · siguiente, por el orden manual (A13); extremos: A17 · Anterior/siguiente en los extremos.
8. **07 Pie** (`661:6552` / `661:6527` · `715:1762`).

E17. La capa «06 · Arxiu visual · eliminat» (`658:5539`, `658:5747`) no se construye.

## Páginas legales (`/avis-legal/`, `/politica-de-privadesa/`, `/politica-de-cookies/`) — Page

**Objetivo:** cumplir la ley · **Modo:** READ. **Sin pantalla en el Figma** `[pendiente]`: N04 · Páginas legales con su texto actual.

1. Navegación común. 2. Título de la página. 3. Texto actual (cuerpo nativo). 4. Pie.

Propuesta: título y cuerpo con los estilos de texto ya existentes (los del cuerpo del artículo), sin nada nuevo; se enseña a Misha antes de darla por buena. E19.

---

## Estructuras detectadas y carencias

- Entidades repetibles: Servei, Projecte, Persona, Article, Monogràfic, Memòria, Document, Apartat, Subapartat (Prompt §5.2–§5.3). Detalle en [arquitectura-datos.md](arquitectura-datos.md).
- Listado sin detalle: Servei (pestañas de la Home), Persona, Document, Apartat, Subapartat. Detalle sin listado propio: Projecte (en la Home) y Memòria (en Transparència). Artículos sin listado diseñado: `/articles/` no existe como página `[pendiente]`.
- Sin diseño: páginas legales y página 404 `[pendiente]`.

## Puntos abiertos

| Punto | Estado | Nota |
| --- | --- | --- |
| URL directa de un proyecto (Prompt §10) | **Decidido** (A01) | La Home con el visor abierto; canónica propia |
| Tablet 768–1199 (Prompt §4) | Provisional (Prompt §4, pendiente de la agencia) | Móvil hasta 1023 px; desktop desde 1024 (R02), columna izquierda a 240 px hasta 1199. No crea composiciones nuevas |
| Hover y foco (Prompt §4) | **Decidido** (H03 · Un solo hover en toda la web) y F02 | Hover único del framework: el icono invierte fondo y dibujo; en un botón con texto e icono solo cambia el icono; enlaces subrayados ([DESIGN.md](../05-diseno/DESIGN.md) §6). Foco de 2 px `ink/900` a 2 px y **claro sobre fondos oscuros** (F02 · Foco claro sobre oscuro) |
| `/butlleti-electronic/` y «Newsletter» | **Abierto** (A12 · Destino de «Newsletter») | Se pregunta a Raons. Hoy la página tiene un formulario de Ninja Forms, que choca con «Sin formularios» (Prompt §1). Opciones en [seo-tecnico.md](seo-tecnico.md) |
| Contexto del visor, columnas de «Què oferim», extremos de anterior/siguiente, destinos internos | Cerradas A15–A18 (2026-12-15) | En [sistema.md](sistema.md) §9 |
