# Decisiones del proyecto · Raons

> **Vigente · 2026-12-15 · No sustituye a nada (primera versión).** Solo decisiones vigentes del proyecto entero, por bloque. Las superadas pasan a [decisiones-archivo.md](decisiones-archivo.md). Fuente del diseño: [paquete Figma](raons-figma-ia/).

## Proyecto y método

- 2026-12-15 · D01 · La web se construye en WordPress, con acceso por SSH, JetEngine y MCP.
- 2026-12-15 · D02 · El [paquete Figma](raons-figma-ia/) es la fuente de todos los pasos LMB. Los documentos LMB pasan su información a su formato, sin cambiarla y citando la sección de origen; si hay dudas, manda el paquete.
- 2026-12-15 · D03 · Auditoría de negocio hecha con el material del paquete, sin entrevista. Los textos no se crean ni se reescriben. Los documentos LMB pueden pasar el contenido del paquete a su formato habitual, sin cambiarlo y citando la fuente.
- 2026-12-15 · D10 · Se siguen todos los pasos de LMB, sin saltar ninguno. La información del paquete se pasa a los documentos LMB, para que no falte nada al hacer framework, diseño y desarrollo.
- 2026-12-15 · D08 · El proyecto se versiona con git (`22MW/raons`). Commits y push, solo con orden.
- 2026-12-15 · D09 · El diseño y los textos los ha confirmado el cliente y se respetan tal cual. No se añade nada al diseño ni a los textos: ni colores, ni secciones, ni campos, ni funciones, ni animaciones (amplía Paquete §2). Cualquier decisión que no esté en el paquete o en este documento se pregunta a Misha antes de hacerla.
- 2026-12-15 · R03 · Si Misha dice que sigue mirando o comentando, no se lanza ni se continúa nada hasta su «ya está», también en modo sin parar. Amplía la regla 3 de 22MW; regla general, para llevar a `lmb`.

## Entorno

- 2026-12-15 · D07 · El WordPress de trabajo es un staging en el servidor (`raons.construccio.link`).
- 2026-12-15 · N05 · El staging no se indexa: casilla «Disuadir a los motores de búsqueda» de WordPress, sin contraseña en Plesk.
- 2026-12-15 · N06 · Staging con `WP_ENVIRONMENT_TYPE=staging`, zona horaria `Europe/Madrid` y sin editor de archivos en el panel.
- 2026-12-15 · N07 · `.mcp.json` del proyecto con solo Novamira y JetEngine contra el staging (sin la entrada `wordpress` de la plantilla, que duplica Novamira). Lleva credenciales: nunca en git.
- 2026-12-17 · A98 · Copias de seguridad del staging. Todas en el servidor, en `/root/backups/raons/` (fuera de la web y aparte de otros proyectos); no se bajan al Mac ni van a GitHub. **Cada día de trabajo, al empezar:** copia entera (base de datos y archivos), y se guardan las de los 5 últimos días. **Antes de cada cambio en la web:** copia de la base de datos, siempre, para poder volver atrás. **Si se tocan archivos importantes:** también copia entera, aunque el código esté en GitHub. **Al acabar el desarrollo:** se borra la carpeta entera, para no llevar nada a producción. Porque así siempre se puede volver atrás sin llenar el Mac ni el repositorio.

## URLs y SEO

