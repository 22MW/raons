> **Vigente · 2026-12-15 · No sustituye a nada** (nuevo en T4; filas de Monogràfics en T3 y de la Memòria en T4 del plan sin parar).

# Mapeo de componentes y datos

De dónde saca cada componente del [framework](framework-ui.md) sus datos en el tema.
- Solo se usan campos de [arquitectura-datos.md](../03-arquitectura/arquitectura-datos.md); no se inventa ninguno.
- Las opciones globales son la Options Page «Opcions globals» (JetEngine).
- **Regla general de vacío:** un campo vacío no se pinta, ni su etiqueta ni su contenedor. Un bloque sin elementos no se pinta entero.
- Textos fijos de interfaz (como «Projectes relacionats» o «Copiar enllaç»): en la plantilla, en catalán.

| Componente · contexto | Entidad | Campos | Formato | Vacío / visibilidad |
| --- | --- | --- | --- | --- |
| `.capcalera` · todas | Menú nativo «Principal» | Enlaces del menú | `.boto--contorn` por enlace | Logo fijo (SVG del sprite) enlazado a `/` |
| `.menu-mobil` · todas, < 1024 | Menú «Principal» + opciones · Contacte | Enlaces; `email`, `telefon` | Enlaces `.t-titol` con flecha; CTA `mailto:` + `email` (A18, propuesta) | Sin `telefon`, solo el email |
| `.franja` · Home | Opciones · Franges | `franja_groga` y `franja_fosca`: `activa`, `etiqueta`, `text`, `text_boto`, `enllac` (A21) | `etiqueta` en la etiqueta, `text` en el título, `text_boto` en el botón, `enllac` en toda la franja; `franja_fosca` → `.franja--fosca` | Solo las `activa`, amarilla primero; 0 activas, no se pinta nada. En móvil, solo la primera activa (A09). |
| `.portada` · Home | Opciones · Home | `hero_context`, `hero_titular`, `hero_intro` (A08) | Contexto `.t-cos-gran t-entradeta@d`, titular `.t-portada`, intro `.t-entradeta`; CTA `mailto:` + `email` | Ilustración fija del tema. Sin `hero_context` o `hero_intro`, su línea no se pinta |
| `.seccio__capcalera` · Home, Què fem | Opciones · Arxius | `cataleg_serveis` (PDF) | `.boto-fletxa` con icono `descarrega`; enlace al archivo | Sin PDF, no se pinta el botón |
| `.seccio__intro` · Home | Opciones · Home | `que_fem_intro`, `equip_intro`, `formem_part_intro` | `.t-entradeta` | Vacío, no se pinta |
| `.pestanyes` · Home | Servei (5, por `ordre`) | título, `ordre`, `descripcio`, `ilustracio`, `que_oferim`, `projectes` | Pestaña: título. Acordeón: «`ordre` — título». Panel: título `.t-titol`, `descripcio` `.t-entradeta` | Sin servicios, la sección no se pinta. El primero por `ordre` va activo en desktop |
| `.pestanyes__il-lustracio` · Home | Servei | `ilustracio` (SVG) | `<img alt="">` decorativa, 252 / 300 | Sin ilustración, no se pinta |
| `.llista-numerada` · Home | Servei | `que_oferim` → `element` | Un `<li>` por fila; número por CSS | Sin filas, no se pintan ni la lista ni «Què oferim» |
| `.carrusel` + `.targeta` · Home (servicio) | Servei → Projecte | `servei.projectes` (máx. 3, ordenado); de cada uno: título, imagen destacada, `client`, URL | `a.targeta[data-visor=slug]` a `/projectes/[slug]/`; `client` en etiqueta; título `.t-cos`; foto `cover` | Sin proyectos, no se pinta el bloque. Sin imagen: fondo `--bg-muted` sin foto. Sin `client`, no hay etiqueta. `data-visor-llista` = título del servicio (A15) |
| `.visor` · Home y Memòria | Projecte | título, `subtitol`, `servei` (su título), imagen destacada, `dates`, `client`, `ambit`, `ubicacio` + `ubicacio_mapa`, `el_repte`, `que_vam_fer`, `cita`, `cita_atribucio` | Datos en `dl.visor__dades` (Dates, Client, Àmbit, Ubicació); `el_repte` y `que_vam_fer` como párrafos; `cita` `.t-subtitol` + `cita_atribucio` | Cada dato vacío no se pinta (F10); sin `ambit` ni `ubicacio`, solo Dates y Client. Sin `cita`, no hay blockquote. `ubicacio_mapa` convierte la ubicación en enlace. Un proyecto sin lista se abre solo, sin contador ni flechas (A15) |
| `.reixa--xifres` + `.xifra` · Home | Opciones · Home | `trajectoria` (4): `xifra`, `text`, `enllac` | `xifra` `.t-portada tinta-accent`; `text` `.t-cos-gran`; `enllac` en el círculo, con `aria-label` = `text` | Sin `enllac`, no hay flecha. Sin filas, no se pinta la sección |
| `.reixa--persones` + `.persona` · Home | Persona `tipus` = equip, por `ordre` | título (nombre), imagen destacada, `linkedin` | Foto `cover` 230 × 269; nombre `.t-cos-gran tinta-secundaria`; LinkedIn con `aria-label` «LinkedIn de [nom]» (F09) | Sin `linkedin`, no hay icono. Sin foto: fondo `--bg-muted`. `enllac` no se muestra (Prompt §9) |
| `.reixa--logotips` + `.logotip` · Home | Opciones · Home | `xarxes`: `logo`, `nom`, `enllac` | `<img alt="nom">`; con `enllac`, el logo es un enlace | Sin `logo`, la fila no se pinta |
| `.peu` · todas | Opciones · Contacte + menús «Peu» y «Legal» | `email`, `adreca`, `telefon`, `linkedin`, `whatsapp`, `newsletter` | Botón `mailto:` «Escriu-nos a [email]»; `adreca` con sus saltos de línea; enlaces `.t-cos t-etiqueta@d` | Cada enlace sin URL no se pinta. `newsletter`: A12, abierta (sin destino) |
| `.peu__marca` · todas | — | Texto fijo «raons.coop» | `.t-marca tinta-accent` | Siempre |
| `.capcalera.zona-groga` · Monogràfics | Menú nativo «Monogràfics» | Enlaces del menú (Transparència, Home) | `.boto--contorn`; `__seccio` «/ monogràfics» fijo; fondo según `color_edicio` (hoy solo amarillo, `.zona-groga`) | Mismo menú en `.menu-mobil` (Paquete §9) |
| `.obertura` · `/monografics/` | Opciones · Monogràfics | `monografics_etiqueta`, `monografics_presentacio` (A11) | Etiqueta en `__lateral--desktop` (solo desktop); presentación `.t-titol` | Sin etiqueta, no se pinta |
| `.targeta--llista` · `/monografics/` | Monogràfic (todos, por «Ordre», A13) | título, `subtitol`, imagen destacada, URL | Título `.t-titol`, `subtitol` `.t-cos t-entradeta@d`; foto `cover` | Sin imagen: fondo `--bg-muted` |
| `.obertura--imatge` · Monogràfic | Monogràfic | título, `subtitol`, imagen destacada, `color_edicio` | Título `.t-portada`, `subtitol` `.t-entradeta t-subtitol@d` | Sin imagen: caja en `--bg-muted` |
| «Sobre aquest monogràfic» · Monogràfic | Monogràfic | `presentacio` | `.t-subtitol`; etiqueta fija | Vacío, no se pinta |
| `.destacat` · Monogràfic | Monogràfic → Article | `destacat_article` (título, extracto, imagen destacada, URL), `destacat_etiqueta` | Título `.t-titol`; extracto `.t-cos-gran t-entradeta@d`; botón «Llegir l’article» fijo | Sin `destacat_article`, el bloque no se pinta (plantilla sin destacado). Sin `destacat_etiqueta`, no hay etiqueta |
| `.targeta--fila` · Monogràfic | Monogràfic → Article | `continguts`: `article` (título, imagen destacada, `autoria`, URL) y `tipus` | `tipus` en etiqueta ocre; título `.t-subtitol t-entradeta@d`; `autoria` `.t-etiqueta tinta-secundaria` | Sin `autoria`, no se pinta |
| `.recurs` · Monogràfic | Monogràfic | `recursos` (máx. 8): `titol`, `descripcio`, `fitxer` o `url`, `format` | Con `fitxer`: `.pastilla` con `format` + icono `descarrega`, enlace al archivo. Con `url`: icono `fletxa-diagonal` | Sin `format`, no hay pastilla. `pagines` no se pinta (el Figma no la muestra) |
| `.anterior-seguent` · Monogràfic | Monogràfic (vecinos por «Ordre», en círculo, A17) | título y URL del anterior y del siguiente | `.boto--fosc-accent` con texto oculto «Monogràfic anterior/següent:» | Con un solo monogràfic, no se pinta |
| `.imatge-banda` · Memòria | Memòria | imagen destacada | `<img alt="">` en cover, 390 × 260 → 1440 × 600 | Sin imagen, la banda no se pinta |
| `.barra` · Memòria | Memòria | `pdf` | «Totes les memòries» fijo a `/transparencia/#memories` (A18); «PDF» con icono `descarrega`, enlace al archivo | Sin `pdf`, no se pinta el botón |
| `.text-centrat` · Memòria (bienvenida) | Memòria | `any`, `benvinguda_titol`, `benvinguda_text` | Etiqueta «Memòria anual» + `any`; título `.t-portada` (h1); texto `.t-entradeta` | Sin texto, no se pinta su línea |
| `.grafic` · Memòria | Memòria | `dades` (repeater): `etiqueta`, `valor`, `text`, `tipus_grafic`, `valors` (A10) | `tipus_grafic` → `.grafic--donut` o `--barres` y `data-grafic`; `valors` → `data-grafic-valors`; `valor` `.t-subtitol`; `text` `.t-cos` | Si `valors` no se lee, sin dibujo y el dato en texto (A20). Sin filas, no se pinta la rejilla |
| `.destacat--ample` · Memòria (bloques A y B) | Memòria | `a_*` y `b_*`: `etiqueta`, `titol`, `text`, `boto`, `enllac`, `imatge` | A en `.seccio--fosca` (título amarillo, `.boto--groc`); B en `.seccio--pagina` (título ocre, `.boto--fosc`) | Siempre (E15). Sin `*_enllac`, no se pinta el botón. Vídeo de B [pendiente] |
| `.targeta--gran` · Memòria | Memòria → Projecte | `projectes` (máx. 3): título, imagen destacada, URL; texto de la tarjeta [pendiente: qué campo] | `a.targeta[data-visor=slug]` dentro de `[data-visor-llista]` (visor de la Home, A15) | Sin proyectos, no se pinta la sección |
| `.destacat--alta` + `.llista-numerada--detall` · Memòria | Memòria | `fites_etiqueta`, `fites_titol`, `fites_imatge`, `fites` (repeater: `titol`, `text`) | Un `<li>` por fita; número por CSS | Sin fites, no se pinta la sección |
| `.anterior-seguent--compacta` · Memòria | Memòria (vecinas por `any`, en círculo, A17) | título y URL de la anterior y la siguiente | `.boto--fosc` con texto oculto «Memòria anterior/següent:» | Con una sola memoria, no se pinta |
| `.text-centrat--ample` · Memòria («Gràcies») | Memòria | `gracies_activa`, `gracies_text` | Título «Gràcies» fijo `.t-portada` ocre; texto `.t-entradeta` | Solo si `gracies_activa` |

## Pendientes de este mapeo

- **A12 · Destino de «Newsletter»:** abierta. Hasta decidirlo, el enlace no se pinta.
- **A15 · Contexto del visor fuera de un servicio** y **A18 · Destinos internos:** cerradas el 2026-12-15. El mapeo las sigue tal cual.
- **A21 · Franjas: todo editable desde Opciones:** etiqueta, texto, texto del botón y URL son campos; ya no sale nada fijo de un `tipus`.
