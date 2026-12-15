# PROMPT para el agente de desarrollo · Web de Raons (raons.coop)

Eres el agente que construye la nueva web de **Raons** a partir del diseño y la documentación de una agencia. Trabaja siempre con este paquete (carpeta del proyecto) y con el entorno que Misha te indique (WordPress con acceso por SSH y los MCP que él configure). **Tu único interlocutor es Misha**: cualquier duda, cualquier cosa que falte, cualquier idea de mejora, se le pregunta a él antes de hacerla.

---

## 0. Cómo usar este paquete

| Carpeta / fichero | Para qué |
| --- | --- |
| `PROMPT-agente-desarrollo.md` | Este documento: reglas, modelo de contenido, pantallas una a una |
| `pantallas.md` | Mismo índice de pantallas en formato de consulta (fichas por pantalla) |
| `capturas/desktop/` (1440 px) y `capturas/mobile/` (390 px) | Referencia visual **exacta**. El resultado debe coincidir con ellas |
| `textos-completos/` | Texto completo de cada pantalla (con posición x/y). Pueden tener pequeños artefactos de espaciado («Q uè fem» = «Què fem») |
| `textos/` | Estructura de capas de Figma con ids de nodo (textos truncados: usar `textos-completos/`) |
| `imagenes/` | 42 imágenes originales. Índice y dónde se usa cada una en `imagenes/_indice-imagenes.md` |
| `svg/` | 16 SVG limpios (ilustraciones, 8 gráficos de memoria, botón flecha) |
| `tokens/tokens.css` | Variables de diseño (colores, tipografía, espaciado) |
| `documentacion-agencia/` | PDF y texto de la documentación de desarrollo de la agencia |

Fuente de verdad: **el Figma (congelado en estas capturas)**. Si la documentación de la agencia y el Figma no coinciden, **manda el Figma**.

---

## 1. Contexto y alcance

- Web de **Raons Públiques SCCL** (cooperativa de trabajo asociado, Barcelona). Una sola lengua: **catalán** (`lang="ca"`). Sin formularios.
- Alcance acordado con la agencia:
  - **Módulo 1 · Base:** sistema de diseño y tipos de contenido.
  - **Módulo 2 · Plantillas:** Home, Transparència, Memòria anual, Artículo, Monogràfics (listado y plantilla).
  - **Opcionales aceptados e incluidos:** (1) cabecera cambiante en Monogràfics; (2) PDF automático de cada memoria. **Antes de construirlos, pregunta a Misha el alcance exacto de cada uno** (el diseño no los detalla).
- No hables nunca de precios ni de horas en ningún entregable.
- El cliente es **muy exigente con el diseño**.

---

## 2. Reglas de oro

1. **El diseño web debe ser igual al Figma, al máximo.** Compara siempre con las capturas a 1440 y a 390 px.
2. **NO INVENTAR NADA.** Ni textos, ni colores, ni secciones, ni animaciones, ni campos, ni funcionalidades que no estén en el diseño o en las decisiones cerradas de este documento. Si falta algo, es ambiguo, o crees que algo mejoraría el diseño: **para y pregunta a Misha.**
3. No implementar capas marcadas «(antic)», «eliminat» o «proposta Claude». Los textos «Cos de text —», «Títol —», «Contingut temporal…» son relleno: ver §10.
4. Textos: copiarlos de `textos-completos/`. Erratas: solo las decididas en §9. Cualquier otra, preguntar.
5. Un paso cada vez; entrega por fases y enseña a Misha el resultado comparado con la captura antes de pasar a la siguiente.

---

## 3. Reglas técnicas

