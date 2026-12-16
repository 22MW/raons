> **Vigente · 2026-12-16 (noche) · Sustituye a la versión del 2026-12-16.** Tema GeneratePress + hijo `raons` (A64), operación (A65), documentación en `doc/` del plugin (A62) y «Rewrite & Republish» apagado (A63).

# Arquitectura del sistema — Raons (raons.coop)

Pasada de `arquitectura-sistema` sobre la arquitectura ya hecha: componentes, flujos y estados, interfaces entre piezas, decisiones por componente y la comprobación de lo más incierto. **No repite** lo que ya está en su sitio: estructura de pantallas en [wireframes.md](wireframes.md), modelo y editabilidad en [arquitectura-datos.md](arquitectura-datos.md), plugins y plantillas en [stack.md](stack.md), SEO en [seo-tecnico.md](seo-tecnico.md), servidor en [diagnostico-entorno.md](diagnostico-entorno.md). Decisiones: [decisiones.md](../00-proyecto/decisiones.md). Alcance: [primera-version.md](../00-proyecto/primera-version.md). Fuente de todo: el [paquete](../00-proyecto/raons-figma-ia/) (D02 · El paquete es la fuente; D09 · Diseño y textos tal cual).

## 1. Resultado y restricciones que mandan

- Resultado: raons.coop en WordPress, igual que las capturas a 1440 y 390, con todo lo editable desde el administrador (RAONS-WEB-V1).
- Un solo canal de código: la web. LinkedIn, WhatsApp y la newsletter son **cuentas externas**: la web solo enlaza a ellas, no se construye nada suyo (ver A12 · Destino de «Newsletter», abierta).
- Restricciones: catalán, **sin formularios** (Paquete §1); nada que no esté en el diseño (D09); sin maquetador (Paquete §3); JetEngine para el modelo (D01); sin librerías JS (Paquete §3).
- Consecuencia de «sin formularios»: la web **no recoge datos de visitantes**. Los comentarios de WordPress quedan cerrados (el formulario de comentarios es un formulario y no está en el diseño).

## 2. Componentes y responsabilidades

| Componente | Qué hace | Dónde vive | Límite de confianza |
| --- | --- | --- | --- |
| Navegador | Pinta HTML del servidor; `framework.css` y `framework.js` (menú, servicios, visor, acordeones, índice, carruseles, copiar enlace) | Visitante | Público, solo lectura |
| Tema `raons` | Plantillas PHP que leen campos y pintan el HTML completo; gráficos SVG de la Memòria; bloques permitidos | Servidor | Código: solo Misha / desarrollador (sin editor de archivos, N06) |
| Plugin `raons-functions` (A51 · Plugin propio para la edición) | Menú «Transparència», dibujos de `forma` y `fons` (A52), notas (A53), lista de subapartados en el apartat (A60), arrastre en Apartats, Subapartats, Serveis y Persones (A48, A55, A56), copia de subapartados al duplicar (A54) y página «Documentació» (A49). Sin tipos ni campos (D01) | Servidor | Código: solo Misha / desarrollador. Arrastre y copia: nonce, capacidad y comprobación en el servidor |
| Documentación del admin (A49, A57, A58) | Archivos `.md` que explican cómo se edita todo y la guía para IA con su prompt | Carpeta `raons-functions/doc/`, cerrada por URL; solo la lee `raons-functions` | Sin URL pública (A57, A62 · Documentación en `doc/` del plugin); se sube con el plugin |
| WordPress | Entradas, páginas, Mediateca, menús, roles (Editor) | Servidor | Raons entra como Editor |
| JetEngine 3.9.3 | Tipos, taxonomía, meta boxes, repeaters, campos «Posts», Options Page | Servidor | Su configuración, solo administrador |
| Rank Math (A03) | Metas, canonical, schema, sitemap, robots y redirecciones (A04) | Servidor | Editor edita títulos y metadescripciones |
| Safe SVG, Duplicate Post (A05, A47) | Subir SVG saneados; duplicar memorias, monogràfics, proyectos, apartados y subapartados | Servidor | SVG solo saneado. Duplicate Post aún no instalado en el staging |
| Novamira + MCP JetEngine | Canal de trabajo del agente | Solo staging (N07) | Poder casi total: nunca en producción sin decisión |
| Terceros | LinkedIn, WhatsApp, `mailto:` | Fuera | Solo enlaces |
| Producción | Sin definir `[pendiente]` | — | Publicar exige autorización aparte |

