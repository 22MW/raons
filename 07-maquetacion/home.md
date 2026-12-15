> **Vigente · 2026-12-15 · No sustituye a nada.**

# Maqueta piloto · Home y visor de proyecto

Primer template del sistema (T5, skill `crear-maqueta-template`). Traslada el Figma tal cual (D09) con las clases del [framework](../06-framework/framework-ui.md); lo que faltaba se ha añadido al framework.

- **Archivo:** [home.html](../web/maquetas/home.html). Usa [framework.css](../web/maquetas/assets/css/framework.css) y [framework.js](../web/maquetas/assets/js/framework.js); no tiene CSS ni JS propio.
- **Fuentes:** wireframe [Home y Visor](../03-arquitectura/wireframes.md) · URL `/` en [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv) · textos de [textos-completos/](../00-proyecto/raons-figma-ia/textos-completos/) (`desktop-v2-01-home`, `desktop-llista-panell-*`, `desktop-v2-02-pop-up-projecte`, `mobile-01-home`, `mobile-02-*`) · [capturas](../00-proyecto/raons-figma-ia/capturas/) `658:2636`, paneles `686:8806/8920/9102/9263/9400`, `686:9619`, visor `658:2942`, `686:9963`, `686:9936`.
- **Modo:** PERSUADE. Que una administración entienda qué hace Raons (servicios con su prueba: proyectos, trayectoria, equipo, redes) y escriba («Explica'ns el teu projecte»).

## Estructura

Orden del wireframe: nav (E01) → franjas (E02; 2 en desktop, 1 en móvil) → hero (E03) → Què fem con los 5 servicios y sus 3 proyectos (E04, E05) → Trajectòria (E06) → Un equip plural (E07) → Formem part (E08) → pie (E09). Fuera del flujo: menú móvil y visor, los dos `<dialog>`.

- **Què fem:** desktop con pestañas verticales, servicio 1 activo e ilustración del servicio debajo de la lista. Móvil: acordeón cerrado por defecto y sin autocierre (Prompt §9, manda sobre la agencia). Un mismo HTML sirve a las dos vistas.
- **Tarjetas de proyecto:** enlaces reales a `/projectes/[slug]/` con las URL del inventario (A01). Con JS abren el visor; sin JS, navegan.
- **Visor:** uno solo para todas las tarjetas. URL propia con History API; Esc, «Tancar» y atrás cierran; anterior / siguiente dentro del servicio; «Copiar enllaç». Para abrirlo directo (capturas o entrada por URL): `home.html?projecte=[slug]`.
- **Huecos:** logo e iconos que no existen (descarga, más, menos, cerrar, LinkedIn) llevan `.hueco` con una palabra; no se dibujan.

## Campos (`data-camp`)

Cada texto o imagen editable lleva `data-camp` con su futuro campo de [arquitectura-datos.md](../03-arquitectura/arquitectura-datos.md), para pasarlo a PHP:

| Prefijo | Origen | Ejemplos |
| --- | --- | --- |
| `home.` | Opcions globals › Home | `hero_context`, `hero_titular`, `hero_intro`, `trajectoria.xifra/text/enllac`, `equip_intro`, `formem_part_intro`, `xarxes.logo` |
| `franges.` | Opcions › Franges | `tipus`, `text`, `enllac` |
| `contacte.` / `arxius.` | Opcions › Contacte, Arxius | `email`, `telefon`, `adreca`, `linkedin`, `whatsapp`, `newsletter`, `cataleg_serveis` |
| `servei.` | CPT Servei | `post_title`, `ordre`, `descripcio`, `que_oferim.element`, `ilustracio`, `projectes` |
| `projecte.` | CPT Projecte | `post_title`, `subtitol`, `servei`, `dates`, `client`, `imatge_destacada`, `el_repte`, `que_vam_fer`, `cita`, `cita_atribucio` |
| `persona.` | CPT Persona | `post_title`, `imatge_destacada`, `linkedin` |

Fijos en el tema (no editables): etiquetas «Què oferim» y «Projectes relacionats», textos de los botones, ilustración del hero, «raons.coop».

## Añadido al framework en esta tarea

Todo documentado en [framework-ui.md](../06-framework/framework-ui.md): ritmo de sección medido, `.hueco`, `.icona--esquerra`, `.boto--blanc`, `.boto-fletxa--40`, `.titol-seccio` (con **F04**), `.capcalera-seccio`, `.intro-seccio`, `.seccio--pb-gran`, `.franja--nomes-desktop`, `.hero`, `.serveis`/`.pestanya`/`.servei`, `.oferim`, `.projectes`/`.projecte-targeta`, `.xifres`, `.persones`, `.xarxes`, `.visor`, `.pendent`; y en `framework.js` los servicios y el visor. Ninguna decisión local fuera del framework.

## Contenido pendiente `[pendiente]`

Copiado del Figma tal cual, sin corregir:

1. «Plans d'Ordenació Urbanística **Municipa**» (desktop; el móvil dice «Municipal»). Se usa el texto de desktop.
2. «Redacció de **reglaa ments** i guies de participació» (Administració deliberativa): parece un artefacto del PDF.
3. Las intros de **Un equip plural** y **Formem part** repiten el texto de Urbanisme participatiu.
4. **Trajectòria:** la agencia dice que sustituirá una cifra; se copian las 4 del Figma. Los 4 círculos de flecha no tienen destino (`#`).
5. **Visor, fechas y cliente:** desktop «novembre 2022 - novembre 2023» / «Ajuntament»; móvil «nov. 2022 – nov. 2023» / «Ajuntament de Tarragona». Se usa la versión más completa de cada uno (en móvil las fechas ocupan 2 líneas).
6. **Visor, proyectos 2 y 3:** solo hay título, cliente e imagen. Subtítulo, fechas, textos y cita quedan como `[pendiente: …]` visibles.
7. **Reparto de los 3 párrafos del POUM** entre `el_repte` y `que_vam_fer`: supuesto (1 + 2). En móvil el Figma junta los párrafos 2 y 3 sin separación.
8. Destinos: CTA «Explica'ns el teu projecte» → `mailto:hola@raons.coop` (propuesta del wireframe); «Catàleg Serveis PDF», LinkedIn de cada persona, LinkedIn, WhatsApp y Newsletter del pie → `#`.
9. Erratas corregidas (decididas): «trayectoria» → «trajectòria», «Transparencia» → «Transparència», «Monografico» → «Monogràfic», «QuÈ oferim» → «Què oferim».

## Diferencias que siguen frente al Figma

- **Franja blanca de 72 px** entre el hero y Què fem en desktop (lienzo `#fff` del Figma) no se reproduce: Què fem empieza en `bg-surface`. La CTA del hero sobresale 25 px como en la captura. Pendiente de Misha.
- **Iconos:** huecos en lugar de descarga, más/menos, cerrar y LinkedIn. En Equip el Figma enseña dos iconos (LinkedIn y una flecha); se pone solo LinkedIn (E07 «Solo LinkedIn visible»), y por eso algunos nombres caben en una línea en móvil (Equip móvil 1791 frente a 1801). Pendiente de Misha.
- **Proyectos en móvil:** el wireframe pide carrusel; la captura los apila. Se sigue la captura.
- **«Catàleg Serveis PDF» en móvil:** el wireframe lo pone al final; la captura, bajo el título. Se sigue la captura.
- **Acordeón móvil:** cerrado por defecto (instrucción del arquitecto); la captura lo enseña con el servicio 1 abierto. Captura comparable: `home-390-servei-obert.png`.
- **Ilustración del servicio en móvil:** dentro del acordeón, como en la captura. Faltan en el paquete el SVG móvil de urbanismo (nodo `686:9652`) y el de Participació con sus arcos (`686:9400`): se usa el que hay (+7 px en Què fem móvil).
- **Anterior / siguiente del visor:** el Figma no tiene estado desactivado, así que recorren en círculo. Confirmar.
- **«Copiar enllaç»:** copia sin aviso visible; no hay diseño del aviso.
- **Encuadre de imágenes** (utilidad `.enquadre`, provisional hasta el campo de punto focal):
  - Visor móvil: el Figma amplía ×1,12 sobre el grupo. Con `.enquadre--apropat` (32 % 64 %, ×1,12) la diferencia media de píxeles baja de 53 a 26,3.
  - Visor desktop: el Figma enseña la foto **estirada en horizontal** (×1,33; con ese estiramiento la diferencia cae de 31 a 6). No se reproduce sin deformar la foto; con la misma utilidad baja de 54,3 a 48,1.
  - Tarjetas: las móviles 1 y 2 y las desktop 1 y 3 ya coinciden con `cover` centrado. La tarjeta 3 va a 33 % vertical en móvil y centrada en desktop: un solo punto focal no sirve para las dos. Pendiente.
- **Cortes de línea** (ver estudio de Inter abajo). Siguen distintos: panel Disseny 1440 (nuestra línea 2 mide 995 de 996 px y cabe «responguin»; el Figma parte), Participació 1440 punto 05 (430,9 px en 430), entradilla de Sostenibilitat 1440, fila 04 de «Què oferim» en móvil (308 frente a 305 px, +24 px de alto). Los párrafos del visor 1440 ya coinciden (vuelta 2). En el título del hero móvil se fija la caja (340 px, medida) para que corte en 4 líneas.
- **Participació ciutadana:** el Figma reparte «Què oferim» 5 + 3; se fuerza con `.oferim__element--salt`. En PHP habrá que decidir cómo se marca ese salto.
- **Alto total:** desktop 5249 frente a 5248. Móvil con el servicio 1 abierto 7473 frente a 7455: Què fem +31 (fila 04 en dos líneas e ilustración móvil) y Equip −10 (iconos).

## Correcciones de la revisión de fidelidad (T7)

Medidas con tinta en las capturas (PIL) frente a las del Figma. Antes → después (Figma).

| Punto | Cambio en el framework | Medida |
| --- | --- | --- |
| Títulos de tarjeta en móvil | `.projecte-targeta__titol` a 16/24 en todas las anchuras (fuera `t-cos`) | 1.ª línea del título 2: ~307 → 329 px (328) |
| Títulos de sección desktop | `--seccio-pt` 56→80 y `.intro-seccio` 18→24 con `clamp`; reajustes en Què fem, servicios y cifras para que la entradilla y lo de debajo no se muevan | Títulos 8–9 px altos → Equip 2907 (2907), Formem part 4183 (4182); Catàleg 1015, pestaña 1107, panel 1115, ilustración 1495 iguales; Trajectòria móvil 631 → 634 (634) |
| Pie desktop | `.peu__marca` margen 43→40 | «raons.coop» 5135 → 5133 (5132); página 5251 → 5249 (5248) |
| Indicador del visor | Barra de 8 px, pulgar `--border-default`, radio 4, pista transparente con 19 px arriba y abajo; `scrollbar-width: thin` donde no hay `::-webkit-scrollbar` | El estilo calculado da `rgb(214,208,188)` y 8 px reservados. Chrome headless no pinta barras y a 1440 × 900 el texto del POUM cabe (508 de 510 px), así que en la captura no se ve. Sin comprobar a ojo |
| Logo Pamapam | Copia en `assets/img/xarxes/` recortada 208 → 207 px (fuera la columna gris) | El original del paquete no se toca |
| Tracking del Subtítol (32 px) | `--ls-subtitol` de −1px a −0,5px en desktop; menú móvil y título del visor móvil a −0,5px; cita del visor móvil 24/30 con −1 % | Menú: −5/−5 → +1/0 px; cita: −20/−12 → −3/−1; título del visor móvil 260/287 → 269/295 (272/296); cita móvil 250/322/231 cuadra |
| Párrafos del visor 1440 (vuelta 2) | `.visor__text` con 27 px de relleno derecho (antes 11): caja de texto de 540 → 524 px; el indicador sigue en x 1303–1310 | «…participació de la» medía 528,3 px y partía tras «la»; ahora los 3 párrafos cortan como 658:2942 («participació de» 511, «per fer» 492, «la ciutadania,» 429) |
| Titular del hero desktop (vuelta 2) | `.hero__titol` margen 12 → 16 y `.hero__intro` 171 → 167, para que la intro no se mueva | Tinta del titular 312 → 316 (316); líneas 395 y 474 (395, 475); intro 708 (707), CTA 881 (881), página 5249 |
| Encuadre | Utilidad `.enquadre` (6.18) y `.enquadre--apropat` en el visor del POUM | Ver «Encuadre de imágenes» arriba |

### Estudio de Inter (punto 6)

Se compararon la Inter 4.1 del proyecto, la 3.19 y la variable de Google Fonts (v21, automática y con `opsz` 14) midiendo la tinta de las mismas líneas contra el Figma (px de diferencia):

| Línea | Figma | 4.1 | 3.19 |
| --- | --- | --- | --- |
| «Transformem entorns» 72 | 696 | −4 | −8 |
| «posant les persones al» 72 | 721 | −9 | −10 |
| «Un equip plural» 72 | 480 | −3 | −7 |
| Entradilla 24 | 932 | −4 | −10 |
| Fila «Què oferim» 19 | 351 | +3 | +1 |
| Línea 798 px | 798 | −4 | −8 |
| Párrafo del visor 16 | 512 | +3 | +1 |
| Cita del visor 32 −1px | 506 | −20 | −21 |
| Título del visor 48 | 405 | 0 | 0 |
| Entradilla 18 | 324 | −4 | −6 |
| Texto 40 | 272 | −2 | −5 |
| Fila 04 móvil | 305 | +3 | +1 |

La variable de Google en automático sale −68 px en la primera línea; con `opsz` 14, igual que la 4.1. **Conclusión:** la versión de Inter no es la causa (la 4.1 es la más cercana); quedan diferencias de render de ±1 % cuyo signo cambia con el tamaño, y no hay un token que las corrija todas. Solo el tracking del Subtítol estaba mal y se ha corregido. Los cortes citados arriba quedan pendientes; si importan, la salida es fijar la caja de esos textos, con OK de Misha.

## Motion

Solo la subida de la hoja del visor en móvil (300 ms, ease-out, Prompt §9). Nada con `prefers-reduced-motion`. Sin animación en pestañas ni acordeones (no está diseñada).

## Comprobación (2026-12-15, tras T7)

Servidor local y Chrome headless con viewport real. Capturas en [_capturas](../web/maquetas/_capturas/): `home-1440`, `home-390`, `home-390-servei-obert`, `visor-1440`, `visor-390`, `visor-390-scroll` (regeneradas en T7) y `foco-pestanya-1440` (de T5).

- **Posiciones:** desktop coincide con ±1 px en las secciones medidas; móvil ±1–3 px salvo Què fem (+31) y Equip (−10), por las causas citadas.
- **Teclado:** pestañas (flechas, Inicio, Fin, Tab al panel), acordeón (Enter y Espacio, varios abiertos a la vez), visor (Enter en la tarjeta, foco en «Tancar», Esc, atrás del navegador, foco devuelto a la tarjeta, URL que cambia y vuelve). Correcto a 1440 y 390 tras T7.
- **Consola:** sin errores salvo el 404 de `favicon.ico`. **Sin scroll horizontal** a 320, 390, 1024, 1440 y 1920 tras T7 (en T5 también a 768 y 1200).
- **No hecho:** ver el indicador de scroll pintado (headless no lo pinta), detector de `tools/design-qa` (motor no instalado), lector de pantalla, Safari y Firefox, y prueba real de «Copiar enllaç» (headless no da permiso de portapapeles).