- **Tema a medida, sin maquetador visual** (sin Elementor, Divi, etc.; sin Listing Grid). Plantillas PHP ligeras que leen los campos.
- **CPT, campos, relaciones y repeaters con JetEngine** (Misha lo usa en sus proyectos). Si algo no se puede hacer con JetEngine, avisa a Misha antes de optar por código propio.
- **Cuerpo del artículo: Gutenberg**, con el editor **limitado** a estos bloques y con estilos propios: párrafo, subtítulo (etiqueta ocre), título de sección (48 / 26 px ocre), imagen con pie, vídeo con pie, cita destacada con atribución, medios en 2 columnas, medios en 3 columnas (carrusel en mobile) y lista numerada «Claus». Nada más.
- **Tipografía:** Inter 400 y 500, alojada en local (woff2), sin cargarla de terceros.
- Imágenes con `srcset`, `loading="lazy"` (excepto la primera visible) y dimensiones declaradas. SVG inline o `<img>` según el caso.
- **Interacciones** (sin librerías pesadas): History API para la URL del visor de proyecto, `<dialog>` para visor y menú, acordeones con `aria-expanded`, IntersectionObserver para el índice de Transparència, carruseles con CSS scroll-snap, Clipboard API para «Copiar enllaç», gráficos de memoria como SVG generado desde los campos.
- Accesibilidad: foco visible, `role="dialog"` + `aria-modal` y foco atrapado en visor y menú, el dato de cada gráfico también en texto, contraste, `prefers-reduced-motion`.
- Rendimiento: CSS crítico mínimo, sin JS innecesario, imágenes optimizadas.

---

## 4. Sistema de diseño

- Tokens: `tokens/tokens.css` (colores, tipografía, espaciado 4/8/16/24/32/48, radios 8/16/32/999).
- Rejilla desktop 1440: margen 48, columnas 300 + 996. Mobile 390: margen 20. **Tablet (768–1199) no está diseñada**: provisional según la propuesta de la agencia (layout mobile hasta 1023 px y desktop desde 1024 px, con la columna izquierda a 240 px entre 1024 y 1199). Pendiente de confirmar (§10).
- **Hover y foco no están diseñados.** Provisional (propuesta de la agencia): botones claros pasan a relleno amarillo, círculos de flecha a relleno amarillo, enlaces de texto con subrayado. Pendiente de confirmar.
- El color `bg/inverse` hoy es `#29271d`; la agencia indica que pasará al petróleo `#0f475d`. **Aún no aplicado**: déjalo en un único token para cambiarlo de golpe.

---

## 5. Modelo de contenido y administración

### 5.1 Menú de administración

Un menú **«Transparència»** con submenú: **Apartats · Subapartats · Persones · Memòries · Documents**. El resto de tipos (Serveis, Projectes, Articles, Monogràfics, Opcions globals) en sus propios menús. Si JetEngine no permite agrupar los CPT bajo un menú, avisa a Misha y propón alternativa.

### 5.2 Tipos de contenido (propuesta de la agencia)

| Tipo | Campos | Dónde se usa |
| --- | --- | --- |
| **Servei** (5) | Título, orden, descripción, «Què oferim» (lista repetible), ilustración, proyectos relacionados (relación; los 3 que se ven en el panel) | Home: pestañas / acordeón |
| **Projecte** | Título, subtítulo, servicio, fechas (texto libre), cliente, ámbito territorial (opcional), ubicación (opcional, enlace a mapa), imagen principal, «El repte», «Què vam fer», cita y atribución | Visor de proyecto (**único**, tanto desde la Home como desde la Memòria), Home, Memòria |
| **Persona** | Nombre, foto, tipo (equipo / colaboradora), etiqueta (p. ej. Sòcia), perfil, LinkedIn, enlace, orden | Home (solo equipo) y Transparència |
| **Article** (entradas nativas) | Título, fecha, autoría, entradilla, imagen principal + pie, cuerpo en Gutenberg limitado | Artículo, franja destacada, monogràfics |
| **Monogràfic** | Título, subtítulo, color de edición (por defecto yellow/500), imagen, presentación, destacado (relación + etiqueta), contenidos (relación con artículos y tipo: Article, Entrevista, Guia, Vídeo, Eina oberta…), recursos (repetible: título, descripción, archivo o URL, formato, páginas; máximo 6–8) | Listado y plantilla |
| **Memòria** | Año, foto de cabecera, PDF, bienvenida, datos (repetible: etiqueta, valor, texto, tipo de gráfico), destacados A y B, proyectos destacados (relación), hitos (repetible), agradecimiento | Página de memòria y tarjetas en Transparència |
| **Document** | Título, grupo (Memòries i balanços / Documents de la cooperativa / Contractació pública; **como categoría**, no como texto), archivo PDF | Transparència · Documentació |

