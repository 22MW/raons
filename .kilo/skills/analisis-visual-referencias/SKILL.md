---
name: analisis-visual-referencias
description: Filtrar referencias visuales contra una direccion de arte validada y extraer decisiones aplicables.
---

# Analisis Visual de Referencias

## Condicion de ejecucion

Se ejecuta solo si existen referencias y la dirección de arte está suficientemente definida:

- `05-diseno/contexto-identidad-visual.md`
- `05-diseno/direccion-arte.md`

Sin referencias, no se crea output ni se bloquea. Si existe un análisis vigente, los consumidores usan únicamente sus decisiones aplicables; una referencia histórica no se convierte en fuente obligatoria.

## Proposito

Extraer patrones transferibles, conflictos y decisiones accionables, para pantallas o para piezas/escenas/recurso según el medio. No redefine la direccion de arte, no diseña pantallas ni mecanicas, no copia HTML/CSS y no genera variantes.

Las referencias son auxiliares: la direccion de arte prevalece. Una aportacion nueva que cambie el criterio normativo se propone como cambio de direccion de arte y no se incorpora silenciosamente.

## Material admisible

- imagenes, capturas y moodboards;
- URLs realmente accesibles;
- HTML/CSS aportado como evidencia visual, nunca como codigo reutilizable;
- descripciones del usuario cuando no haya vision o acceso.

Registrar que se pudo revisar y que no. Nunca inferir el contenido de una URL inaccesible. Para imagenes locales, usar nombres descriptivos; no exigir cantidad fija.

## Metodo

1. Inventariar material y limitaciones.
2. Contrastar cada referencia con la direccion de arte.
3. Detectar coincidencias, contradicciones y rasgos no transferibles.
4. Elegir un lenguaje dominante; no promediar estilos incompatibles.
5. Traducir patrones a componentes, layout, recursos y limites.
6. Separar decisiones adoptadas, adaptadas y descartadas.

Si las contradicciones no pueden resolverse con la direccion de arte, solicitar una priorizacion antes de cerrar el analisis.

## Output

`05-diseno/referencias-visuales/analisis-visual.md`

```markdown
# Analisis visual - [Proyecto]

## 1. Material y limites
| Referencia | Tipo | Revisada | Limitacion |
|---|---|---|---|

## 2. Lectura dominante
- Lenguaje dominante:
- Rasgo diferencial:
- Influencias secundarias utiles:
- Estilos descartados:

## 3. Relacion con direccion de arte
| Patron observado | Refuerza o contradice | Decision | Motivo |
|---|---|---|---|

## 4. Traduccion visual
| Capa | Adoptar o adaptar | Evitar | Aplicacion concreta |
|---|---|---|---|
| Color y superficies | | | |
| Tipografia | | | |
| Layout y ritmo | | | |
| Componentes | | | |
| Fotografia, ilustracion e iconos | | | |
| Detalles y textura | | | |

## 5. Implicaciones por template
| Template o zona | Decision no estandar | Referencia de origen |
|---|---|---|

## 6. Riesgos
| Decision | Accesibilidad, rendimiento o produccion | Mitigacion |
|---|---|---|

## 7. Decisiones no negociables
- [3-7 decisiones que sostienen la lectura]

## 8. Elementos solo inspiracionales
- [elementos que no deben pasar al contrato o produccion]

## 9. Posible cambio normativo
- no_aplica | [propuesta que exige actualizar y revalidar direccion de arte]
```

No generar opciones conservadora, expresiva y experimental: esa variacion pertenece a `explorar-diseno` cuando la exploracion ha sido justificada y autorizada.

## Criterio de calidad

El analisis es valido si:

- declara acceso y limitaciones reales;
- resuelve contradicciones sin desplazar la direccion de arte;
- cambia de forma concreta al menos componentes, layout o recursos;
- indica que adoptar, adaptar y descartar;
- identifica riesgos y decisiones no negociables.

Es invalido si usa adjetivos intercambiables, copia una pantalla, propone un sistema paralelo o podria aplicarse sin cambios a cualquier proyecto.
