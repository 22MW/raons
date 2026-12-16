> **Vigente · 2026-12-16 (noche) · Sustituye a la versión del 2026-12-16.** Grupos de documentos ordenados por arrastre, sin campo `ordre` (A71), y documentación en `doc/` del plugin (A62). Flujos e interfaces en [sistema.md](sistema.md).

# Arquitectura de datos — Raons (raons.coop)

Modelo de contenido en WordPress con JetEngine (D01 · WordPress con JetEngine). Pasa al formato LMB la propuesta de la agencia y las decisiones de Misha del [Prompt](../00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) §5.1–§5.3, sin cambiarla (D02 · El paquete es la fuente). Lo que se añadió para poder reproducir el diseño va con su código `A..`, ya **decidido** en [decisiones.md](../00-proyecto/decisiones.md) salvo A12 (abierta); lo que no está en el paquete va como `[pendiente]`. Vistas: [wireframes.md](wireframes.md). Stack y versiones: [stack.md](stack.md).

Convenciones (WP-N1): claves de tipo en singular, sin acentos; campos en minúsculas con guion bajo. Todos los tipos se registran con JetEngine; los campos, con meta boxes de JetEngine; los globales, con una Options Page de JetEngine. El plugin `raons-functions` mejora la edición (menú, dibujos, notas, arrastre, duplicado, documentación) **sin crear tipos ni campos** (A51 · Plugin propio para la edición; D01).

## Tipos de contenido

| Tipo · clave | URL (detalle / listado) | Por qué es un tipo | Editor de bloques |
| --- | --- | --- | --- |
| Servei · `servei` | no / no (pestañas de la Home) | 5 registros con orden, relación y edición propia | no |
| Projecte · `projecte` | `/projectes/[nom]/` / no (`/projectes/` → 301 a `/`) | Detalle con URL propia (D05 · Conservar URLs) y reutilizado en Home y Memòria | no |
| Persona · `persona` | no / no | Se lista en Home y Transparència con filtros por tipo | no |
| Article · `post` (nativo) | `/articles/[nom]/` (N03 · Artículos en `/articles/`) / no diseñado `[pendiente]` | Entradas nativas (Prompt §5.2) | sí, limitado (Prompt §3) |
| Monogràfic · `monografic` | `/monografics/[nom]/` / archive nativo `/monografics/` | Colección editorial con listado y detalle diseñados | no |
| Memòria · `memoria` | `/memories/[any]/` / no (tarjetas en Transparència) | Una por año, duplicable | no |
| Document · `document` | no / no (Transparència · Documentació) | Archivos PDF agrupados | no |
| Apartat · `apartat` | no / no | Bloques ordenables de Transparència (Prompt §5.3) | no |
| Subapartat · `subapartat` | no / no | Encadenado a su apartat, con forma de filas | no |
| Page (nativo) | `/`, `/transparencia/`, legales (N04) | Páginas singulares con plantilla PHP | legales: sí, limitado |

Los tipos sin URL se registran con `public` desactivado y `show_ui` activo. Los que tienen URL usan reescritura sin el prefijo de entradas (`with_front` desactivado), porque las entradas viven en `/articles/` (ver [stack.md](stack.md)).

## Campos por tipo

Nativos que se reutilizan (WP-E1): título, imagen destacada, extracto, cuerpo, fecha, «Ordre» (`menu_order`) y pie del adjunto. No se duplican en campos. «Ordre» nativo ordena Servei, Persona, Apartat, Subapartat, Monogràfic y Document (A13 · Orden manual, ampliada por A55 · Orden nativo en todos los tipos ordenables). En Apartats, Subapartats, Serveis y Persones se cambia arrastrando en la lista (A48 · Arrastre en la lista; A55); en Monogràfics y Documents, con el número «Ordre».