- Memòria: los bloques A («Monogràfic de l'any», oscuro) y B («Reflexió de l'any», claro) están **siempre** en cada memoria. El cierre «Gràcies» es **activable por memoria** (interruptor; el texto se escribe en cada memoria).
- Relación Servei–Projecte: el Servei elige a mano sus proyectos (los 3 del panel); el Projecte lleva su campo «servicio». Al duplicar un proyecto, hay que añadir la copia a la lista del servicio.
- Duplicar una Memòria copia su estructura y sus relaciones por referencia; duplicar un Monogràfic copia las referencias a los mismos artículos.
- **Opciones globales:** franja destacada (activar / desactivar, tipo Article o Monogràfic, texto, enlace); contacto (email, teléfono, dirección, LinkedIn, canal de WhatsApp); archivos (Catàleg de serveis PDF, Currículum visual PDF); textos de sección de la home (intros de Què fem, Trajectòria con 4 cifras, Equip y Formem part); logos de redes (imagen + enlace).
- **Menús:** Principal = Transparència + Monogràfics. Monogràfics = Transparència + Home. Footer = Serveis · Transparència · Monogràfics; Privacitat · Avís legal · Cookies.
- **URLs propuestas por la agencia:** `/` · `/transparencia/` (anclas `#fonaments`, `#memories`, `#equip`…) · `/projectes/nom-del-projecte/` · `/memories/2025/` · `/monografics/` y `/monografics/habitar-en-comu/` · `/articles/nom-de-l-article/`. Si alguien entra directo a la URL de un proyecto, se muestra la home con el visor abierto (propuesta; ver §10).

### 5.3 Transparència: modelo de gestión (decidido con Misha)

Requisito: **todo lo que aparece en Transparència debe poder editarse desde el administrador de forma sencilla e intuitiva**, y Raons debe poder cambiar el orden. Estructura real del diseño (ver capturas 658:4492, 658:2989, 658:3592 y mobile 686:9993, 715:946):

> **Apartat** (acordeón, «+» / «−») → **Subapartat** (otro acordeón con su «+», cerrado al abrir el apartado) → **Filas** (no se pliegan).

**Contenido en dos tipos, encadenados** (no repeaters anidados):

1. **Apartat** (entrada ordenable). Campos: título, intro, **ordre** (número), **fons** (selector de cuadraditos de color), imagen de cabecera opcional (la foto grupal del equipo), «no es plega» (solo Memòries). Genera el índice de desktop, los chips de mobile y las anclas a partir de título y orden.
2. **Subapartat** (entrada ordenable). Campos: título, intro, **apartat** (desplegable), **ordre**, **forma de les files** (selector con miniatura de muestra) y los campos que pide esa forma. Las filas van en **un único repeater de un solo nivel**.

**Orden:** manda el campo «Ordre» (los apartados por el suyo; dentro de cada apartado, los subapartados por el suyo). Arrastrar en el listado es un extra opcional si hay un plugin compatible con JetEngine; si no funciona, no pasa nada. Las filas dentro de un subapartado se reordenan arrastrando (repeater).

**Fondo:** campo «Fons» con **cuadraditos de color, no color libre**. Opciones: **crema** `#fffdf8`, **beix** `#f7f5e9` (ambas disponibles en todos los apartados) y **fosc** `#2a271e` (solo en el apartado Memòries). Colores de texto, títulos, líneas y listas cambian solos con el fondo. Alternancia del Figma: Fonaments crema, Metodologia beix, Memòries fosc, Premis crema, Equip beix, Organització crema, Finances beix, Documents crema. El fondo es por apartado; los subapartats lo heredan.

**Formas de fila: lista cerrada** (no añadir más sin preguntar a Misha). Una **rejilla de tres columnas definida una sola vez en CSS** (medir en las capturas: col. 1 empieza en x=396, col. 2 en x=742, col. 3 en x=926, panel de 996 px); las formas solo cambian qué columnas usan. Líneas de separación y numeración 01., 02. automáticas (CSS), el editor solo escribe texto (la lista numerada, un ítem por línea).

