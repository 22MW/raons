---
name: checklist-contenidos
description: Planifica piezas de contenido por página y template cuando el usuario solicita una visión general del alcance editorial.
---

# Checklist de contenidos

## Cuándo usarla

Solo cuando el usuario solicita una planificación general de contenidos, por ejemplo:

- "Quiero ver qué contenidos harían falta"
- "Hazme un listado de lo que hay que redactar"
- "Dame una checklist de contenidos"

## Entradas selectivas

- `02-estrategia/planificacion-urls.csv`: entrada base para páginas y tipos de URL en web.
- `03-arquitectura/wireframes.md`: solo las secciones de los tipos o templates incluidos en la checklist.
- `03-arquitectura/arquitectura-datos.md`: solo las entidades y taxonomías incluidas en esos tipos.
- `04-contenidos/`: consulta únicamente los nombres de piezas existentes para marcarlas como completadas; no leas su contenido.
- Si la planificación solicitada necesita criterio de voz o adaptación, referencia la fuente de tono adoptada (`editorial/tono.md` solo si es vigente) y las fichas documentales existentes de `editorial/canales/`, según `sistema-lmb/contratos/operacion-editorial.md`. `contenido-editorial` comparte ese criterio; no redactar tono ni abrir un calendario por generar esta checklist.

En un producto sin web, admite un inventario equivalente de piezas/superficies y recursos de su stack, sin exigir URLs; CPT/CCT y taxonomías se mantienen como rama WordPress. Si falta arquitectura, genera una checklist estratégica con la planificación disponible y marca como `pendiente` el conteo que no pueda demostrarse.

En WordPress aplicar `sistema-lmb/especializaciones/wordpress/datos-vistas.md` para diferenciar vista, recurso y pieza. Incluir contenido solicitado de CCT sin URL si la arquitectura lo requiere, sin inventar documentos de copy para todos los datos operativos. No crear parejas de templates por leer Single/Archive en los ejemplos.

## Proceso

1. Agrupa la planificación por página única, template y tipo de entidad dinámica.
2. Cuenta cuántas URLs, entradas o términos corresponden a cada grupo; usa `pendiente` cuando no exista inventario fiable.
3. Identifica una pieza editorial por patrón reutilizable, sin confundirla con el número de instancias.
4. Para contenido dinámico, registra el tipo, sus campos y el conteo; no enumeres un documento por entidad.
5. Enumera documentos dinámicos individuales solo si el usuario pide expresamente ese detalle.
6. Genera `04-contenidos/checklist.md`.

## Rutas por tipo de contenido

- Página única: `04-contenidos/[pagina].md`.
- Texto fijo de template: `04-contenidos/templates/[nombre-template].md`.
- Entidad o término concreto: `04-contenidos/dinamico/[nombre].md`.

## Output: `04-contenidos/checklist.md`

```markdown
# Checklist de contenidos — [Nombre del proyecto]

## Resumen

| Grupo | Tipos | Piezas previstas | Piezas completadas |
|-------|------:|-----------------:|-------------------:|
| Páginas únicas | [n] | [n] | [n] |
| Templates | [n] | [n] | [n] |
| Entidades dinámicas | [n] | [conteo total o pendiente] | [n] |

## Páginas únicas

| Estado | Página | Documento |
|--------|--------|-----------|
| [ ] | Home | `04-contenidos/home.md` |
| [ ] | [Página] | `04-contenidos/[pagina].md` |

## Templates

| Estado | Tipo/template | Instancias previstas | Documento |
|--------|---------------|---------------------:|-----------|
| [ ] | Single:[Entidad] | [n o pendiente] | `04-contenidos/templates/single-[entidad].md` |
| [ ] | Archive:[Entidad] | 1 | `04-contenidos/templates/archive-[entidad].md` |
| [ ] | Archive:[Taxonomía] | [n o pendiente] | `04-contenidos/templates/archive-[taxonomia].md` |

## Contenido dinámico por tipo

| Tipo | Campos relevantes | Entidades previstas | Documentos solicitados | Ruta cuando se soliciten |
|------|-------------------|--------------------:|------------------------:|--------------------------|
| [CPT] | [campos] | [n o pendiente] | [n; 0 por defecto] | `04-contenidos/dinamico/[cpt]-[slug].md` |
| [Taxonomía] | [campos] | [n o pendiente] | [n; 0 por defecto] | `04-contenidos/dinamico/[taxonomia]-[slug].md` |
| [CCT, solo contenido solicitado] | [campos verificados] | [n o pendiente] | [n; 0 por defecto] | `04-contenidos/dinamico/cct-[tipo]-[identificador].md` |
```

## Uso posterior

Cuando el usuario pida contenido concreto:

- Página única → `contenido-pagina` → `04-contenidos/[pagina].md`.
- Template → `contenido-template` → `04-contenidos/templates/[nombre-template].md`.
- Dinámico → `contenido-dinamico` → `04-contenidos/dinamico/[nombre].md`.
