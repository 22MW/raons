---
name: revisar-identidad-visual
description: Clasificar identidad de marca existente y fijar restricciones previas a la direccion de arte.
---

# Revisar Identidad Visual

## Proposito

Separar evidencia de marca, preferencias y decisiones heredadas antes de definir el criterio visual. No crea direccion de arte, sistema visual, HTML ni CSS.

## Inputs

- contexto de producto u obra vigente (auditoría o descubrimiento); no exigir auditoría de negocio a un proyecto sin marca comercial
- Material aportado: manual, logos, paleta, tipografias, piezas, capturas o URLs
- `00-proyecto/auditoria-web-existente/auditoria-tecnica.md`, solo si existe y aporta datos tecnicos ya verificados

Separar identidad de marca de mundo ficcional: una obra o juego puede tener universo visual propio sin que este sea la marca del negocio.

No leer referencias de inspiracion como si fueran identidad normativa. Se inventarian aqui, pero se analizan despues de validar la direccion de arte mediante `analisis-visual-referencias`.

## Recogida

Si no está respondido en el contexto, preguntar una sola vez:

> ¿Existe material de identidad visual que deba conservarse o tenerse en cuenta?

Pedir despues solo los elementos necesarios. No exigir un paquete completo ni inventar ausencias.

## Clasificacion

Para cada evidencia registrar fuente, estado y alcance:

| Estado | Criterio |
|---|---|
| Obligatorio | Activo oficial o restriccion de marca confirmada |
| Orientativo | Preferencia o antecedente sin autoridad normativa |
| Prescindible | Decision heredada que no pertenece a la marca |
| Conflictivo | Contradice otra fuente o el posicionamiento validado |
| Ausente | No hay evidencia; queda abierto para direccion de arte |

No declarar obligatoria una decision solo porque aparece en la web actual.

## Web existente

En escenarios A o C, distinguir:

- identidad de marca que se conserva;
- decisiones visuales heredadas que pueden cambiar;
- inconsistencias entre paginas o activos;
- implementacion tecnica, que corresponde al Desarrollador.

Si se requiere inspeccion de CSS o fuentes accesibles, puede realizarla el propio responsable y registrar evidencia. Builder, servidor o comportamiento técnico profundo se consulta solo cuando cambia la conclusión; no inferir implementación desde apariencia.

Output adicional:

`00-proyecto/auditoria-web-existente/identidad-visual-actual.md`

Debe indicar lo que se conserva, lo prescindible, conflictos y limites del analisis.

## Output principal

`05-diseno/contexto-identidad-visual.md`

```markdown
# Contexto de identidad visual - [Proyecto]

## Fuentes revisadas
| Fuente | Tipo | Acceso o limitacion |
|---|---|---|

## Identidad obligatoria
| Elemento | Decision | Fuente | Restriccion de uso |
|---|---|---|---|

## Material orientativo o prescindible
| Elemento | Estado | Uso permitido |
|---|---|---|

## Elementos ausentes
- [decision abierta para direccion de arte]

## Conflictos
| Conflicto | Evidencia | Resolucion necesaria |
|---|---|---|

## Conclusion operativa
- Libertad creativa: alta | media | baja
- Restricciones no negociables: [lista]
- Decisiones abiertas: [lista]
- Referencias pendientes de analizar tras direccion de arte: [lista o no aplica]
```

Si no existe material previo, documentarlo y dejar las decisiones abiertas; no fabricar una identidad dentro de esta revision. Si el encargo incluye crearla, continuar con `crear-marca` tras estrategia y perfiles suficientes, sin repetir la entrevista. Consumir la fuente de marca vigente o `05-diseno/marca.md` por referencia, sin duplicar decisiones de naming ni tratar borradores como obligatorios.

## Criterio de cierre

- Toda restriccion tiene fuente.
- Marca y estilo heredado estan separados.
- Los conflictos estan resueltos o marcados como bloqueo.
- El documento no anticipa decisiones de direccion de arte.

Presentar las restricciones y decisiones abiertas. Puede validarse junto con dirección de arte si no existe un conflicto que deba resolverse antes.