| # | Forma | Columnas | Dónde se usa en el diseño |
| --- | --- | --- | --- |
| 1 | 2 columnas | nom · descripció | Col·laboradores; Òrgans i àrees; Com es decideix |
| 2 | 3 columnas | nom · etiqueta · descripció | Equip; Quan ens reunim; Les nostres finances |
| 3 | Etiqueta y valor | etiqueta pequeña en mayúsculas · valor | Marc laboral |
| 4 | Con llista numerada | 2 columnas + título de lista + ítems 01., 02. | Com s'entra a ser sòcia; Com es decideix; Consell Rector |
| 5 | Tabla | any · administració · concepte · import | Subvencions, contractes i convenis (el diseño solo muestra una fila de relleno) |
| 6 | Missió / Visió / Valors (bloque fijo) | imagen · título ocre · texto | Fonaments |
| 7 | Eixos de la metodologia (repetible) | imagen · título ocre · texto | La nostra metodologia (6 ejes) |
| 8 | Premis per any | año · uno o varios premios por año | Premis i reconeixements |
| 9 | Persones (automático) | a 3 o 2 columnas, a elegir | Equip (3), Col·laboradores (2) |
| 10 | Memòries (automático) | tarjetas por año, ordenadas | Apartado Memòries (no se pliega; botón «Curriculum Visual PDF») |
| 11 | Documents (automático) | una sección por grupo; fila con PDF | Documentació |

Notas: en las formas 6 y 7 el texto empieza en x distintos (≈811 y ≈977 px): copiar el Figma tal cual por separado y anotarlo como posible incoherencia para la agencia. El selector de «Forma de les files» debe mostrar una **miniatura de muestra** de cada forma (si JetEngine no trae ese campo, resolver con un poco de CSS de admin y avisar a Misha).

**Mapa por apartado (a afinar contra las capturas):**

| Apartado | Subapartats |
| --- | --- |
| Els nostres fonaments | intro + forma 6 |
| La nostra metodologia | intro + forma 7 |
| Memòries | forma 10 + botón «Curriculum Visual PDF» |
| Premis i reconeixements | forma 8 |
| El nostre equip | foto grupal; Equip (9); Col·laboradores; Marc laboral (3); Com s'entra a ser sòcia (4) |
| La nostra organització | Òrgans i àrees (1); Quan ens reunim (2); Com es decideix (4 y 1); Consell Rector (1/4) |
| Les nostres finances | finances (2); Subvencions, contractes i convenis (5) |
| Documentació | forma 11 |

**Abierto por diseño:** habrá que **añadir más plantillas (formas de fila) más adelante**, cuando el cliente o la agencia las pidan. Construye las formas con una arquitectura que permita **añadir una forma nueva sin tocar el resto** (un fichero de plantilla + sus campos + su miniatura). No construyas formas que no estén en la lista.

**Comportamiento:** apartado y subapartados cerrados por defecto; se pueden abrir varios a la vez; si se llega con ancla, se abre el apartado. Memòries no se pliega. Pendiente de confirmar (§10): si abrir un subapartado cierra los demás (mientras tanto, **no** se cierran).

---

## 6. Imágenes y SVG: qué va dónde