- 2026-12-15 · D05 · Se conservan las URLs de la web actual (raons.coop), con redirecciones a la nueva.
- 2026-12-15 · D06 · SEO técnico y una primera versión de palabras clave sacada del material, solo para títulos SEO, metadescripciones y URLs. Los textos no cambian (D09).
- Paquete §1 · Una sola lengua: catalán (`lang="ca"`). Sin formularios.
- 2026-12-15 · N02 · De la web actual solo se aprovecha lo que sale en la maqueta (3 proyectos y 1 artículo). El resto se guarda en copia y su URL redirige a la Home.
- 2026-12-15 · N03 · Artículos en `/articles/nom/` (propuesta de la agencia); lo de `/blog/` redirige con 301.
- 2026-12-15 · N04 · Avís legal, Política de privadesa y Política de cookies conservan URL y texto actual, en una plantilla de texto sencilla con la cabecera y el pie del diseño.
- 2026-12-15 · A01 · La URL de un proyecto abre la Home con el visor abierto (propuesta de la agencia); es su canónica y el texto sale en el HTML.
- 2026-12-15 · A02 · Home: título «Raons Públiques · Cooperativa d'Innovació Social Urbana» y metadescripción de [seo-tecnico.md](../03-arquitectura/seo-tecnico.md).
- 2026-12-15 · A03 · Rank Math gratuito, único responsable de títulos, metadescripciones, canonical, schema, sitemap y robots.
- 2026-12-15 · A04 · Redirecciones en Rank Math (si no importa el CSV, Redirection). Nunca en `.htaccess`.
- 2026-12-15 · A14 · Se permiten los bots de buscadores y de IA. Sin `llms.txt`.
- 2026-12-15 · A18 · Destinos internos: «Serveis» del pie → `/#que-fem`; «Totes les memòries» → `/transparencia/#memories`; CTA «Explica'ns el teu projecte» → `mailto:` con el email de opciones.

## Técnica

- 2026-12-16 · A64 · Tema: GeneratePress gratis como padre + hijo `raons` con plantillas PHP ligeras propias, sin maquetador visual (sin Elementor, Divi ni Listing Grid). El hijo pinta todo lo visible, quita CSS, JS y microdatos de GP y no muestra Customizer de diseño ni panel «Layout»; sin GP Premium. Matiza Paquete §3: no rehacer lo básico de WordPress, que dio problemas en L'apòstrof, y mismo método que Vi Rei. Lista base en [stack.md](../03-arquitectura/stack.md).
- Paquete §3 · CPT, campos, relaciones y repeaters con JetEngine. Si algo no se puede hacer así, se avisa antes de usar código propio.
- Paquete §3 · Cuerpo del artículo con Gutenberg limitado a los bloques de la lista del paquete.
- Paquete §3 · Inter 400 y 500 alojada en el servidor (woff2), sin servicios de terceros.
- 2026-12-15 · A05 · Plugins de apoyo: Safe SVG y Yoast Duplicate Post.
- 2026-12-16 · A71 · Orden manual por arrastre también en los grupos de documentos (`grup_document`), como en A55; desaparece su campo `ordre`. El orden se guarda en un metadato oculto del término, porque WordPress no tiene orden nativo de términos. Monogràfic y Document siguen con orden nativo (de A13).
- 2026-12-15 · A19 · Comentarios cerrados en todo el sitio (deducido de «Sin formularios», Paquete §1).
- 2026-12-16 · A65 · Plugins extra y operación: WP Compress solo en producción (caché de página, imágenes y CDN; sin combinar ni retrasar el JS y CSS del tema), sin Redis, cron real en producción, sin plugin de seguridad (lo da el alojamiento) y copias por SSH verificadas. Porque la web es pequeña y pública, y no se duplica lo del alojamiento.
- 2026-12-16 · A27 · Cookies sin banner mientras no haya analítica ni contenidos de terceros (solo cookies técnicas); Complianz solo si se añade analítica con cookies (A73, pendiente).

## Panel de administración

