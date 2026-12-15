---
name: arquitectura-datos
description: Traducir entidades y requisitos a datos WordPress, campos, taxonomías, relaciones y vistas justificadas.
---

# Arquitectura de Datos

Estructura de datos del proyecto en WordPress.

Se activa con WordPress existente o elegido. Leer `sistema-lmb/especializaciones/wordpress/datos-vistas.md`, fuente de criterio para almacenamiento, vistas, acceso y nomenclatura. Sin ese componente usar el método común y fuentes de la tecnología pertinente; no convertir esta skill en arquitectura universal.

---

## Regla crítica

No te limites a traducir el CSV.

Debes:
- interpretar el negocio
- detectar entidades clave
- proponer estructura completa

Si algo es obvio a nivel de negocio pero no está en el CSV → lo propones.

---

## Antes de empezar

Fuentes necesarias o contexto equivalente suficientemente definido:

- `01-consultoria/auditoria-negocio.md` o requisitos de uso y operación revisados; no forzar venta a un proyecto personal.
- `02-estrategia/planificacion-urls.csv`, si hay superficies web planificadas; no exigir URL para descubrir datos operativos.
- `03-arquitectura/wireframes.md` validado o propuesta suficientemente definida dentro del mismo encargo, para las vistas que correspondan.
- Stack/convenciones existentes y requisitos de integración, edición y acceso que condicionan la representación física. Si WordPress está elegido pero JetEngine no, no decidir CCT como si fuera core.

Si falta información imprescindible, identifica el dato concreto. Puede elaborarse una propuesta conjunta con wireframes si las dependencias quedan explícitas; no marques como definitiva una decisión basada en un wireframe abierto.

Input condicional:

- `02-estrategia/keywords.csv`, solo si una entidad, taxonomía o archivo necesita contraste con intención de búsqueda.
- Oportunidades de automatización confirmadas en la auditoría, solo para comprobar qué datos leen, actualizan o crean.

### Lectura selectiva

1. Busca en la auditoría oferta, elementos repetibles, operativa y relaciones del negocio; lee esas secciones, no el documento completo por defecto.
2. Si existe CSV pertinente, filtra por `Single:*` y `Archive:*`; después revisa `Home` y `Page` solo para detectar datos globales o entidades embebidas.
3. En wireframes o requisitos equivalentes busca bloques repetibles, filtros, fichas relacionadas y datos que deban editarse de forma estructurada.
4. Si hace falta `keywords.csv`, busca solo términos de la entidad o agrupación dudosa; no lo uses para rehacer la estrategia.
5. Si una automatización consume datos, identifica la fuente de verdad, el identificador estable y el cambio de estado necesario. No diseñes una entidad, tabla o Sheet paralela por comodidad del workflow.

---

## Reglas de nomenclatura

Aplicar WP-N1 de `sistema-lmb/especializaciones/wordpress/datos-vistas.md`: límite técnico CPT separado de convenciones de tipos/campos y del schema de CCT. Conservar slugs heredados aprobados. `curso`, `servicio`, `evento`, `precio`, `descripcion_corta` y `fecha_inicio` siguen como ejemplos, no obligación de renombrar recursos válidos.

---

## Cómo detectar entidades (MUY IMPORTANTE)

No dependes solo del CSV.

Cruza:

- Auditoría → qué vende el negocio
- Keywords → cómo busca el usuario, solo cuando haga falta resolver una decisión estructural
- URLs → qué páginas están previstas
- Wireframes → qué datos repetibles, filtros y relaciones necesita cada template

### Regla clave

Que el negocio venda algo no implica por sí solo un CPT. Evalúa volumen, repetición, edición, relaciones, navegación, filtros, URLs y SEO.

Ejemplo:

- "Cursos de cocina" → entidad `curso`
- "Clínicas veterinarias" → entidad `clinica`
- "Servicios legales" → entidad `servicio`

Si existe intención de búsqueda clara, debe existir contenido o estructura que la cubra; no necesariamente una entidad nueva.

---

## Cómo interpretar tipos del CSV

Campo `tipo`:

- `Single:[Entidad]` → necesidad de detalle; resolver recurso y render, no crear automáticamente un CPT.
- `Archive:[Entidad]` → necesidad de colección/listado; decidir archive nativo, Page con query u otra superficie según WP-V1.
- `Single:Post` → blog nativo
- `Archive:Post` → blog listado
- `Page` → página estática
- `Home` → portada

---

## Regla obligatoria de coherencia

Aplicar WP-V1: definir listado y detalle independientemente, separando función, ruta, recurso nativo y acceso. Documentar el mapeo y cualquier discrepancia del CSV antes de implementar; una entidad puede carecer de Archive o Single con razón funcional. No reinterpretar automáticamente un proyecto ya construido.

---

## Criterios CPT vs CCT

Aplicar WP-D1/WP-D2: responsable existente, comportamiento editorial o operativo, consultas/relaciones, integraciones, acceso y mantenimiento. La fuente especializada conserva alternativas y excepciones; aquí se registra la decisión de cada entidad, sin repetir una tabla de clasificación por URL. CPT privado y CCT con post asociado son posibilidades condicionadas, no decisiones por defecto. FAQs/testimonios/bloques no implican CCT automáticamente.

