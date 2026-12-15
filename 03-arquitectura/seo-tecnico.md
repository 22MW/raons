> **Vigente · 2026-12-15 · Sustituye a la versión del 2026-12-15 (T1).** A01–A04 y A14 cerradas; A12 abierta; staging según N05.

# SEO técnico y GEO — Raons (raons.coop)

Solo SEO técnico y una primera versión de palabras clave para títulos, metadescripciones y URLs (D06 · SEO técnico y palabras clave desde el material). Los textos de la web no cambian (D09 · Diseño y textos tal cual). Fuentes: [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv), [keywords.csv](../02-estrategia/keywords.csv), [inventario-urls.csv](../00-proyecto/auditoria-web-existente/inventario-urls.csv), [arquitectura-datos.md](arquitectura-datos.md) y [stack.md](stack.md). Lo marcado `A..` está **decidido** en [decisiones.md](../00-proyecto/decisiones.md), salvo A12 (abierta).

## Enfoque técnico

- Plugin SEO: **Rank Math gratuito** (A03 · Rank Math gratuito, decidido). Es el único responsable de `<title>`, metadescripción, canonical, Open Graph, schema JSON-LD, sitemap y `robots.txt`. El tema no imprime metadatos propios, para no duplicar.
- Idioma: catalán, sin `hreflang` (una sola lengua, Paquete §1). El idioma del sitio ya es `ca` (diagnóstico): `language_attributes()` imprime `lang="ca"`; `og:locale` = `ca_ES`.
- Staging: no indexable con «Disuadir a los motores de búsqueda» de WordPress, sin contraseña en Plesk (N05 · Staging no indexable). Se quita solo en producción.

## Títulos y metadescripciones por tipo de URL

Límites orientativos: título 50–60 caracteres, metadescripción 140–160, únicos por URL. Si el campo SEO del contenido está vacío, se usa la plantilla (variables de Rank Math con los campos de JetEngine; comprobar que lee esos campos).

| Tipo de URL | Patrón de título | Metadescripción por defecto | Palabras clave |
| --- | --- | --- | --- |
| Home `/` | Fijo, ver abajo | Fija, ver abajo | Prioridad 1 |
| Projecte `/projectes/[nom]/` | `[Títol] · Raons Públiques` | `subtitol`; si falta, inicio de `el_repte` | Las de su ficha (prioridad 2–3) |
| Transparència `/transparencia/` | `Transparència · Raons Públiques` | Escrita a mano desde la intro del hero | raons públiques transparència |
| Memòria `/memories/[any]/` | `Memòria [any] · Raons Públiques` | `benvinguda_text` recortado | raons públiques memòria |
| Monogràfics `/monografics/` | `Monogràfics · Raons Públiques` | `monografics_presentacio` recortada | raons monogràfics, innovació social urbana |
| Monogràfic `/monografics/[nom]/` | `[Títol] · Monogràfics · Raons Públiques` | `subtitol` | Las del tema |
| Artículo `/articles/[nom]/` | `[Títol] · Raons Públiques` | Extracto (entradilla) recortado | Las del tema |
| Legales | `[Títol] · Raons Públiques` | Escrita a mano | — |

Si `[Títol] · Raons Públiques` pasa de 60, se acorta el título SEO a mano en ese contenido, sin tocar el título visible.

### Home: reparto de las palabras clave de prioridad 1 (A02 · Título y metadescripción de la Home, decidido)

| Palabra clave | Dónde |
| --- | --- |
| raons públiques | Título |
| cooperativa d'innovació social urbana | Título (es el lema del hero, sin cambios) |
| raons cooperativa | Metadescripción («Raons, cooperativa…») |
| processos participatius | Metadescripción |
| urbanisme participatiu · participació ciutadana · administració deliberativa | Metadescripción, literales |
| disseny col·laboratiu d'equipaments | Metadescripción, abreviada como «equipaments» (no cabe entera) |
| sostenibilitat i ciència ciutadana | Metadescripción, abreviada como «ciència ciutadana» (no cabe entera) |