- **Servei:** título · «Ordre» nativo (A55; el número de la pestaña, 1–5, sale de la posición, no de un campo) · `descripcio` (textarea) · `que_oferim` (repeater: `element` text; numeración 01., 02. por CSS) · `ilustracio` (media, SVG) · `projectes` (posts → projecte, múltiple, ordenado, máx. 3).
- **Projecte:** título · `subtitol` (text) · `servei` (posts → servei, uno) · `dates` (text libre) · `client` (text) · `ambit` (text, opcional) · `ubicacio` (text, opcional) + `ubicacio_mapa` (url, opcional) · imagen destacada · `el_repte` (textarea) · `que_vam_fer` (textarea) · `cita` (textarea) · `cita_atribucio` (text).
- **Persona:** título = nombre · imagen destacada = foto · `tipus` (select: equip, col·laboradora) · `etiqueta` (text, p. ej. «Sòcia») · `perfil` (textarea) · `linkedin` (url) · `enllac` (url; no se muestra hasta confirmar, Prompt §9) · «Ordre» nativo (A55).
- **Article:** título · fecha · `autoria` (text; las autorías no son usuarios de WP) · extracto = entradilla · imagen destacada + su pie (pie del adjunto) · cuerpo con bloques limitados · categoría nativa (sale en «03 Final»).
- **Monogràfic:** título · `subtitol` (text; también es la descripción del listado) · `color_edicio` (select; hoy solo «groc» `yellow/500`; otros colores `[pendiente]`, Prompt §10) · imagen destacada · `presentacio` (textarea) · `destacat_article` (posts → post, uno, opcional) + `destacat_etiqueta` (text) · `continguts` (repeater: `article` posts → post, `tipus` select: Article, Entrevista, Guia, Vídeo, Eina oberta; lista ampliable `[pendiente]`) · `recursos` (repeater, máx. 8: `titol`, `descripcio`, `fitxer` media, `url`, `format` text, `pagines` number) · «Ordre» nativo (A13).
- **Memòria:** título · slug = año · `any` (number) · imagen destacada = cabecera · `pdf` (media) · `benvinguda_titol` (text) · `benvinguda_text` (textarea) · `dades` (repeater: `etiqueta`, `valor` text, `text` textarea, `tipus_grafic` select donut/barres, `valors` text A10) · bloque A y B (cada uno: `*_etiqueta`, `*_titol`, `*_text`, `*_boto`, `*_enllac`, `*_imatge`; vídeo en B `[pendiente]`) · `projectes` (posts → projecte, máx. 3) · `fites_etiqueta`, `fites_titol`, `fites_imatge`, `fites` (repeater: `titol`, `text`) · `gracies_activa` (switcher) · `gracies_text` (textarea).
- **Document:** título · `fitxer` (media, PDF) · taxonomía `grup_document` · «Ordre» nativo (A13).
- **Apartat:** título · `etiqueta_index` (text, A06) · `intro` (textarea) · «Ordre» nativo (A55) · `fons` (radio de JetEngine con cuadradito de color por opción, A52 · Opciones con dibujo: crema, beix, fosc; fosc solo para Memòries) · `imatge_capcalera` (media, opcional) · `no_es_plega` (switcher). El ancla es el slug de la entrada (`fonaments`, `memories`, `equip`…).
- **Subapartat:** título · `apartat` (posts → apartat, uno) · `intro` (textarea) · «Ordre» nativo, que vale dentro de su apartado (A55) · `sense_capcalera` (switcher, A07) · `forma` (radio de JetEngine con dibujo por opción, 11 opciones, A52; su ayuda avisa de que las filas de la forma anterior se guardan pero no se ven, A61 · Aviso al cambiar de forma) · un repeater por forma, visible solo con su forma (lógica condicional de JetEngine; ver abajo).
- **Page Transparència:** `hero_titol`, `hero_intro`, `origen_titol`, `origen_col_1`, `origen_col_2` (textarea), `linia_temps` (repeater: `any`, `text`) (A08).
- **Page legal:** título y cuerpo nativos (N04).

### Formas de fila del Subapartat (Prompt §5.3, lista cerrada)

| # | Forma · valor de `forma` | Campos (un repeater de un nivel) |
| --- | --- | --- |
| 1 | 2 columnas · `dues_columnes` | `nom`, `descripcio` |
| 2 | 3 columnas · `tres_columnes` | `nom`, `etiqueta`, `descripcio` |
| 3 | Etiqueta y valor · `etiqueta_valor` | `etiqueta`, `valor` |
| 4 | Con lista numerada · `llista_numerada` | `nom`, `descripcio`, `titol_llista`, `items` (textarea, un ítem por línea) |
| 5 | Tabla · `taula` | `any`, `administracio`, `concepte`, `import` |
| 6 | Missió / Visió / Valors · `missio_visio_valors` | `imatge`, `titol`, `text` (3 filas) |
| 7 | Eixos · `eixos` | `imatge`, `titol`, `text` |
| 8 | Premis per any · `premis` | `any`, `premis` (textarea, un premio por línea; viñetas `[pendiente]`) |
| 9 | Persones · `persones` | sin repeater: `persones_tipus` (select) y `persones_columnes` (3 o 2) |
| 10 | Memòries · `memories` | sin campos: todas las memorias por año + botón «Curriculum Visual PDF» (opciones) |
| 11 | Documents · `documents` | sin campos: documentos por grupo |

