---
name: explorar-diseno
description: Comparar 2-3 soluciones visuales cuando existe una incertidumbre real; usar prototype de Emil o un proveedor opcional, nunca una fase previa obligatoria.
---

# Explorar diseno

El harness local (prototype de Emil con picker) y Stitch son instrumentos web; la comparación de alternativas es válida en cualquier medio, pero en un medio nativo la exploración y su evidencia usan el renderer real, no un prototipo DOM obligatorio.

## Activacion

Solo por alternativas solicitadas, decision material no resuelta, resultado generico, QA que demuestra que la direccion no se materializa o comparacion de dos soluciones concretas que reduzca riesgo. La importancia visual por si sola no activa exploracion. Su ausencia no genera documentos, estado `no_aplica` ni bloqueo de ruta.

Identificar una pregunta y criterio de eleccion. Mantener identidad, contenido, arquitectura y decisiones aprobadas; variar solo los ejes abiertos. Normalmente bastan 2-3 direcciones realmente diferentes, no cambios cosmeticos ni diez conceptos. Si no hay pregunta real, iterar directamente framework/demo/primer template.

## Contexto y responsable

Usar el brief de `preparar-contexto-visual`, wireframe y contrato. Leer `sistema-lmb/documentos/operativa/diseno-upstream.md`. Si la duda es de direccion la decide el Creativo; si es de composicion/interaccion dentro de la direccion, el Desarrollador puede resolver el encargo completo. El Creativo no necesita programar para definir alternativas; no delegar solo para copiar archivos.

Si la duda impide cerrar la direccion, explorar con sus restricciones confirmadas y el contrato borrador identificado; no exigir aprobar primero la decision que se intenta resolver. Solo promover cuando la eleccion este consolidada en fuentes validadas.

## Prototype local

Leer integros:

- `vendor/design-skills/emil/skills/prototype/SKILL.md`.
- `vendor/design-skills/emil/skills/prototype/PICKER.md`.

Preservar su procedimiento: reconocer el contexto, nombrar alternativas antes de programar, variar un problema material, aislarlas de produccion, mostrarlas funcionales a escala real, verificar cada una, elegir y promover solo la seleccionada. Reutilizar mismo contenido/activos para comparar justamente. El selector mantiene su contrato upstream; es instrumento temporal, no estilo del proyecto.

Adaptaciones concretas: 2-3 variantes por defecto; sin borrados implicitos al promover; no importar scripts/picker a produccion. Al trasladar el ejemplo de PICKER a codigo, normalizar `?v` fuera de rango a la primera variante y respetar todos los modificadores, incluido Shift. Probar teclado, inputs editables, URL, replay y `aria-current`. Son correcciones del codigo generado, nunca parches al original vendorizado.

Si la duda es de motion, cargar `animation-vocabulary/SKILL.md` de la misma base solo cuando ayude; no animar todas las variantes por defecto.

## Proveedor opcional

Un proveedor conectado/manual es un canal, nunca fase ni ruta. Descubrir capacidades reales; no inferir herramientas desde el nombre. Para Stitch o importacion de material antiguo leer `references/stitch.md`. Sin proveedor, se puede prototipar localmente; su ausencia no bloquea el proyecto.

Una referencia generada no es fuente de verdad ni codigo final. Si el usuario pide comparacion de comps, fijar objetivo/numero y mostrar las propuestas; no activar el workflow comp-led entero de Impeccable por disponibilidad de imagenes.

## Entrega y consolidacion

Entregar variantes revisadas, diferencias, evidencia, coste/riesgo y criterio de eleccion. La eleccion humana precede a promover una variante, salvo delegacion explicita de esa eleccion. No asumir que la ultima es la aprobada.

Persistir solo lo util: capturas/prototipos en `05-diseno/exploracion/[asunto]/` y una nota de pregunta, fuentes/version, alternativas, decision y razon. Puede estar en el documento del template si ya existe. No generar por sistema `estado.md`, `pantallas.md` y `decisiones.md` separados.

La decision normativa vuelve a DESIGN/direccion por su responsable; la local al documento del template/piloto. Si exige revalidacion material, resolver antes de expandir. Los prototipos descartados son referencias, no autoridades activas. La limpieza elimina solo material temporal creado por el encargo y cuya retirada este incluida, nunca archivos desconocidos.