Las versiones y el detalle de cada pieza están en [stack.md](stack.md); aquí no se repiten.

## 3. Flujos y estados del visitante

| Pieza | Estados | Transiciones y reglas | Error o caso límite |
| --- | --- | --- | --- |
| **Visor de proyecto** | cerrado · abierto desde la Home · abierto desde una Memòria · abierto por URL directa | Clic en tarjeta → URL `/projectes/[nom]/` con History API; «Tancar», Esc y atrás cierran y devuelven la URL de origen. Anterior/siguiente en círculo (F05). Por URL directa: la Home con el visor ya abierto (A01); al cerrar, la URL pasa a `/` | Sin JS o si falla la carga: el enlace navega a la URL y el servidor pinta la Home con el visor (mismo resultado). Campos opcionales vacíos (Àmbit, Ubicació) no se pintan. Contador y anterior/siguiente fuera de un servicio: **A15** |
| **Què fem** | desktop: una pestaña activa (la 1.ª al cargar) · móvil: acordeón, todo cerrado, varios abiertos | Sin JS se ve todo. En móvil los proyectos van en carrusel (F11) | Servicio con menos de 3 proyectos: se pintan los que haya. Reparto de «Què oferim» en 2 columnas: **A16** |
| **Franjas destacadas** | 0, 1 o 2 activas | Desktop: las activas (A09). Móvil: solo la primera activa | Ninguna activa: no se pinta nada |
| **Transparència** | apartados cerrados · varios abiertos · Memòries siempre abierto | Llegar con ancla abre su apartado. Subapartados cerrados con «+» (Paquete §5.3); «sense capçalera» enseña las filas sin acordeón (A07). El índice sigue al scroll | Apartado sin subapartados: solo título e intro. Abrir un subapartado no cierra los demás (Paquete §5.3, a falta de respuesta) |
| **Memòria** | con o sin «Gràcies» | Anterior/siguiente por año | Extremos y una sola memoria: **A17** |
| **Monogràfic** | con o sin «Contingut destacat» (misma plantilla, según el campo) | «Altres monogràfics»: anterior/siguiente por orden (A13) | Extremos: **A17**. Recursos 0: la sección no se pinta |
| **Copiar enllaç** | — | Copia la URL canónica con Clipboard API | Aviso visual no diseñado (punto abierto de la agencia); si el navegador lo niega, no pasa nada visible |
| **Gráficos de la Memòria** | — | SVG dibujado en PHP desde `valors` (A10) | Si `valors` no se puede leer, no se dibuja el gráfico; el dato en texto sigue `[a confirmar]` |

## 4. Flujos del equipo de Raons (Editor)

1. **Proyecto nuevo:** crear Projecte → elegir su `servei` → añadirlo a la lista `projectes` del servicio (o de la memoria). Sin ese último paso no sale en la Home (Paquete §5.2). Si el slug ya es origen de una redirección, se quita antes (ver [seo-tecnico.md](seo-tecnico.md)).
2. **Memòria del año:** en la lista de Memòries, «Duplica» en la del año anterior → sale un borrador con todos los campos y repeaters → cambiar título, `any`, slug (= año), PDF, datos, proyectos y bloques A y B → revisar el título y la descripción SEO (la copia trae los de la anterior) → publicar. Nada se publica solo. Se comprueba en §7.
3. **Artículo:** entrada con los bloques permitidos; puede ir a una franja (opciones) o a un monogràfic (`continguts`, `destacat_article`).
4. **Orden:** apartados, subapartados, servicios y personas se ordenan arrastrando en su lista y el orden se guarda solo (A48, A55); los subapartados, dentro de su apartado. **Transparència:** filas por arrastre en el repeater. «Duplica» en un subapartado copia solo ese; en un apartado copia también sus subapartados, todo en borrador y colgando de la copia (A54). Al cambiar la `forma`, las filas de la anterior se guardan pero no se ven (A61).
5. **Borrar o despublicar** algo que otro contenido elige (proyecto en un servicio, artículo en un monogràfic): las plantillas saltan los IDs que no estén publicados; no se pinta hueco ni enlace roto.
6. **Imágenes:** se recortan por el centro (F12); la guía de Raons dirá «lo importante, en el centro de la foto». Un solo texto por campo para desktop y móvil (F10).
7. **Dudas y ayuda de IA:** menú «Documentació» (A49). Para trabajar con una IA, se copia el prompt de la guía y se pega en Novamira, Codex o Claude (A58).

