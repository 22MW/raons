---
name: contenido-pagina
description: Crear o editar las páginas solicitadas y, si se pide, aplicar y verificar el contenido en su fuente vigente.
---

# Contenido de Página Única

## Alcance

Trabaja una página o el lote explícitamente solicitado. Puede generar documento editorial, editar una pieza existente o aplicar el texto en Markdown, HTML, plantilla o WordPress. No amplía el lote ni convierte una página en template dinámico sin necesidad.

Si hay contrato `Editabilidad del contenido` en arquitectura, consumirlo segun `definir-editabilidad`: respetar origen, formato y limites; al aplicar, editar la fuente responsable, no hardcodear en la plantilla un dato editable ni duplicarlo en un custom field si ya es nativo. Redactar no redefine campos, propietarios o permisos; una carencia de editabilidad se presenta como dependencia, sin migrar por iniciativa propia.

## Inputs

- contexto equivalente de producto/audiencia (auditoría o descubrimiento vigente)
- `02-estrategia/planificacion-urls.csv` y `03-arquitectura/wireframes.md` si es una página web
- keyword objetivo de `02-estrategia/keywords.csv` solo si el SEO orgánico aporta
- tono y material de marca disponible: consumir la fuente de tono adoptada o `editorial/tono.md` si es vigente, según `sistema-lmb/contratos/operacion-editorial.md`; no crear otra ficha editable. `contenido-editorial` permite derivar la expresión o adaptar por canal solo cuando haga falta, sin ampliar el lote.

En una pieza sin URL, SEO ni conversión, usar objetivo de uso y la fuente vigente; no exigir keywords, URLs o embudo de compra. Si falta un input importante, se marca como pendiente y no se inventan hechos, testimonios, precios ni condiciones legales.

## Método

Si al redactar aparece una unidad estructurada nueva (timeline, galeria, slider u otro componente), contrastarla con `Editabilidad del contenido` aunque ya exista contrato y activar la deteccion continua de `definir-editabilidad`. Proponer separar sus datos, conservando cuerpo nativo donde encaje; no mantenerlo todo en un unico content por inercia ni crear campos desde el copy. Respetar la seleccion ya acordada y consultar solo diferencias de alcance/operaciones; no introducir una composicion contraria al wireframe validado sin resolver ese cambio.

1. Identificar cada URL solicitada, su objetivo y la fuente vigente.
2. Identificar audiencia, intención, CTA y requisitos de conversión.
3. Escribir o corregir únicamente las partes incluidas; en una edición puntual no exigir reconstruir la pieza completa.
4. Mantener la estructura validada; no redefinir wireframes ni arquitectura.
5. Separar texto definitivo de notas de composición.

## Output

`04-contenidos/[slug].md` cuando sea una fuente editorial activa. Si el copy vive únicamente en otra fuente, editar esa fuente sin crear un documento duplicado.

Estructura mínima:

```markdown
# [Nombre de la página]

## Contexto
- URL:
- Objetivo:
- Audiencia:
- Keyword principal:

## Metadatos
- Meta title:
- Meta description:

## Contenido por sección
### [Sección]
- Eyebrow:
- Título:
- Texto:
- CTA:

## Microcopy

## Pendientes y afirmaciones por verificar
```

## Validación

- Revisar naturalidad y precisión con [revisar-textos](../revisar-textos/SKILL.md), conservando el tono y las condiciones del negocio; no imponer coloquialidad ni ampliar la pieza.
- Mantener la ruta `04-contenidos/[slug].md`.
- Marcar cualquier dato no confirmado; no inventar información comercial o legal.
- Si se pidió aplicar, releer la fuente y verificar texto, sintaxis, escape y traducciones. Si se pidió proponer, mantener intacta la fuente aplicada.
- Entregar solo la página o lote solicitado. Un lote coherente puede revisarse conjuntamente.
