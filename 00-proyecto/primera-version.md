# Primera versión · web de Raons

> **Vigente · 2026-12-15 · No sustituye a nada.** Contrato de alcance LMB (plantilla `plantilla-primera-version.md`). Lo que no está en el paquete va como `[pendiente]`.

Fuente del alcance: [PROMPT-agente-desarrollo.md](raons-figma-ia/PROMPT-agente-desarrollo.md) §1, §8 y §10 («Prompt»).

## Identidad y acuerdo

- ID: `RAONS-WEB-V1` · Versión 1 · Estado: **acordada** (Misha, 2026-12-15).
- Fuente: alcance acordado con la agencia (Prompt §1). Fecha del acuerdo con el cliente: `[pendiente]`.
- Finalidad: `comercial` (web de una cooperativa de servicios; sin venta online).

## Resultado y destinatario

- Resultado que se comprueba: raons.coop en WordPress, igual que el Figma a 1440 y 390 px, con todo lo editable desde el administrador según Prompt §5.
- Destinatario: administraciones públicas, ciudadanía, entidades de la economía social y quien busca la transparencia de la cooperativa (ver la [síntesis](descubrimiento.md)). Usuario del administrador: el equipo de Raons.

## Alcance

**Entra (Prompt §1):**

1. Módulo 1 · Base: sistema de diseño (tokens, tipografía, rejilla, cabecera, pie y menús) y tipos de contenido (Servei, Projecte, Persona, Article, Monogràfic, Memòria, Document, Apartat, Subapartat y opciones globales).
2. Módulo 2 · Plantillas: Home (con los paneles de «Què fem» y el visor de proyecto), Transparència, Memòria anual, Artículo, Monogràfics (listado y plantilla con y sin destacado). Desktop y móvil.
3. Opcionales aceptados: (1) cabecera cambiante en Monogràfics; (2) PDF automático de cada memoria. **Alcance exacto `[pendiente]`**: se pregunta antes de construirlos.
4. Conservar las URLs de la web actual con redirecciones (D05 · Conservar URLs de la web actual).
5. SEO técnico y una primera versión de palabras clave sacada del material, solo para títulos SEO, metadescripciones y URLs (D06 · SEO).

**No entra:**

- Formularios, multilingüe, tienda o pagos.
- Maquetadores visuales (Elementor, Divi, Listing Grid).
- Formas de fila de Transparència fuera de la lista cerrada de 11 (Prompt §5.3).
- Capas «(antic)», «eliminat» o «proposta Claude».
- Crear, reescribir o mejorar textos (D03 · Sin textos nuevos; D09 · Diseño y textos confirmados).
- Diseño de tablet, hover y foco: hasta que se confirmen, provisionales según la propuesta de la agencia (Prompt §4).

## Orden de trabajo (Prompt §8, adaptado a la ruta trasladada D04)

1. Documentación LMB, todos los pasos (D10): auditoría de negocio y palabras clave desde el material, URLs y redirecciones, arquitectura, identidad, dirección de arte y contrato visual.
2. Framework y demo, y una primera maqueta piloto → revisión de fidelidad → tu visto bueno.
3. Resto de maquetas.
4. WordPress: tema base, tipos de contenido y campos, administración de Transparència y opciones globales (se enseña el administrador antes de seguir).
5. Plantillas en este orden: Home, Transparència, Memòria, Artículo, Monogràfics.
6. Opcionales, tras confirmar su alcance.
7. Revisión final.

## Dependencias y restricciones

- Staging `raons.construccio.link` con JetEngine y Novamira. Falta poner los enlaces permanentes y activar el MCP.
- Recursos del cliente o la agencia: SVG del logo y de los 10 logos de «Formem part», el frame «v2 · Components» (iconos), el contenido de otras memorias y el ejemplo de banner del PDF (Prompt §10).
- Límite de tiempo o fecha: sin fecha cerrada (Misha, 2026-12-15).

## Prueba y salida

- Prueba: revisión de cada pantalla contra su captura a 1440 y 390 px, y además a 320 px; teclado, foco, lector de pantalla básico y rendimiento (Prompt §8.9).
- Criterio de salida (Prompt §8): cada pantalla coincide con su captura; ningún texto ni elemento inventado; todo lo editable desde el administrador; lista de pendientes entregada a Misha.
- Preparado para probar ≠ publicado. Publicar en raons.coop requiere una autorización aparte.
- Revisión del alcance: al recibir respuesta a los pendientes de Prompt §10 o al confirmar los opcionales.
