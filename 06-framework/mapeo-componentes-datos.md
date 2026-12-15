> **Vigente · 2026-12-15 · No sustituye a nada** (nuevo en T4).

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

## Pendientes de este mapeo

- **A12 · Destino de «Newsletter»:** abierta. Hasta decidirlo, el enlace no se pinta.
- **A15 · Contexto del visor fuera de un servicio** y **A18 · Destinos internos:** cerradas el 2026-12-15. El mapeo las sigue tal cual.
- **A21 · Franjas: todo editable desde Opciones:** etiqueta, texto, texto del botón y URL son campos; ya no sale nada fijo de un `tipus`.