## 5. Interfaces entre piezas

| Interfaz | Entrada → salida | Contrato | Fallo |
| --- | --- | --- | --- |
| Plantilla ↔ JetEngine | ID de entrada u opción → valores | Leer con la API pública de JetEngine o `get_post_meta`; campos «Posts» devuelven IDs en el orden elegido | Campo vacío: no se pinta (sin texto de relleno) |
| Visor (JS) ↔ servidor | GET `/projectes/[nom]/` → HTML completo | La respuesta lleva el visor ya pintado en un contenedor identificable; el JS solo lo extrae y lo abre. Anterior/siguiente son enlaces reales a otras URL de proyecto | Respuesta no 200 o sin visor: navegación normal |
| Visor ↔ historial | `pushState` con la URL del proyecto; `popstate` abre o cierra | Atrás cierra; adelante reabre | — |
| Rank Math ↔ JetEngine | Plantillas de título y metadescripción → campos (`subtitol`, `benvinguda_text`…) | Variables de campo personalizado de Rank Math | Si no los lee: texto a mano por contenido (§7) |
| Redirecciones | [Inventario](../00-proyecto/auditoria-web-existente/inventario-urls.csv) → reglas 301 | Importación CSV en Rank Math o Redirection (A04) | Ver [seo-tecnico.md](seo-tecnico.md) |
| Agente ↔ WordPress | MCP JetEngine (tipos, meta boxes) · Novamira (resto) | Solo staging (N07) | Si el MCP no cubre algo (Options Page): panel de JetEngine y se documenta |
| `raons-functions` ↔ JetEngine | HTML de las pantallas de edición → dibujos y notas | Solo estilos y textos de admin; no lee ni escribe campos de JetEngine | Si JetEngine cambia su HTML: queda el texto de la opción, sin dibujo (A52) |
| Arrastre (JS) ↔ servidor | Nuevo orden de las filas visibles → «Ordre» nativo (`menu_order`) | Llamada AJAX del admin con nonce y capacidad; reordena solo las entradas de esa lista | Error: aviso y la lista vuelve al orden guardado |
| Duplicate Post ↔ `raons-functions` | Acción `duplicate_post_after_duplicated` (Duplicate Post 4.6+) al duplicar un Apartat → copias de sus subapartados con `apartat` = la copia | Solo en «Duplica» de un Apartat; «Rewrite & Republish» está apagado y, si se activara, no copia hijos (A63 · «Rewrite & Republish» apagado) | Si falla, queda el apartado copiado sin hijos y un aviso |
| Página «Documentació» ↔ archivos `.md` | Ruta fuera de la web → menú, buscador y prompt para copiar | Solo usuarios con permiso de edición; el modelo es `doc-viewer.php` de L'apòstrof (A59) | Sin la carpeta, el menú no aparece |

## 6. Decisiones por componente

Todas cerradas en [decisiones.md](../00-proyecto/decisiones.md) y detalladas, con alternativas descartadas, en [stack.md](stack.md): GeneratePress padre + hijo `raons` (A64, matiza Paquete §3), JetEngine (D01), Rank Math y sus redirecciones (A03, A04), Safe SVG y Duplicate Post (A05, A47), visor sin API REST (A01), Inter local (F08), panel de administración con `raons-functions` (A47–A61, análisis en [temp/analisis-admin-jetengine.md](../temp/analisis-admin-jetengine.md)). Staging: no indexable, `WP_ENVIRONMENT_TYPE=staging`, `Europe/Madrid`, sin editor de archivos y `.mcp.json` con Novamira y JetEngine (N05–N07). Operación (A65): WP Compress solo en producción, cron real, copias por SSH verificadas, seguridad del alojamiento, sin Redis; cookies sin banner mientras no haya analítica (A27). Sin decidir: alojamiento de producción y analítica (A73).

## 7. Incertidumbre decisiva y comprobación temprana