- **Título (55):** `Raons Públiques · Cooperativa d'Innovació Social Urbana`
- **Metadescripción (155):** `Raons, cooperativa de processos participatius: urbanisme participatiu, participació ciutadana, administració deliberativa, equipaments i ciència ciutadana.`

Los cinco servicios no tienen página (pestañas de la Home), así que el resto de su peso lo llevan el texto visible de los paneles y las fichas de proyecto. El orden de servicios en la metadescripción sigue `[pendiente]` la oferta prioritaria.

## Canonical

- Cada URL es autocanónica, sin parámetros.
- **Projecte:** su URL `/projectes/[nom]/` es canónica de sí misma, con título, metadescripción y texto del proyecto pintados en el HTML del servidor (A01 · Home con el visor abierto). Al abrir el visor desde la Home, la URL cambia con History API, pero la Home sigue siendo canónica de `/`.
- Sin paginación prevista (el listado de Monogràfics no se pagina en el diseño).

## Indexación

| Superficie | Política |
| --- | --- |
| Home, Transparència, Memòries, Monogràfics, Monogràfic, Artículo, Projecte | indexable, en el sitemap |
| Legales | indexables, fuera del sitemap |
| Archivos de categoría, autor y fecha, búsqueda, adjuntos | `noindex` (no hay diseño ni enlaces); autor y fecha, sin enlaces |
| Tipos sin URL (Servei, Persona, Document, Apartat, Subapartat) | no públicos: no generan URL |
| PDF de documentos y memorias | indexables tal cual (son documentos públicos de transparencia) |

## Schema.org

| Tipo de URL | Schema | Datos reales | Omitido |
| --- | --- | --- | --- |
| Home | `Organization` + `WebSite` | nombre Raons Públiques SCCL, URL, email, teléfono, dirección (Carrer de la Concòrdia 30, Barcelona) desde opciones; `sameAs`: LinkedIn | `logo` hasta tener el SVG del logo (Prompt §6); `SearchAction`: no hay buscador |
| Artículo | `Article` | título, fecha de publicación y modificación, imagen, `author` = `autoria` como `Organization` o `Person` | — |
| Monogràfics y Monogràfic | `CollectionPage` | título, descripción, imagen | `ItemList` (no aporta) |
| Memòria | `WebPage` | título, imagen, fecha | `Report`: no aporta en V1 |
| Transparència | `AboutPage` | título, descripción | — |
| Projecte, legales | `WebPage` | título, descripción | — |

Sin `BreadcrumbList`: el diseño no tiene migas visibles y no se añaden (D09). Sin `FAQPage`, `Review` ni `AggregateRating`: no hay datos.

## GEO · política de bots de IA

**Decisión:** se permiten los bots de buscadores y de IA, sin `llms.txt` (A14 · Bots permitidos, decidido). Motivo: la web es de transparencia y servicios públicos; que los asistentes citen a Raons ayuda al objetivo (contactos de administraciones). Antes de escribir `robots.txt` se comprueban los nombres vigentes de cada rastreador en sus fuentes oficiales.

**`llms.txt`:** no se hace (A14; web pequeña, sin documentación extensa).

## Sitemap

- Origen: Rank Math, `/sitemap_index.xml`, enlazado desde `robots.txt`. El sitemap nativo de WordPress queda desactivado para no tener dos.
- Incluye: Home, Transparència, entradas, proyectos, memorias y monogràfics (y su listado).
- Excluye: legales, categorías, autores, adjuntos y tipos no públicos.

## Transición de URLs (mapa 301)

**Entrada:** [inventario-urls.csv](../00-proyecto/auditoria-web-existente/inventario-urls.csv) (355 URLs: 7 se mantienen, 1 se rediseña, 346 se redirigen, 1 pendiente). Todas 301. Sin datos de tráfico (no hay Search Console ni Analytics): no se afirma ni se niega el valor de ninguna URL.