- 2026-12-16 · A51 · Plugin propio `raons-functions` para la experiencia de edición: menú, miniaturas, notas, arrastre, duplicado de apartados y documentación. Sin tipos ni campos: los datos siguen en JetEngine (D01). Es el aviso del Paquete §3 sobre código propio. Detalle: [stack.md](../03-arquitectura/stack.md).
- 2026-12-16 · A50 · Mismo estilo de panel en Transparència, Monogràfics y la página de opciones: miniaturas, solo los campos que tocan, ayuda corta y nota. Porque quien edita entiende de qué va y es fácil de explicar.
- 2026-12-16 · A52 · Opciones `forma` y `fons` con dibujo, con estilos de admin sobre el radio de JetEngine; si el dibujo falla, queda el texto.
- 2026-12-16 · A53 · Nota «Què controla aquesta pantalla», en catalán, en cada pantalla de edición y en cada lista.
- 2026-12-16 · A61 · La ayuda del campo `forma` avisa de que las filas de la forma anterior se guardan pero no se ven.
- 2026-12-16 · A60 · Al editar un apartado se ve la lista de sus subapartados, con enlaces y orden, solo para ver.
- 2026-12-16 · A47 · «Duplica» en Apartat y Subapartat con Yoast Duplicate Post (amplía A05).
- 2026-12-16 · A54 · Duplicar un apartado copia también sus subapartados, en borrador y colgando de la copia (código en `raons-functions`).
- 2026-12-16 · A48 · Apartats y subapartats se ordenan arrastrando en la lista y el orden se guarda solo.
- 2026-12-16 · A55 · Orden nativo de WordPress en Apartat, Subapartat, Servei y Persona, como Monogràfic y Document (amplía A13), y todos se ordenan arrastrando en su lista, como en A48: desaparece su campo `ordre`.
- 2026-12-16 · A56 · El arrastre es código propio en `raons-functions`, solo en las listas que toca y con teclado; sin plugin de orden de terceros.
- 2026-12-16 · A49 · Página de documentación dentro del admin que explica cómo se edita todo, con guía para IA. Modelo: la de L'apòstrof (`lapostrof-functions/includes/doc-viewer.php`).
- 2026-12-16 · A59 · La página de documentación copia el aspecto de L'apòstrof; las pantallas de edición siguen con el aspecto de WordPress y JetEngine.
- 2026-12-16 · A57 · Los archivos de la documentación no se abren por URL y solo se leen desde el admin (letra ajustada por A62).
- 2026-12-16 · A62 · La documentación va en la carpeta `doc/` de `raons-functions`, cerrada por URL, y se sube con el plugin. Porque el deploy solo publica unidades de `web/`.
- 2026-12-16 · A63 · «Rewrite & Republish» de Duplicate Post desactivado. Raons ya tiene borradores, revisiones y «Duplica».
- 2026-12-16 · A58 · Sin skill de Novamira: la guía para IA vive en la página de documentación y lleva un prompt listo para copiar y pegar en Novamira, Codex o Claude.

## Diseño

