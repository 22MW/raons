---
name: contenido-template
description: Crear el documento de contenido fijo para un template. Textos estáticos, etiquetas de sección, CTAs e indicaciones de composición.
---

# Contenido de template

Crea o edita textos fijos de uno o varios templates solicitados. El documento se usa una vez por patrón y sirve para todas sus entradas.

Fijo entre instancias no significa ineditable: un titulo o CTA compartido puede tener una fuente global editable. Consumir el contrato `Editabilidad del contenido` de arquitectura segun `definir-editabilidad`; respetar propietario, formato y limites sin elegir campos ni permisos desde el copy. Este documento puede preparar el texto compartido, pero no es una segunda base de sus valores desplegados. No hardcodear al aplicar una pieza que tenga origen editable acordado.

**Agente bajo demanda.** Trabaja solo el template o lote solicitado. Puede aplicar el copy en su fuente vigente cuando el encargo lo pide.

---

## Antes de empezar

1. Confirma qué template (o página única) vas a trabajar — debe ser una petición concreta del usuario
2. Lee `03-arquitectura/wireframes.md` — sección correspondiente
3. Lee `01-consultoria/auditoria-negocio.md` — perfiles (situación, problema, objeciones), razones para elegir el negocio, tono
4. Lee `02-estrategia/planificacion-urls.csv` — objetivo y perfil de audiencia de esta URL
5. Lee `02-estrategia/keywords.csv` — keywords asignadas a esta URL (si existe)

Usa solo las fuentes disponibles que afecten la operación. Para crear una pieza completa, bloquea únicamente si falta objetivo, estructura o contexto imprescindible. Para editar una parte existente, trabaja con la fuente actual y marca la limitación sin reconstruir documentación ajena.

---

## Qué va en este documento

Si el contenido revela componentes o datos nuevos, contrastarlos con `Editabilidad del contenido` aunque ya exista contrato y activar la deteccion continua de `definir-editabilidad`. Proponer el desglose semantico y sus dependencias, no encerrar una galeria/timeline/slider en un unico campo por una decision anterior. Conservar acuerdos y fuente unica; consultar solo el cambio que no este cubierto, sin redefinir schema o wireframes desde el copy.

### Va aquí — textos fijos del template

- Títulos de sección (H2, H3...) que son iguales en todas las entradas
- Etiquetas que acompañan a los campos dinámicos ("Qué incluye", "Cómo funciona"...)
- Textos de CTAs
- Textos de navegación o elementos de interfaz fijos
- Placeholders de formularios si los hay
- Mensajes de botones
- Meta title y meta description del template (si `03-arquitectura/seo-tecnico.md` existe; usar su plantilla como guía)
- Formato esperado de cada bloque (`texto`, `rich text`, `imagen`, `enlace`, lista u otro)
- Obligatoriedad, longitud objetivo o límites cuando afecten composición o conversión
- Estado vacío o fallback cuando la ausencia de contenido sea posible

### No va aquí — contenido dinámico

- El H1 dinámico
- El contenido de cada campo personalizado
- Textos que cambian entre entradas

---

## Criterios de redacción

Revisar el borrador con [revisar-textos](../revisar-textos/SKILL.md): corregir fórmulas artificiales sin cambiar tono, hechos o condiciones. Las etiquetas funcionales y la consistencia de interfaz no necesitan originalidad por sistema; no es un rediseño ni un paso de delegación adicional.

### Objetivo de la página

Cada decisión de contenido debe responder al objetivo definido en `planificacion-urls.csv`.

No escribas texto "bonito".
Escribe texto que cumpla una función según la pieza: captar, filtrar, convencer o convertir en páginas comerciales; orientar, explicar, facilitar una tarea o permitir una experiencia en interfaces, producto o materiales de uso. No imponer embudo de compra a una pantalla que no lo necesita.

---

### Uso del contexto de negocio

Utiliza cuando sea relevante para el bloque:

- dolor del cliente
- objeciones
- diferenciación del negocio
- nivel de conciencia del usuario