Añadir una forma = una plantilla PHP + su repeater + su miniatura, sin tocar las demás (Prompt §5.3).

## Taxonomías

- **Categoria** (`category`, nativa) · Article · jerárquica. Su archivo no está diseñado: sin enlace ni indexación ([seo-tecnico.md](seo-tecnico.md)).
- **Grup de documents** (`grup_document`) · Document · no jerárquica · no pública. Términos: Memòries i balanços, Documents de la cooperativa, Contractació pública (descripción nativa del término). Orden por arrastre en su lista (A71): `raons-functions` lo guarda en un metadato oculto del término, sin campo visible, y la web ordena por él (WordPress no tiene orden nativo de términos).

## Opciones globales (Options Page «Opcions globals», Prompt §5.2)

| Pestaña | Campos |
| --- | --- |
| Franges | Dos grupos fijos, `franja_groga` y `franja_fosca`, con los mismos campos: `activa` (switcher), `etiqueta`, `text`, `text_boto`, `enllac` (url) (A09, A21). En JetEngine, 10 campos con el prefijo del grupo: `franja_groga_activa` … `franja_fosca_enllac` (A78: JetEngine no tiene grupos en una Options Page) |
| Contacte | `email`, `telefon`, `adreca` (textarea), `linkedin` (url), `whatsapp` (url), `newsletter` (url; A12 · Destino de «Newsletter», **abierta**: hasta decidirlo, el enlace del pie no lleva a ningún sitio) |
| Arxius | `cataleg_serveis` (media PDF), `curriculum_visual` (media PDF) |
| Home | `hero_context`, `hero_titular`, `hero_intro` (A08) · `que_fem_intro` · `trajectoria` (repeater, 4: `xifra` text, `text`, `enllac`) · `equip_intro` · `formem_part_intro` · `xarxes` (repeater: `logo` media, `nom`, `enllac`) |
| Monogràfics | `monografics_etiqueta`, `monografics_presentacio` (A11) |

Menús nativos (Prompt §5.2): Principal (Transparència, Monogràfics), Monogràfics (Transparència, Home), Peu (Serveis, Transparència, Monogràfics) y Legal (Privacitat, Avís legal, Cookies).

## Relaciones

| Nombre | Entre | Tipo | Uso |
| --- | --- | --- | --- |
| `servei.projectes` | Servei → Projecte | muchos a muchos, ordenada, máx. 3 | Los 3 proyectos del panel (los elige el servicio) |
| `projecte.servei` | Projecte → Servei | muchos a uno | Etiqueta del visor y anterior/siguiente |
| `memoria.projectes` | Memòria → Projecte | muchos a muchos, máx. 3 | Projectes destacats |
| `monografic.destacat_article` | Monogràfic → Article | muchos a uno | Contingut destacat |
| `monografic.continguts` | Monogràfic → Article | muchos a muchos, con tipo | Continguts |
| `subapartat.apartat` | Subapartat → Apartat | muchos a uno | Orden de Transparència |
| `grup_document` | Document → término | muchos a uno | Documentació |

Se guardan como campos «Posts» de JetEngine en el tipo que elige (IDs en orden), no con el módulo Relations: el orden manual y la edición en un solo lado son lo que pide el paquete. Duplicar un proyecto exige añadir la copia al servicio (Prompt §5.2).

```mermaid
erDiagram
    SERVEI }o--o{ PROJECTE : projectes
    PROJECTE }o--|| SERVEI : servei
    MEMORIA }o--o{ PROJECTE : projectes
    MONOGRAFIC }o--o{ POST : continguts
    MONOGRAFIC }o--o| POST : destacat
    SUBAPARTAT }o--|| APARTAT : apartat
    DOCUMENT }o--|| GRUP_DOCUMENT : grup
    POST }o--o{ CATEGORY : categoria
```