- 2026-12-15 · D04 · Ruta visual trasladada: framework y maquetas HTML/CSS, comparados con las capturas, y después el paso al tema PHP de WordPress.
- 2026-12-15 · R01 · Framework de verdad: cada estilo se escribe una sola vez (clase base y modificadores BEM, `.boto` → `.boto--blanc`), nombres genéricos y no por página, textos solo con los estilos tipográficos, espacios solo con tokens, CSS mínimo y reutilizable, y una guía de cómo se maqueta con él. Amplía la regla 15 (regla general, para llevar a `lmb`).
- 2026-12-15 · R02 · `clamp()` solo en los 4 tamaños de letra que la agencia da así (Portada, Títol, Subtítol, Entradeta). Todo lo demás con valor fijo de móvil hasta 1023 y de desktop desde 1024. Manda sobre `crear-framework-ui`.
- 2026-12-15 · C3 · Framework y Home se hacen con Taste leído entero (generador de la skill), por debajo de D09: no cambia nada del Figma ni añade motion; aporta oficio y su preflight de 62 casillas.
- 2026-12-15 · C4 · Framework, demo y guía en `06-framework/`; maquetas en `07-maquetacion/`. Nada de maquetas en `web/`.
- Paquete §2 · El resultado debe coincidir con las capturas a 1440 y 390 px. Si la agencia y el Figma no coinciden, manda el Figma.
- Paquete §4 · `bg/inverse` en un único token, para cambiarlo de golpe al petróleo `#0f475d` si se confirma.
- Paquete §9 · Transparència móvil plegada: vale la versión de la página «Mobile»; la de «Desarrollo» está descartada.
- Paquete §9 · Acordeones móviles de «Què fem» y Transparència: cerrados por defecto y sin autocierre.
- Paquete §5.3 · Subapartados de Transparència cerrados con «+» dentro del apartado abierto (manda el Figma).
- 2026-12-15 · F01 · Espaciado entre letras de la agencia, en porcentaje del tamaño (Portada −2 %, Títol −1,5 %, Subtítol −1 %, Entradeta −0,5 %, Etiqueta +2 %), que es lo que se ve en el Figma. `tokens.css` lo da en px por error de extracción.
- 2026-12-15 · F02 · El foco del teclado es claro sobre los fondos oscuros, para que se vea.
- 2026-12-15 · F03 · Menú móvil sin divisores entre enlaces, como la captura.
- 2026-12-15 · F04 · El título de «Què fem» va en ocre al 50 % de opacidad, sin color nuevo.
- 2026-12-15 · F05 · El visor de proyectos recorre los proyectos en círculo: después del último, el primero.
- 2026-12-15 · F06 · En desktop, el beige del hero baja hasta «Què fem»: la franja blanca de 72 px del Figma es un error.
- 2026-12-15 · F07 · Espacio de sección de la agencia: desktop 80 arriba y 96 abajo (120 en «Un equip plural»); móvil 56 y 64.
- 2026-12-15 · F08 · Inter 4.1 alojada en local. Los cortes de línea distintos del Figma son del render.
- 2026-12-15 · F11 · En móvil, los proyectos de cada servicio van en carrusel (documentación de la agencia y wireframe), no apilados como la captura.
- 2026-12-15 · F12 · Las fotos se recortan por el centro, sin campo de punto focal. La guía de Raons dirá «lo importante, en el centro de la foto».
- 2026-12-15 · F13 · No se fuerzan los cortes de línea del Figma: los textos se editarán.
- 2026-12-15 · F14 · La foto del visor desktop no se deforma: el estiramiento del Figma es un fallo.
- 2026-12-15, ampliada 2026-12-16 · H03 · Un solo hover en toda la web, definido una vez en el framework: el icono invierte fondo y dibujo; si el resultado coincide con el fondo de la zona, va sin relleno, con borde y dibujo del color contrario. En un botón con texto e icono solo cambia el icono; un botón sin icono se invierte él mismo; los enlaces de texto se subrayan. La agencia no diseñó el hover; esta regla sustituye su propuesta provisional.
- 2026-12-16 · H04 · Pestañas e índices (lista de pestañas común) no se subrayan al pasar el ratón: se pintan como la activa. Amplía H03.
- 2026-12-16 · H05 · Tarjeta de persona clicable entera hacia el LinkedIn (un solo enlace estirado); al pasar el ratón solo cambia la flecha, el «in» no. Sin LinkedIn, tarjeta no clicable, sin «in» ni flecha.
- 2026-12-16 · F82 · El framework es la ley: siempre se usa; antes de crear o ajustar una pieza se busca una parecida y se reutiliza; nunca dos componentes ni dos estilos para lo mismo (caso: pestañas de «Què fem» e índice de Transparència, unificados). Regla general, para llevar a `lmb`.
- 2026-12-16 · F83 · Piezas repetidas unificadas: foto en cover, reseteos, foco, radio, barra y pie del visor (1–6); acordeón de «Què fem» en móvil = lista de pestañas (A); botón del índice = círculo amarillo de 40 (B); parte común de `.fila` y `.taula__fila` (E). No se unifican la 7, C, D ni F (función distinta o riesgo).
- 2026-12-16 · F84 · Logo de la cabecera: el original de Raons (marca y letras, sin el lema, de [material-raons/logo/](material-raons/logo/)); el exportado del Figma salía deformado y con otra marca. Se pregunta a la agencia si su marca era intencionada.
- 2026-12-16 · A70 · El botón flotante del índice no lleva hover: solo aparece en móvil; conserva el foco de teclado.
- 2026-12-16 · A72 · El Artículo solo lleva compartir en el panel lateral (LinkedIn y Copiar enllaç), como pinta el Figma; no hay bloque final (sustituye a A22).
- 2026-12-16 · A24 · Al copiar el enlace, el propio botón dice «Copiat» un momento (también para lector de pantalla), sin piezas nuevas.
- 2026-12-16 · A44 · Pastillas de anterior · siguiente del monogràfic en el oscuro general; no se añade el marrón del Figma (D09).
- 2026-12-15 · D11 · Autoridad de estilos: `06-framework/framework.css` es la única fuente de estilos (ruta D04); el tema WordPress lo carga tal cual, sin `theme.json` de estilos ni CSS propio por plantilla.
- 2026-12-15 · F15–F31 · Las medidas del Figma que no encajan en la escala se ajustan al estilo o token más cercano, como están en [framework-ui.md](../06-framework/framework-ui.md) §10.

## Contenido

