# Decisiones del proyecto · Raons

> **Vigente · 2026-12-15 · No sustituye a nada (primera versión).** Solo decisiones vigentes del proyecto entero, por bloque. Las superadas pasan a [decisiones-archivo.md](decisiones-archivo.md). Fuente del diseño: [paquete Figma](raons-figma-ia/).

## Proyecto y método

- 2026-12-15 · D01 · La web se construye en WordPress, con acceso por SSH, JetEngine y MCP.
- 2026-12-15 · D02 · El [paquete Figma](raons-figma-ia/) es la fuente de todos los pasos LMB. Los documentos LMB pasan su información a su formato, sin cambiarla y citando la sección de origen; si hay dudas, manda el paquete.
- 2026-12-15 · D03 · Auditoría de negocio hecha con el material del paquete, sin entrevista. Los textos no se crean ni se reescriben. Los documentos LMB pueden pasar el contenido del paquete a su formato habitual, sin cambiarlo y citando la fuente.
- 2026-12-15 · D10 · Se siguen todos los pasos de LMB, sin saltar ninguno. La información del paquete se pasa a los documentos LMB, para que no falte nada al hacer framework, diseño y desarrollo.
- 2026-12-15 · D08 · El proyecto se versiona con git (`22MW/raons`). Commits y push, solo con orden.
- 2026-12-15 · D09 · El diseño y los textos los ha confirmado el cliente y se respetan tal cual. No se añade nada al diseño ni a los textos: ni colores, ni secciones, ni campos, ni funciones, ni animaciones (amplía Paquete §2). Cualquier decisión que no esté en el paquete o en este documento se pregunta a Misha antes de hacerla.

## Entorno

- 2026-12-15 · D07 · El WordPress de trabajo es un staging en el servidor (`raons.construccio.link`).

## URLs y SEO

- 2026-12-15 · D05 · Se conservan las URLs de la web actual (raons.coop), con redirecciones a la nueva.
- 2026-12-15 · D06 · SEO técnico y una primera versión de palabras clave sacada del material, solo para títulos SEO, metadescripciones y URLs. Los textos no cambian (D09).
- Paquete §1 · Una sola lengua: catalán (`lang="ca"`). Sin formularios.

## Técnica

- Paquete §3 · Tema a medida con plantillas PHP ligeras, sin maquetador visual (sin Elementor, Divi ni Listing Grid).
- Paquete §3 · CPT, campos, relaciones y repeaters con JetEngine. Si algo no se puede hacer así, se avisa antes de usar código propio.
- Paquete §3 · Cuerpo del artículo con Gutenberg limitado a los bloques de la lista del paquete.
- Paquete §3 · Inter 400 y 500 alojada en el servidor (woff2), sin servicios de terceros.

## Diseño

- 2026-12-15 · D04 · Ruta visual trasladada: framework y maquetas HTML/CSS, comparados con las capturas, y después el paso al tema PHP de WordPress.
- Paquete §2 · El resultado debe coincidir con las capturas a 1440 y 390 px. Si la agencia y el Figma no coinciden, manda el Figma.
- Paquete §4 · `bg/inverse` en un único token, para cambiarlo de golpe al petróleo `#0f475d` si se confirma.
- Paquete §9 · Transparència móvil plegada: vale la versión de la página «Mobile»; la de «Desarrollo» está descartada.
- Paquete §9 · Acordeones móviles de «Què fem» y Transparència: cerrados por defecto y sin autocierre.
- Paquete §5.3 · Subapartados de Transparència cerrados con «+» dentro del apartado abierto (manda el Figma).

## Contenido

- Paquete §9 · Erratas corregidas en catalán: trajectòria, Transparència, Monogràfic, Què oferim. Ninguna otra sin preguntar.
- Paquete §9 · Metodologia, 6.º eje: se copia tal cual y queda marcado como pendiente.
- Paquete §9 · Equipo: solo LinkedIn como enlace (pendiente de confirmar con la agencia).

## Transparència

- Paquete §5.3 · Dos tipos encadenados, Apartat y Subapartat, con orden numérico, fondo por apartado y formas de fila de una lista cerrada (11).
- Paquete §5.3 · Formas de fila ampliables sin tocar las demás (una plantilla, sus campos y su miniatura).

## Memòria, Monogràfics y proyectos

- Paquete §9 · Memòria: bloques A y B siempre; «Gràcies» activable en cada memoria.
- Paquete §9 · Proyectos de la Memòria: mismo visor único que los de la Home.
- Paquete §9 · Monogràfics: el botón «Monogràfics» de la cabecera pasa a «Home». Listado y 2 plantillas (con y sin destacado). Recursos propios de cada monogràfic (6–8).