Lo que puede obligar a cambiar el plan es si **JetEngine 3.9.3 y `raons-functions` dan el panel acordado** (A47–A61). El aviso del Paquete §3 sobre código propio ya está dado y aprobado (A51). Se comprueba en el staging **antes** de crear el modelo entero (paso 4 de [primera-version.md](../00-proyecto/primera-version.md)), con un tipo de prueba y no con todos. Antes hace falta instalar Duplicate Post y una primera versión de `raons-functions` con dibujos, arrastre y copia de subapartados. Lo visto en el código de JetEngine 3.8.15 (local) está en el [análisis](../temp/analisis-admin-jetengine.md); la 3.9.3 no se pudo leer.

| # | Qué se comprueba | Éxito | Si falla |
| --- | --- | --- | --- |
| 1 | Campo «Posts» múltiple guarda y devuelve el orden elegido | Orden manual estable al guardar y leer | Repeater con un subcampo «Posts» (orden por arrastre) |
| 2 | Lógica condicional: un repeater visible solo con su `forma` | Solo se ve el de la forma elegida | Aviso a Misha antes de usar código |
| 3 | Dibujos de `raons-functions` sobre el radio de JetEngine en `forma` (11) y `fons` (3) (A52) | Cada opción con su dibujo; el valor guardado no cambia | Queda el texto de la opción; se revisa el HTML real de 3.9.3 |
| 4 | Agrupar 5 tipos bajo el menú «Transparència» con `raons-functions` | Submenú como Paquete §5.1 | Aviso a Misha |
| 5 | Editor guarda la Options Page y no entra en JetEngine, temas ni plugins | Guarda y ve el cambio; sin acceso a lo demás | Ajustar capacidades |
| 6 | Duplicate Post copia los repeaters y campos «Posts» de JetEngine; en un Apartat, copia también sus subapartados colgando de la copia (A47, A54) | Copia íntegra en borrador; el original no cambia | Aviso a Misha; duplicar a mano no es opción para Raons |
| 7 | Rank Math lee los campos de JetEngine en sus variables | Metas con el campo | Texto a mano por contenido |
| 8 | Arrastre en las listas de Apartats, Subapartats (filtrada por apartado), Serveis y Persones, también con teclado (A48, A55, A56) | El orden se guarda solo y la web lo sigue; otros apartados no cambian | Queda el número «Ordre» nativo |
| 9 | La documentación no se abre por URL y sí desde el admin (A57, A62: `raons-functions/doc/`) | 404 o 403 fuera; visible para el Editor | Aviso a Misha antes de subir los archivos |

Segunda incertidumbre: **la Home pintada dentro de la URL de cada proyecto** (A01). Se comprueba con la primera plantilla PHP de la Home: misma salida que `/` más el visor abierto, canónica propia y sin consultas duplicadas.

## 8. Opcionales sin alcance

Cabecera cambiante en Monogràfics y PDF automático de cada memoria (Paquete §1): entran, pero **no se diseña ni se construye nada** hasta que Misha fije su alcance. El campo `pdf` de la Memòria cubre hoy un PDF subido a mano.

## 9. Decisiones A15–A18 (cerradas el 2026-12-15 en [decisiones.md](../00-proyecto/decisiones.md))

- **A15 · Contexto del visor fuera de un servicio.** Contador y anterior/siguiente recorren la lista del bloque que lo abre: la del servicio en la Home, la de la memoria en la Memòria; por URL directa, la del servicio del proyecto. Un proyecto que no esté en ninguna lista se abre solo, sin contador ni flechas.
- **A16 · «Què oferim» en dos columnas.** El reparto se calcula solo (primera columna con la mitad, redondeando arriba), sin campo; el 5 + 3 de Participació ciutadana del Figma pasa a 4 + 4 si no sale solo con CSS (como F13 · Sin forzar los cortes del Figma).
- **A17 · Anterior/siguiente en los extremos.** En Memòria y «Altres monogràfics», en círculo como el visor (F05); con un solo elemento, la navegación no se pinta.
- **A18 · Destinos internos.** «Serveis» del pie → `/#que-fem`; «Totes les memòries» → `/transparencia/#memories` (ancla de la agencia); CTA «Explica'ns el teu projecte» → `mailto:` al email de opciones.