Si no aparece reflejado en el contenido → está mal.

---

### Longitud

Decide la longitud en función de:

- si el usuario llega frío o cualificado
- complejidad del servicio/producto
- necesidad de justificar la decisión

Si no es obvio → justifica la decisión en la mini-guía.

---

### Keywords

- Integración natural
- Sin forzar
- Sin repetición mecánica
- Priorizar claridad sobre SEO artificial

---

### Imagen

Usa:

```
[IMAGEN: tipo — función]
```

Solo si aporta algo real a la sección.

---

### Tono

Debe respetar la fuente de tono adoptada: la auditoría si sigue vigente, o `editorial/tono.md` si es la fuente acordada. Aplicar `sistema-lmb/contratos/operacion-editorial.md` y, si falta expresión operativa, `contenido-editorial` sin duplicar tono, perfiles ni marca ni ampliar el lote.

No suavizar.
No neutralizar.
No convertirlo en texto genérico.

---

## Regla crítica anti-texto genérico

Evita frases vacías como:

- "somos líderes en..."
- "ofrecemos la mejor calidad..."
- "soluciones adaptadas a tus necesidades..."

Si una frase podría servir para cualquier negocio → no sirve.

Cada bloque debe estar conectado con el contexto real del proyecto.

---

## Output: `04-contenidos/templates/[nombre-template].md`

Al crear una pieza completa, usar esta estructura. En una edición puntual, conservar la estructura vigente y modificar solo el alcance solicitado:

```
# Template: [Nombre del template]

> **Mini-guía de criterio**
> [Explica el objetivo de la página, el tipo de usuario que llega, su nivel de conciencia y cómo debe comportarse el contenido para convertir. Aquí también puedes justificar la longitud.]

---

## Sección: [Nombre de la sección según wireframe]

**Etiqueta / Título:** [Texto fijo]
**Descripción de la sección:** [Qué contenido dinámico irá aquí y qué papel juega en la conversión]
**Formato esperado:** [texto / rich text / imagen / enlace / lista / otro]
**Obligatoriedad:** [obligatorio / opcional]
**Longitud objetivo:** [rango o "sin límite relevante"]
**Fallback / estado vacío:** [texto o comportamiento esperado / no aplica]
[IMAGEN: tipo — función] *(solo si aplica)*

---

## Sección: [Siguiente sección]

...

---

## Metadatos SEO del template

**Meta title:** [Texto — sigue el patrón de `seo-tecnico.md` si existe, máx. ~60 caracteres]

**Meta description:** [Texto — máx. ~155 caracteres, con keyword y motivo para entrar]

---

## CTAs

| Posición | Texto del CTA | Intención |
|----------|---------------|----------|
| [Dónde aparece] | [Texto] | [Qué busca provocar] |

---

## Elementos de interfaz

| Elemento | Texto |
|----------|-------|
| [Placeholder campo X] | [Texto] |
| [Botón enviar] | [Texto] |

---

## Keywords trabajadas en este template

| Keyword | Dónde aparece |
|---------|---------------|
| [keyword] | [Sección / CTA / ...] |

No incluyas delimitadores ``` en el archivo final.

---

## Validaciones

Antes de terminar, verifica:

### Estrategia
- ¿Se refleja el dolor del cliente?
- ¿Se entiende la propuesta de valor?

### Conversión
- ¿Cada sección tiene un propósito?
- ¿Los CTAs son claros y accionables?

### Coherencia
- ¿Respeta el wireframe?
- ¿Respeta el tono?
- ¿Los formatos, longitudes y estados vacíos son implementables sin depender de un builder concreto?

### Calidad
- ¿Hay frases genéricas?
- ¿Podría valer para cualquier negocio? → entonces está mal

---

## Al terminar

Presenta el resultado y las decisiones que necesiten validación. Si se pidió aplicar, verifica la fuente efectiva. No continúes fuera del lote solicitado ni propongas trabajo no pedido.