## Editabilidad del contenido

Actor: el equipo de Raons, con rol **Editor** de WordPress; Misha, administrador. Raons edita contenido y nunca el diseño: no hay maquetador, ni HTML/CSS libre, ni editor de archivos. Estado de todas las filas: **definido** (no implementado ni verificado). Procedencia: «acordado» = Prompt §5 y §9 o una decisión de [decisiones.md](../00-proyecto/decisiones.md).

Reglas comunes a todas las filas: **un solo texto por campo** para desktop y móvil, la versión completa (F10); las fotos **se recortan por el centro**, sin campo de punto focal, y la guía de Raons dirá «lo importante, en el centro de la foto» (F12); el texto alternativo es el nativo del adjunto en la Mediateca (sin campo nuevo).

Reglas comunes del panel (A50 · Mismo estilo de panel en Transparència, Monogràfics y opciones): en cada pantalla de edición, solo los campos que tocan y una ayuda corta por campo (descripción de JetEngine); en cada pantalla de edición y en cada lista, la nota «Què controla aquesta pantalla» en catalán (A53 · Nota en cada pantalla). Las notas y los dibujos los pone `raons-functions` (A51); no son campos ni contenido de Raons.

| ID · superficie | Decisión · operaciones | Propietario · campo | Interfaz · consumidor | Reglas |
| --- | --- | --- | --- | --- |
| E01 · Cabecera y menús | acordado · editar enlaces | Menús nativos | Apariencia › Menús · nav y menú móvil | Logo y botones fijos en el tema |
| E02 · Franjas destacadas | acordado (A09, A21) · activar o desactivar cada una; editar etiqueta, texto, texto del botón y URL | Opciones › Franges (`franja_groga`, `franja_fosca`) | Opcions globals · Home | Se ve una, cualquiera de las dos, o las dos. Desktop: las activas, amarilla primero; móvil: solo la primera activa. Sin franja activa no se pinta nada. El color lo da el grupo, no un campo |
| E03 · Hero de la Home | acordado (A08) · editar | Opciones › Home | Opcions globals · Home | Ilustración fija en el tema |
| E04 · Què fem | acordado · editar; ordenar arrastrando en la lista (A55 · Orden nativo y arrastre en todos los tipos ordenables); 5 servicios | Servei | Serveis · Home | Texto del CTA y etiquetas fijos |
| E05 · Proyectos y visor | acordado · crear, editar, borrar | Projecte | Projectes · visor, Home, Memòria | Campos opcionales vacíos no se pintan |
| E06 · Trajectòria | acordado · editar 4 cifras | Opciones › Home | Opcions globals · Home | Cantidad fija: 4 |
| E07 · Equip (Home) | acordado · crear, editar; ordenar arrastrando en la lista (A55) | Persona (`tipus` = equip) | Transparència › Persones · Home, Transparència | Solo LinkedIn visible |
| E08 · Formem part | acordado · añadir, quitar, reordenar | Opciones › Home › `xarxes` | Opcions globals · Home | Logos atenuados por CSS |
| E09 · Contacto y pie | acordado · editar | Opciones › Contacte, Arxius | Opcions globals · pie, menú móvil | «raons.coop» fijo |
| E10 · Hero de Transparència | acordado (A08) · editar; línea de tiempo variable | Page Transparència | Editar página · Transparència | — |
| E11 · Apartados e índice | acordado · crear, editar; duplicar con sus subapartados, en borrador (A47 · «Duplica» en Apartat y Subapartat, A54 · Duplicar con subapartados); ordenar arrastrando (A48) | Apartat | Transparència › Apartats · índice, chips, anclas | `fons` de lista cerrada con cuadradito (A52). En su pantalla, la lista de sus subapartados con enlaces y orden, solo para ver (A60 · Subapartados en el apartat) |
| E12 · Subapartados y filas | acordado · crear, editar, duplicar (A47); ordenar arrastrando dentro de su apartado (A48); filas por arrastre en el repeater | Subapartat | Transparència › Subapartats | Formas de lista cerrada, con dibujo (A52); aviso al cambiar de forma (A61) |
| E13 · Personas | acordado · igual que E07: crear, editar, ordenar arrastrando (A55) | Persona | Transparència › Persones | — |
| E14 · Documentos | acordado · subir, editar, ordenar | Document + `grup_document` | Transparència › Documents | Solo PDF |
| E15 · Memorias | acordado · crear (duplicando), editar | Memòria | Transparència › Memòries | Bloques A y B obligatorios; Gràcies activable |
| E16 · Artículos | acordado · crear, editar | Entrada nativa | Entradas · Artículo, franja, monogràfics | Solo los bloques de la lista |
| E17 · Monogràfics | acordado · crear, editar, ordenar | Monogràfic | Monogràfics · listado y plantilla | Recursos máx. 8 |
| E18 · Cabecera del listado | acordado (A11) · editar | Opciones › Monogràfics | Opcions globals · `/monografics/` | — |
| E19 · Páginas legales | acordado (N04) · editar texto | Page nativa | Páginas · plantilla sencilla | Párrafo, título y lista |
| E20 · Fijo para Raons | acordado (D09) · no editable | Tema | — | Etiquetas de interfaz («Què oferim», «Projectes relacionats», «Copiar enllaç», «Compartir», «Totes les memòries», títulos de sección), colores, iconos, ilustración del hero |
| E21 · Títulos y metadescripciones | acordado (A03) · editar | Rank Math | Caja SEO de cada contenido | Plantillas por tipo en [seo-tecnico.md](seo-tecnico.md) |
| E22 · Documentación del admin | acordado (A49 · Documentación en el admin) · leer y copiar el prompt; no se edita desde el admin | Archivos `.md` en `raons-functions/doc/`, cerrada por URL (A57, A62 · Documentación en `doc/` del plugin) | Menú «Documentació» de `raons-functions`, con el aspecto de L'apòstrof (A59) | Explica cómo se edita todo; incluye la guía para IA con un prompt para copiar en Novamira, Codex o Claude (A58). La mantiene Misha o el desarrollador; no es un campo |

