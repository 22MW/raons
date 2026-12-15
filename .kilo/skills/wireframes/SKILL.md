---
name: wireframes
description: Estructurar secciones y jerarquía funcional por tipo de URL, sin diseñar la interfaz.
---

# Wireframes

Esquemas conceptuales de las páginas principales.

Esta traducción es web. En otro medio describir flujos/estados/superficies pertinentes mediante el encargo de arquitectura, sin exigir CSV de URLs ni CPT/CCT. Si WordPress está elegido, usar `sistema-lmb/especializaciones/wordpress/datos-vistas.md` solo para no confundir función de vista con recurso nativo.

No es diseño visual.
Es estructura, jerarquía y lógica de conversión.

---

## Antes de empezar

Inputs habituales:

- `02-estrategia/planificacion-urls.csv`
- `01-consultoria/auditoria-negocio.md`

Si falta alguno, usa el contexto equivalente disponible y marca el supuesto. Bloquea solo cuando no pueda definirse objetivo, tipo o conversión con criterio.

### Lectura selectiva

1. En la auditoría localiza primero oferta, perfiles, dudas y objeciones, razones para elegir el negocio y recorrido operativo; abre solo esas secciones y cualquier referencia directa necesaria.
2. En el CSV filtra o busca primero por `tipo` y por entidad. Agrupa URLs que compartirán template antes de leer sus filas completas.
3. No abras keywords, documentación de stack ni artefactos visuales: no son inputs de esta skill. La referencia de criterio WP anterior es una excepción acotada si ese componente ya aplica, no permiso de elegir plugins desde wireframes.

---

## Cómo leer el CSV de planificación

El CSV `02-estrategia/planificacion-urls.csv` tiene estas columnas:

| Columna | Cómo la usas |
|---------|--------------|
| `url` | Identificar la página |
| `tipo` | Tipo de página (Home, Page, Single, Archive...) |
| `perfil_audiencia` | Adaptar el enfoque del contenido |
| `objetivo` | Define cómo debe comportarse la página |
| `requisitos_conversion` | **CLAVE** — cada requisito = sección |
| `cta` | CTA principal |

---

## Regla clave

Los requisitos de conversión NO se listan.
Se transforman en secciones con sentido.

Cada sección debe:
- tener un propósito claro
- ayudar a avanzar al usuario
- estar ordenada por importancia

---

## Regla crítica de interpretación

No te limites a ejecutar el CSV.

Debes pensar:

- ¿Falta alguna sección clave?
- ¿La jerarquía tiene sentido?
- ¿Esto realmente convierte?

Si algo es obvio y no está en el CSV → lo añades.

Ejemplos de cosas que pueden faltar:
- prueba social
- objeciones
- diferenciación
- contexto del servicio
- FAQs

No los añades por sistema.
Solo si tienen sentido para ese proyecto.

---

## Regla de detección de estructura (MUY IMPORTANTE)

Antes de construir los wireframes, debes analizar:

- si existen entidades repetibles (servicios, cursos, productos…)
- si eso implica:
   - vistas de listado (etiqueta Archive cuando corresponda en el CSV, no archive nativo obligatorio)
   - vistas de detalle (Single cuando corresponda, independiente del listado)
  - taxonomías (categorías, tipos, etc.)

Si detectas que faltan:

- lo indicas explícitamente
- propones añadirlas antes de seguir

Nunca ignores estructuras evidentes.

Esta revisión ocurre antes de redactar wireframes. Contrasta Singles y Archives con oferta y CSV. Si falta una entidad, listado, detalle o agrupación realmente necesaria, documenta la carencia. Si cabe en el encargo autorizado, actualiza la propuesta; pide decisión solo cuando cambie materialmente la estructura.

No completar parejas por sistema. En WP anotar cualquier discrepancia entre función del CSV y render propuesto según WP-V1; no cambiar rutas construidas ni una decisión de almacenamiento por la apariencia del wireframe.

---

## Cómo construir cada wireframe