- **Equipo (Home, «Un equip plural»):** 9 fotos en `imagenes/equipo/` (2000×1333, mostradas recortadas en vertical a 230×269, 5 columnas en desktop; 2 columnas en mobile 167×196). Personas: Lucia Zandigiacomi, Carlos López, Alicia Calvo, Andrés Martínez de la Riva, Maria Vila, Maria Barenys, Oriol Agulló, Renata Pasero, Uri Josa. Orden y encuadre: los de la captura. `foto-grupal-equipo.jpg`: cabecera del apartado «El nostre equip» en Transparència.
- **Logos «Formem part» (Home):** 10 logos en `imagenes/logos-formem-part/`, orden de la captura (6 + 4): Arquitecturas Colectivas, XES, Coop57, Pamapam, Som Energia, Barcelona + Sostenible; OIDP, Compromís 22, CEL, Som Coop Federada. Baja resolución: **pendiente de SVG del cliente**. Se muestran atenuados/grises como en el diseño.
- **Ilustraciones de Transparència** (`imagenes/transparencia-ilustraciones/`, 165×165): Missió, Visió, Valors y los eixos. **El 5.º y el 6.º eje comparten título («Anàlisi i visualització de dades»)**: copiar el diseño tal cual y dejarlo marcado como pendiente; el fichero del 6.º está marcado `…-DUPLICADO`.
- **Fotos de proyectos** (`imagenes/fotos-proyectos/`): `urbanisme-1-poum-tarragona`, `urbanisme-2-taules-ciutadanes-barcelona`, `urbanisme-3-protegim-escoles` (proyectos de la Home, visor y Memòria); `memoria-*` (destacados de la memoria); `monografic-1…6` y `monografic-recurs-miniatura` (monogràfics).
- **SVG:** `home-hero-ilustracion`, `home-quefem-urbanisme-ilustracion`, 5 `panel-*-ilustracion` (uno por servicio), 8 `memoria-grafic-*` (7 donuts + 1 gráfico de barras; los números ya son trazados), `icono-boton-flecha-circulo`.
- **No hay en el paquete:** SVG del **logo de Raons** (el extraído del PDF sale con defectos: no usarlo), SVG de los logos de socios, e **iconos sueltos** (LinkedIn, enlace, más, menos, cerrar, flechas, descarga; solo está el botón flecha). Están en el frame de Figma «v2 · Components», que Misha exportará. **Hasta tenerlos, no los dibujes por tu cuenta: pregunta.**

---

## 7. Carga de contenido

Misha introduce el contenido que aparece en el Figma (o lo pide a un agente con su visto bueno). No generes ni «mejores» contenido. Para el relleno del diseño (§10) pregunta qué hacer.

---

## 8. Orden de trabajo y criterios de aceptación

1. Entorno y tema base: tokens, tipografía, rejilla, header, footer, menús.
2. Tipos de contenido y campos (§5), administración de Transparència y opciones globales. **Enseña a Misha el administrador antes de seguir.**
3. Home (con visor de proyecto).
4. Transparència (apartados, subapartados, formas de fila, índice).
5. Memòria anual (con gráficos SVG).
6. Artículo (Gutenberg limitado).
7. Monogràfics (listado y plantillas).
8. Opcionales aceptados (previa confirmación de alcance con Misha).
9. Revisión final: comparar cada pantalla con su captura a **1440 y 390 px**, probar a 320 px, accesibilidad (teclado, foco, lector de pantalla básico), rendimiento.

Aceptación: cada pantalla coincide con la captura; ningún texto ni elemento inventado; todo lo editable desde el administrador según §5; lista de pendientes (§10) entregada a Misha.

---

## 9. Decisiones cerradas

- Transparència móvil «plegat»: vale la versión de la página «Mobile» (3593 px; lista con separadores, títulos grandes dorados). La de la página «Desarrollo» (3754 px, fondos alternos) **está descartada**.
- Acordeones mobile de «Què fem» y «Transparència»: cerrados por defecto y **sin autocierre**.
- Monogràfics: el botón «Monogràfics» de la cabecera pasa a «Home» (desktop y menú mobile). Listado + 2 plantillas (con y sin destacado). Recursos propios de cada monogràfic (6–8).
- Equipo: solo LinkedIn como enlace (el diseño muestra LinkedIn + icono de enlace: confirmar con la agencia).
- Artículo: título, subtítulo (entradilla), imagen principal y bloques Gutenberg limitados.
- Proyectos de la Memòria: **mismo visor único** que los de la Home (se volverá a preguntar al cliente; de momento único).
- **Erratas corregidas en catalán** (decisión de Misha): «trayectoria» → «trajectòria»; «Transparencia» → «Transparència»; «Monografico» → «Monogràfic»; «QuÈ oferim» → «Què oferim» (la etiqueta se muestra en mayúsculas por CSS). Cualquier otra errata: preguntar.
- Memòria: bloques A y B siempre; «Gràcies» activable por memoria.
- Metodologia, 6.º eje: copiar tal cual y marcar pendiente.

---

## 10. Pendientes (preguntar / esperar respuesta; mientras tanto, copiar el diseño)