| # | Regla, en este orden | URL destino | Cuántas | Tipo de regla |
| --- | --- | --- | --- | --- |
| 1 | `/blog/monlocal/` | `/articles/monlocal/` | 1 | exacta |
| 2 | `/nosaltres/` y `/nosaltres/[4 personas]/` | `/transparencia/#equip` | 5 | exactas |
| 3 | `/enfocament/` | `/transparencia/` (ancla `#metodologia` a confirmar) | 1 | exacta |
| 4 | `/blog/` y todo lo que cuelga (88 entradas, 63 etiquetas, 44 clientes, 41 colaboradores, 7 autoras, 4 categorías, 3 usuarios, 2 formatos) | `/` | 253 | expresión regular, después de la 1 |
| 5 | `/projectes/` y 76 proyectos antiguos | `/` | 77 | **exactas, una por URL** |
| 6 | `/serveis/` y los 5 servicios | `/` | 6 | exactas o expresión regular |
| 7 | `/clients/`, `/inici_canviada/`, `/download/informe-danalisi-de-lobservacio-espacial_nau-bostik/` | `/` | 3 | exactas |

Se mantienen sin redirección: `/`, las 3 legales y los 3 proyectos de la maqueta (mismo slug en la web nueva). `/transparencia/` sigue en la misma URL con el contenido nuevo.

Reglas de implementación:

- Los proyectos van con reglas exactas, nunca con expresión regular: `/projectes/` es también la ruta de los proyectos nuevos. Antes de crear un proyecto con un slug que ya está en la lista, se quita su redirección.
- Sin cadenas: ningún destino es a su vez origen. Con y sin barra final, y sin tener en cuenta parámetros.
- Comprobación: 346 peticiones, en 4 tandas de 100 como máximo (regla 17 · Pruebas con medida), mirando código 301 y destino.
- Riesgo aceptado con N02 · Solo lo de la maqueta: 339 URLs a la Home; los buscadores pueden tratarlas como «soft 404» y perder su valor. Alternativa no elegida: 410 o redirigir a temas afines.
- Fuera del inventario: archivos subidos (`/wp-content/uploads/…`, PDF enlazados desde fuera) y feeds. `[pendiente]`: decidir si se copian los PDF con su misma ruta.

### `/butlleti-electronic/` · A12 abierta

**A12 · Destino de «Newsletter» sigue abierta**: se pregunta a Raons. Mientras tanto, el enlace «Newsletter» del pie no lleva a ningún sitio y la URL sigue `pendiente` en el inventario. Hechos que condicionan la respuesta:

- Hoy la página tiene un formulario de **Ninja Forms**. Eso choca con «Sin formularios» (Paquete §1) y la documentación de la agencia dice «sin formularios ni newsletter»; el pie del Figma sí tiene el enlace (manda el Figma).
- La newsletter es una cuenta externa, no una parte de la web ([sistema.md](sistema.md) §1).

Opciones:

1. «Newsletter» enlaza a la página de alta del proveedor de la newsletter y `/butlleti-electronic/` redirige allí con 301. No mete formularios en la web; depende de que esa página exista.
2. «Newsletter» enlaza a la cuenta donde Raons publica (LinkedIn u otra), y `/butlleti-electronic/` redirige a `/`.
3. Mantener `/butlleti-electronic/` con el formulario actual en la plantilla de las legales. Conserva la URL (D05), pero añade un formulario y su plugin: va contra Paquete §1 y D09, y necesitaría decisión expresa.

Recomendación: la 1, si Raons tiene ese proveedor; si no, la 2.

## Prerrequisitos (verificar, no rehacer)

- [ ] Contenido no oculto tras JavaScript: el texto de los paneles, del visor (en su URL) y de los acordeones está en el HTML.
- [ ] HTML semántico (desarrollador): un `h1` por página; `lang="ca"`.
- [ ] Rendimiento: Inter local, imágenes con `srcset` y sin librerías (Prompt §3).

## Pendiente para el Redactor

- Metadescripciones escritas a mano de Transparència y legales. Las de la Home ya están decididas (A02).

## Riesgos

- Redirecciones masivas a la Home (arriba).
- Rank Math añade opciones y avisos en el panel: se limitan sus módulos a los de esta lista.
- Sin logo en SVG, `Organization` va sin `logo`.