Con las primeras secciones, activar `definir-editabilidad` si hay contenido gestionable: proponer que podra editar el cliente por pagina/seccion/campo y acordarlo antes de cerrar datos/stack. Wireframe y decision pueden avanzar juntos. En cada bloque afectado referenciar el ID de `Editabilidad del contenido` de la arquitectura vigente y resumir alcance/operaciones; no copiar schema, elegir plugins ni asumir que Page significa ineditable. Si falta acuerdo, marcar pendiente sin impedir trabajo independiente.

Para cada página del CSV:

1. Interpretas requisitos de conversión
2. Defines secciones (no copies literal)
3. Ordenas por impacto
4. Añades CTA en el momento adecuado
5. Añades secciones adicionales si hacen falta
6. Ajustas según:
   - perfil de usuario
   - objetivo
   - tipo de página

Inferir el modo funcional dominante desde objetivo, CTA y contenido: PERSUADE (decidir con evidencia), OPERATE (completar tarea), READ (comprender) o EXPERIENCE (explorar obra/material). Registrar una linea con su razon en cada template, no otra entrevista ni columna obligatoria del CSV. No es estilo: evita imponer hero de landing, CTA comercial o storytelling a una tarea/lectura que no los necesita. La maquetacion completa la intencion visual sin rehacer esta decision.

---

## Regla de jerarquía

Las primeras secciones deben:

- captar atención
- explicar rápidamente
- orientar la decisión

No empieces con contenido secundario.

---

## Output: `03-arquitectura/wireframes.md`

El documento debe empezar SIEMPRE con:

```
# Wireframes — [Nombre del proyecto]

> **INSTRUCCIÓN PARA GENERACIÓN VISUAL:** Este documento describe wireframes estructurales. Si se genera una representación visual, debe ser en ESCALA DE GRISES, con estilos mínimos, sin colores de marca ni diseño decorativo. Lo importante es mostrar la JERARQUÍA de elementos, el ORDEN de las secciones y la IMPORTANCIA relativa de cada bloque. Esto son wireframes de arquitectura, no diseño.

---

## [Nombre de la página] ([url]) — [tipo]

**Objetivo:** [del CSV]
**Perfil principal:** [del CSV]
**CTA principal:** [del CSV]
**Modo funcional:** [PERSUADE | OPERATE | READ | EXPERIENCE, inferido y justificado]

---

## Secciones (en orden)

1. **[Nombre sección]**
   - Qué comunica: [qué problema o requisito cubre]
   - Función: [por qué está aquí]
   - Elementos: [qué contiene]

2. **[Nombre sección]**
   - Qué comunica:
   - Función:
   - Elementos:

---

## Notas

- [Decisiones importantes]
- [Ajustes por perfil de usuario]
- [Observaciones de jerarquía]
```

---

## Reglas de calidad

### No hacer esto

- copiar requisitos literalmente
- hacer listas sin intención
- repetir estructuras sin pensar
- crear páginas vacías de contenido real

### Debe ocurrir esto

- cada sección tiene función
- el orden tiene sentido
- hay lógica de conversión
- el contenido fluye

---

## Validaciones

Antes de terminar:

### Conversión
- ¿La página guía al usuario?
- ¿El CTA tiene contexto?

### Estructura
- ¿Falta algo importante?
- ¿Sobra algo?

### Modelo de datos (nivel alto)
- ¿Qué entidades/relaciones se intuyen?
- ¿Hay agrupaciones y, con WP elegido, taxonomías pertinentes?
- ¿Hay contenido repetible?

### Coherencia
- ¿Encaja con el negocio?
- ¿Encaja con el perfil?

---

## Al terminar

Indica:

- páginas definidas
- estructuras detectadas (entidades, listado/detalle y traducción WordPress solo si aplica)
- posibles carencias en la planificación inicial

Presenta las decisiones estructurales y dudas que condicionen contenido, datos o diseño. Una validación conjunta del bloque arquitectónico es suficiente cuando no hay bifurcaciones pendientes.