**Para pedir al cliente o la agencia:** SVG del logo de Raons y de los 10 logos de socios; frame «v2 · Components» con iconos en SVG; contenido de otras memorias y qué años mostrar; ejemplo de banner para el PDF de la memoria; qué significa «uno debajo de otro» cuando hay más de 4 botones de año en Memòries (¿otra fila de 4 o lista vertical?); título del 6.º eje de la metodologia; si los proyectos de la Memòria tienen su propia página o usan el visor (de momento: visor); si «Memòries i balanços» de Documents (Balanç social 2021…) es lo mismo que la Memòria del año o un documento aparte; si, al abrir un subapartado de Transparència, se cierran los demás.

**Puntos abiertos de la agencia:** petróleo `#0f475d` para `bg/inverse`; contraste del ocre en etiquetas pequeñas; tablet; hover y foco; feedback de «Copiar enllaç» (propuesta: el botón muestra «Copiat» 2 s); índice vs títulos de apartado («Qui en forma part» / El nostre equip, «Com ens governem» / La nostra organització, «Comptes i recursos» / Les nostres finances, «Documents» / Documentació); una de las cuatro cifras de la trajectòria debe sustituirse por «Formem part de la xarxa cooperativa, associativa i de l'Economia Social i Solidària»; colores de edición permitidos en los monogràfics además del amarillo; premios: separar en viñetas cuando un año tiene varios; URL directa de un proyecto (¿home con visor o página propia?); logos de redes en alta o SVG.

**Contradicción documento/Figma:** el documento de la agencia dice que los subapartados de Transparència se abren con el apartado; el Figma los muestra **cerrados con «+»** dentro del apartado abierto. **Manda el Figma** (confirmado por Misha).

**Relleno del diseño (no es contenido final; preguntar a Misha):** metodología (dos ejes con el mismo título y «Contingut temporal» en los textos), subvenciones, personas repetidas en el equipo de Transparència («Perfil pendent de rebre»), hito «Algo mes», intros repetidas de Equip y Formem part en la home, textos «Cos de text —» del artículo, títulos de los 3 «Projectes destacats de l'any» de la Memòria (no coinciden con los de las mismas fotos en la Home).

---

# PANTALLAS (una a una)

Cada ficha: nodo de Figma, URL/uso, captura, textos, imágenes y SVG que lleva, y notas. Para Transparència, **lo explicado en §5.3 prevalece** sobre las descripciones genéricas de las fichas.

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

Mismo contenido que el estado plegado, con un apartado abierto. Al abrir un apartado, sus **subapartados salen cerrados con «+»** (cada subapartado es otro acordeón); «El nostre equip» muestra la foto grupal y 4 subapartados (Equip, Col·laboradores, Marc laboral, Com s'entra a ser sòcia); «La nostra organització» muestra 4 (Òrgans i àrees, Quan ens reunim, Com es decideix, Consell Rector). Ver §5.3.

- Ver nota en 658:4492. Las capas marcadas «(antic)» o «proposta Claude» NO se implementan.

## <a id="desktop-v2-03-transparencia-658-3592"></a>Transparència · todo abierto (desktop)

- **Nodo Figma:** `658:3592` · **URL / uso:** /transparencia/ (propuesta de la agencia)
- **Captura:** `capturas/desktop/desktop-v2-03-transparencia-658-3592.jpg` (1440×15201)
- **Textos:** `textos-completos/desktop-v2-03-transparencia-658-3592.txt` · estructura de capas: `textos/desktop-v2-03-transparencia-658-3592.md`
- **Imágenes:** `imagenes/transparencia-ilustraciones/` → `02-visio.png`, `03-valors.png`, `01-missio.png`, `07-eix-estrategia-de-comunicacio.png`, `06-eix-coordinacio-i-acompanyament.png`, `05-eix-treball-collaboratiu-i-co-creacio.png`, `04-eix-activacio-agents-i-dinamitzacio.png`, `09-eix-analisi-i-visualitzacio-de-dades-DUPLICADO.png`, `08-eix-analisi-i-visualitzacio-de-dades.png`; `imagenes/equipo/` → `foto-grupal-equipo.jpg`
- **SVG:** —

Mismo contenido, todos los apartados y subapartados abiertos (incluye «La nostra metodologia» con sus 6 ejes y las ilustraciones).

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