- Paquete §9 · Erratas corregidas en catalán: trajectòria, Transparència, Monogràfic, Què oferim. Ninguna otra sin preguntar.
- Paquete §9 · Metodologia, 6.º eje: se copia tal cual y queda marcado como pendiente.
- 2026-12-15 · A08 · El hero de la Home se edita en opciones generales; el de Transparència, en los campos de su página.
- 2026-12-15 · A09 · Dos franjas destacadas a la vez en desktop (Article y Monogràfic), como el Figma; en móvil, solo la primera.
- 2026-12-15 · A21 · Franjas: todo editable desde Opciones. Cada una (amarilla y negra) se activa o no y tiene etiqueta, texto, texto del botón y URL; se puede ver una, cualquiera de las dos, o las dos.
- 2026-12-15 · A11 · La cabecera del listado de Monogràfics se edita en opciones generales.
- 2026-12-15 · F09b · Equipo: icono de LinkedIn y, a su lado, la flecha ↗ del Figma. La flecha es dibujo, dentro del mismo enlace a LinkedIn. Sustituye a F09.
- 2026-12-15 · F10 · Un solo texto para desktop y móvil cuando el Figma los da distintos: la versión completa («Ajuntament de Tarragona», «novembre 2022 - novembre 2023», «Municipal»).
- 2026-12-15 · A16 · «Què oferim» en dos columnas que se reparten solas, sin campo; el 5 + 3 de Participació puede salir 4 + 4 (como F13).
- 2026-12-16 · A23 · Los vídeos del cuerpo del artículo se suben como archivo propio a WordPress, no incrustados.
- 2026-12-16 · A25 · Los prefijos de relleno del paquete («Títol —», «Cos de text —») se dejan en las maquetas; en WordPress entran los textos reales.

## Transparència

- Paquete §5.3 · Dos tipos encadenados, Apartat y Subapartat, con orden numérico, fondo por apartado y formas de fila de una lista cerrada (11).
- Paquete §5.3 · Formas de fila ampliables sin tocar las demás (una plantilla, sus campos y su miniatura).
- 2026-12-15 · A06 · Apartat con campo propio para el texto corto del índice; si está vacío, usa el título.
- 2026-12-15 · A07 · Subapartat con interruptor «sin cabecera» para los bloques que van sin acordeón.

## Memòria, Monogràfics y proyectos

- Paquete §9 · Memòria: bloques A y B siempre; «Gràcies» activable en cada memoria.
- 2026-12-15 · A10 · Gráficos de la Memòria dibujados desde un subcampo `valors` con las cifras de cada segmento.
- 2026-12-16 · A33 · `valors` se escribe separado por «;», con decimal con coma o punto («12,5; 30»), para que Raons lo escriba como en catalán sin ambigüedad (completa A10).
- 2026-12-16 · A34 · El texto de las tarjetas de proyecto de la Memòria sale de `el_repte`, recortado a 3 líneas (A69) con una pieza de recorte del framework.
- 2026-12-16 · A35 · Al abrir un proyecto desde la Memòria, el contador del visor dice «Memòria 2025» (como el servicio en la Home).
- Paquete §9 · Proyectos de la Memòria: mismo visor único que los de la Home.
- Paquete §9 · Monogràfics: el botón «Monogràfics» de la cabecera pasa a «Home». Listado y 2 plantillas (con y sin destacado). Recursos propios de cada monogràfic (6–8).
- 2026-12-15 · A15 · El visor recorre la lista del bloque que lo abre (servicio o memoria); por URL directa, la del servicio del proyecto; un proyecto sin lista se abre solo, sin contador ni flechas.
- 2026-12-15 · A17 · Anterior/siguiente de Memòria y «Altres monogràfics» en círculo, como el visor (F05); con un solo elemento no se pinta.
- 2026-12-15 · A20 · Si los valores del gráfico de la Memòria no se pueden leer, el gráfico no se dibuja y el dato queda en texto.
- 2026-12-16 · A30 · «/ monogràfics» de la cabecera amarilla enlaza al listado.
- 2026-12-16 · A31 · El menú móvil abierto en Monogràfics va en amarillo, como su cabecera.
- 2026-12-16 · A32 · Monogràfics solo en amarillo en la primera versión; si quieren otros colores, se añade un campo de color.