---

## Editabilidad del contenido

Para elegir tipos y subcampos aplicar `Desglose Y Tipado` de `definir-editabilidad`: analizar cada valor de cualquier componente, no limitarse a los ejemplos ni tomar la tabla siguiente como catalogo cerrado. Prosa formateable prioriza editor nativo/WYSIWYG acotado; texto plano y datos estructurados usan controles adecuados. Registrar tipo logico, control, schema/clave del gestor y validacion por subcampo en la definicion canonica, comprobando version/modulos y alternativas si no existe soporte, sin inventar tipos de API.

Aplicar `definir-editabilidad` junto al wireframe para acordar paginas/secciones/campos y operaciones antes de cerrar datos y stack. Incluir esta seccion en `03-arquitectura/arquitectura-datos.md` o referenciar la fuente arquitectonica equivalente adoptada, sin segunda matriz. Registrar IDs, acuerdo/pendientes, actor, propietario, alcance local/global, interfaz, consumidor, restricciones y estado definido/implementado/verificado; enlazar campos ya definidos, no duplicar el schema.

El output no se limita a CPT/CCT: incluir recursos existentes, Pages, option pages, terminos y usuarios cuando corresponda. Aplicar WP-E1 de `sistema-lmb/especializaciones/wordpress/datos-vistas.md`: nativos y plugin responsable antes de nuevos campos; grupo por tipo/taxonomia no significa valores compartidos. Una Page con plantilla puede ser editable sin otra entidad. Campos de un objeto mostrado en varios sitios conservan ese propietario, no se copian a options por repetirse. Dejar mapeo fisico pendiente si aun no hay stack; no inventar compatibilidad ni implementar desde esta propuesta.

## Tipos de campos

| Tipo | Uso |
|------|-----|
| text | texto corto |
| textarea | texto largo |
| wysiwyg | contenido con HTML |
| number | números |
| date | fechas |
| image | imagen |
| gallery | múltiples imágenes |
| select | lista cerrada |
| checkbox | booleano |
| relation | relación |

---

## Output: `03-arquitectura/arquitectura-datos.md`

El archivo debe contener esta estructura:

# Arquitectura de Datos — [Nombre del proyecto]

## CPTs

Registrar responsable/recurso existente o nuevo, motivo de representación, vistas/consultas y acceso; no crear secciones vacías ni inventar entidades. Conservar el formato vigente de campos y relaciones.

### [Nombre]
- **Slug:** `[slug]`
- **Single:** sí/no
- **Archive:** sí/no
- **Listado/detalle y render:** [vistas requeridas, ruta, consulta/condición y mecanismo; Archive indica archive nativo]
- **Decisión y acceso:** [motivo, quién ve/edita qué registros y comprobaciones pendientes]
- **Descripción:** [para qué sirve]
- **Campos:**
  - `[campo]` ([tipo]): [uso]
- **Taxonomías:** [lista]

## CCTs

### [Nombre]
- **Slug:** `[slug]`
- **Descripción:** [uso]
- **Decisión y acceso:** [motivo, consultas/relaciones, permisos y mantenimiento; post asociado solo si está justificado]
- **Campos:**
  - `[campo]` ([tipo]): [uso]

## Taxonomías

### [Nombre]
- **Slug:** `[slug]`
- **Asociada a:** [CPT]
- **Jerárquica:** sí/no

## Relaciones

| Nombre | Entre | Tipo | Uso |
|--------|-------|------|-----|
| [rel] | [A ↔ B] | one-to-many / many-to-many | [para qué] |

## Diagrama

```mermaid
erDiagram
    CPT_A ||--o{ CCT_X : tiene
    CPT_A }o--o{ CPT_B : relacion

```

## Validaciones obligatorias

Antes de terminar:

1. Negocio
¿Está representado lo que se vende?
¿Falta alguna entidad clave?
2. SEO
¿Cada intención importante tiene estructura?
¿Hay contenido que debería tener URL y no la tiene?
3. Estructura
¿Hay CPTs sin sentido?
¿Cada representación está justificada por uso y compatibilidad, no por privacidad o URL?
¿Hay datos que ya gestiona WordPress o un plugin responsable y se duplicarían?
4. Relaciones
¿Hay relaciones necesarias sin definir?
5. Automatizaciones, si existen
¿Usan entidades, campos e identificadores canónicos?
¿Evitan fuentes paralelas y duplicados de datos?
6. Vistas y acceso
¿Listado, detalle y archive nativo están distinguidos y sus permisos se comprueban en el recurso, no solo en el filtro visual?


## Regla crítica final
Entrega la arquitectura mínima que cubra correctamente el proyecto, pensada para crecer sin entidades, campos o relaciones especulativos.

## Al terminar

Resume:

- CPTs (con single/archive)
- CCTs
- taxonomías
- relaciones
- decisiones importantes