Admin (Prompt §5.1): menú «Transparència» con Apartats, Subapartats, Persones, Memòries y Documents (lo agrupa `raons-functions`, A51); el resto en su propio menú; «Documentació» aparte (E22). Las opciones globales, con capacidad de Editor. Pruebas pendientes de la implementación: Editor cambia, guarda y ve el resultado; un campo vacío no deja hueco ni texto antiguo; Editor no accede a JetEngine, temas ni plugins; el orden arrastrado se ve igual en la web; un duplicado sale en borrador y no se publica solo; la documentación no se abre por URL pública.

## Decisiones de este modelo

Cerradas el 2026-12-15 en [decisiones.md](../00-proyecto/decisiones.md), con su motivo: A06 · Etiqueta del índice en Apartat · A07 · «Sense capçalera» en Subapartat · A08 · Heros en opciones (Home) y en su página (Transparència) · A09 · Dos franjas a la vez en desktop · A10 · `valors` en los datos de la Memòria · A11 · Cabecera del listado de Monogràfics en opciones · A13 · Orden manual en Monogràfic, Document y Grup de documents. Cerradas el 2026-12-16, panel de administración (A47–A61): A55 sustituye el campo `ordre` de Servei, Persona, Apartat y Subapartat por «Ordre» nativo (el `ordre` del término Grup de documents sigue, A13); A52 y A61 cambian `fons` y `forma`; el resto no añade campos. **Abierta:** A12 · Destino de «Newsletter». Propuestas nuevas que tocan este modelo (A15 · Contexto del visor, A16 · «Què oferim» en dos columnas): [sistema.md](sistema.md) §9; ninguna añade campos.

## Pendientes

- `fons`: los hex de Prompt §5.3 (`#fffdf8`, `#f7f5e9`, `#2a271e`) difieren en una unidad de [tokens.css](../00-proyecto/raons-figma-ia/tokens/tokens.css) (`--bg-surface`, `--bg-page`, `--bg-inverse`). Propuesta: usar los tokens (fosc sigue a `--bg-inverse` y al petróleo si se confirma). Lo cierra el contrato visual.
- Títulos de los 3 proyectos de la Memòria, 6.º eje, subvenciones y demás relleno (Prompt §10).
- Contenido a cargar: 3 proyectos y 1 artículo de la web actual (N02 · Solo lo de la maqueta).
