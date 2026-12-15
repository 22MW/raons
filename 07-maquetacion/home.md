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

- **Franja blanca de 72 px** entre el hero y Què fem en desktop (lienzo `#fff` del Figma) no se reproduce: Què fem empieza en `bg-surface`. La CTA del hero sobresale 25 px como en la captura. Confirmar si la franja es intencionada.
- **Iconos:** huecos en lugar de descarga, más/menos, cerrar y LinkedIn. En Equip el Figma enseña dos iconos (LinkedIn y una flecha); se pone solo LinkedIn (E07 «Solo LinkedIn visible»), y por eso algunos nombres caben en una línea en móvil.
- **Proyectos en móvil:** el wireframe pide carrusel; la captura los apila. Se sigue la captura.
- **«Catàleg Serveis PDF» en móvil:** el wireframe lo pone al final; la captura, bajo el título. Se sigue la captura.
- **Acordeón móvil:** cerrado por defecto (instrucción del arquitecto); la captura lo enseña con el servicio 1 abierto. Captura comparable: `home-390-servei-obert.png`.
- **Ilustración del servicio en móvil:** dentro del acordeón, como en la captura (el wireframe no la menciona en móvil).
- **Anterior / siguiente del visor:** el Figma no tiene estado desactivado, así que recorren en círculo. Confirmar.
- **«Copiar enllaç»:** copia sin aviso visible; no hay diseño del aviso.
- **Encuadre de la foto del visor:** el Figma recorta la imagen más a la izquierda; aquí va centrada (`cover`).
- **Cortes de línea:** a 40–72 px el texto sale entre un 0,8 y un 1,5 % más estrecho que en la captura. En el título del hero móvil se fija la caja de texto (340 px, medida) para que corte en 4 líneas como el Figma. Sigue distinto: en móvil la fila 04 de «Què oferim» («Plans Especials i Plans de Millora Urbana») parte en dos líneas por 1–2 px.
- **Participació ciutadana:** el Figma reparte «Què oferim» 5 + 3; se fuerza con `.oferim__element--salt`. En PHP habrá que decidir cómo se marca ese salto.
- **Alto total:** desktop 5251 frente a 5248 (3 px del pie, ya conocido); móvil con el servicio 1 abierto 7463 frente a 7455.

## Motion

Solo la subida de la hoja del visor en móvil (300 ms, ease-out, Prompt §9). Nada con `prefers-reduced-motion`. Sin animación en pestañas ni acordeones (no está diseñada).

## Comprobación (2026-12-15)

Servidor local y Chrome headless con viewport real. Capturas en [_capturas](../web/maquetas/_capturas/): `home-1440`, `home-390`, `home-390-servei-obert`, `visor-1440`, `visor-390`, `visor-390-scroll`, `foco-pestanya-1440`.

- **Posiciones:** medidas con `getBoundingClientRect` y comparadas con las cajas de línea de los textos del Figma: desktop coincide con ±1 px en todas las secciones (Trajectòria 2193, Equip 2816 frente a 2817, Formem part 4091, pie 4924); visor desktop exacto; móvil ±1–8 px salvo los cortes de línea citados.
- **Teclado:** pestañas (flechas, Inicio, Fin, Tab al panel), acordeón (Enter y Espacio, varios abiertos a la vez), visor (Enter en la tarjeta, foco en «Tancar», Esc, atrás del navegador, foco devuelto a la tarjeta, URL que cambia y vuelve). Todo correcto a 1440 y 390.
- **Consola:** sin errores salvo el 404 de `favicon.ico`. **Sin scroll horizontal** a 320, 390, 768, 1024, 1200, 1440 y 1920. El visor a 1024 × 768 se estrecha sin desbordar.
- **No hecho:** revisión de fidelidad independiente (la lanza el Jefe en sesión nueva), detector de `tools/design-qa` (motor no instalado), lector de pantalla, Safari y Firefox, y prueba real de «Copiar enllaç» (headless no da permiso de portapapeles).
