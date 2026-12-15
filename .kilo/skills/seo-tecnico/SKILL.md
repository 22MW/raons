---
name: seo-tecnico
description: Mapear metadatos, schema, canonical, sitemap y política de bots IA sobre URLs y campos ya definidos.
---

# SEO Técnico y GEO

Define la estrategia técnica de posicionamiento: qué metadatos, qué schema.org y qué política de bots de IA necesita el proyecto. No es copywriting SEO (eso lo hace el Redactor con las plantillas que aquí se definen) ni SEO off-page/analítica continua (eso queda fuera del sistema).

## Aplicabilidad

Es una capacidad web: se activa cuando el proyecto expone páginas y depende de búsqueda orgánica. Una aplicación nativa, una CLI o un servicio no la necesitan; una web puede necesitarla sin ser WordPress. No exige `planificacion-urls.csv` ni campos CPT/CCT fuera de una web.

---

## Antes de empezar

Inputs obligatorios:

- `02-estrategia/planificacion-urls.csv`
- `03-arquitectura/arquitectura-datos.md`
- `03-arquitectura/stack-proyecto.md`
- `sistema-lmb/documentos/seo-tecnico-geo.md` — referencia de bots IA, schema.org y buenas prácticas

Si arquitectura o stack aún son propuesta, avanza en patrones independientes y marca lo condicionado. Bloquea solo las decisiones que no puedan resolverse sin ese dato.

Inputs condicionales:

- `01-consultoria/auditoria-negocio.md`, solo para localizar identidad del negocio, ámbito geográfico, oferta o restricciones que afecten schema/GEO.
- `sistema-lmb/documentos/referencias-stack/seo-rendimiento-seguridad.md`, solo para comprobar la responsabilidad exacta del plugin SEO elegido o el prerrequisito de rendimiento.

### Lectura selectiva

1. Agrupa primero `planificacion-urls.csv` por `tipo`; lee filas individuales solo para excepciones de canonical, indexación o schema.
2. Busca en arquitectura únicamente las entidades y campos de esos tipos de URL.
3. Busca en el stack `SEO`, `sitemap`, `schema`, `robots`, `caché` y `rendimiento`; no leas dominios de stack ajenos.
4. En `seo-tecnico-geo.md`, localiza primero las secciones de bots IA, schema, metadatos y sitemap que correspondan al paso en curso.

---

## Paso 1: Reparto con plugin SEO del stack

Revisa `03-arquitectura/stack-proyecto.md`.

- **Si el stack es WordPress e incluye un plugin SEO (Rank Math, SEOPress, Yoast, etc.):** documenta qué delega el proyecto a ese plugin (normalmente: meta title/description por defecto, sitemap.xml, algunos schemas básicos) y qué necesita JSON-LD/robots-IA/llms.txt adicional que el plugin no cubra. No dupliques lo que el plugin ya hace.
- **Si el stack es WordPress sin plugin SEO:** el SEO técnico (metadatos, JSON-LD, sitemap, robots) se implementa en el plugin propio del proyecto.
- **Si es otra web (sin WordPress):** define el mismo contrato SEO (metadatos, schema, canonical, sitemap, robots) y deja que el generador o responsable de su stack lo implemente; no inventar un plugin PHP propio ni `/wp-sitemap.xml`. Se usa la ruta de implementación general (`implementar-incremento`) salvo especialización del stack.

---

## Paso 2: Mapeo de schema.org por tipo de URL

Usa `sistema-lmb/documentos/seo-tecnico-geo.md` (sección 3) como base.

Para cada tipo de URL presente en `planificacion-urls.csv`:

1. Asigna el schema.org recomendado.
2. Cruza con la arquitectura de datos: mapea los campos reales (en WordPress, del CPT/CCT; en otra web, del modelo de su stack) a las propiedades del schema (ejemplo: campo `precio` → `offers.price`, campo `imagen_destacada` → `image`, campo `fecha_evento` → `startDate`).
3. No inventes propiedades sin dato real que las respalde (especialmente `aggregateRating`, `review`, `price`).
4. Señala si algún schema recomendado no puede rellenarse con datos reales existentes — en ese caso, se omite esa propiedad o ese schema completo, no se rellena con placeholders.

---

## Paso 3: Plantillas de meta title / meta description

Para cada tipo de URL, define el **patrón** (no el texto final, eso lo redacta el Redactor):

- Meta title: `[Patrón] — [Marca]` o el que corresponda según la auditoría.
- Meta description: qué debe incluir (keyword, beneficio, CTA implícito) y longitud orientativa.

Usa los límites de `seo-tecnico-geo.md` (sección 4).

---

## Paso 4: Canonical

Regla por defecto (documentar si hay excepción):

- Cada URL es autocanónica (sin parámetros de tracking/paginación en el canonical).
- Las páginas de paginación de archivos apuntan su canonical a sí mismas (no a la página 1), salvo que el plugin SEO gestione esto de otra forma documentada.

---

## Paso 5: GEO — política de bots de IA

Solicita una decisión solo si la política no está definida y es relevante:

> "La política de acceso de crawlers de IA puede permitir o restringir usos distintos según cada proveedor. ¿Quieres permitirlos, bloquearlos o definir excepciones por contenido?"

Documenta la respuesta explícita. Si no responde, marca la política pendiente sin bloquear trabajo SEO independiente. Si declara no tener preferencia, formula una recomendación basada en el contenido y registra su aceptación antes de implementarla.

### `llms.txt`

Evalúa `llms.txt` solo si aporta al alcance o el usuario lo solicita. Si no aplica, registra `no_aplica` sin abrir una pregunta independiente.

---

## Paso 6: Sitemap

Decide y documenta:

- En WordPress con plugin SEO → usa su sitemap, documenta la URL (`/sitemap_index.xml` u otra según plugin).
- En WordPress sin plugin SEO → usa el sitemap nativo de WordPress core (`/wp-sitemap.xml`, disponible desde WP 5.5).
- En otra web → identifica el generador de sitemap del stack elegido y deja su implementación al responsable de ese medio; no asumir `/wp-sitemap.xml`.
- Exclusiones si aplica (ej. páginas legales de bajo valor SEO, borradores).

---

## Paso 7: Prerrequisitos ya cubiertos por otras partes del sistema (solo verificar, no rehacer)

Marca como ✅/⚠️ sin generar contenido nuevo:

- Contenido crítico no oculto tras JS hasta que carga (ya es regla de motion — `.kilo/skills/crear-motion-system/SKILL.md`).
- HTML semántico en maquetación (ya es regla del Desarrollador).
- Rendimiento/Core Web Vitals (contrastar, si hace falta, con `referencias-stack/seo-rendimiento-seguridad.md`, sección Rendimiento).

Si detectas que alguno de estos prerrequisitos no se está cumpliendo en el proyecto, señálalo como riesgo, no lo corrijas aquí (no es tu responsabilidad).

---

## Output: `03-arquitectura/seo-tecnico.md`

```
# SEO Técnico y GEO — [Nombre del proyecto]

## Enfoque técnico

- Plugin SEO en el stack: [sí/no — nombre]
- Reparto de responsabilidad: [qué delega al plugin / qué hace el plugin propio]

## Mapeo de schema.org por tipo de URL

| Tipo de URL | Schema.org | Propiedades mapeadas a campos reales | Notas |
|---|---|---|---|
| [tipo] | [schema] | [campo → propiedad] | [omisiones si aplica] |

## Plantillas de metadatos

| Tipo de URL | Patrón meta title | Qué debe incluir meta description |
|---|---|---|
| [tipo] | [patrón] | [criterio] |

## Canonical

[Regla aplicada y excepciones]

## GEO — Política de bots de IA

**Decisión del cliente:** [permitir todos / bloquear todos / mixto — detalle]

| Bot | Política |
|---|---|
| [bot] | [permitir/bloquear] |

**`llms.txt`:** [sí/no — motivo]

## Sitemap

- Origen: [plugin SEO / core WP]
- URL: [ruta]
- Exclusiones: [lista o "ninguna"]

## Prerrequisitos verificados

- [ ] Contenido no oculto tras JS
- [ ] HTML semántico (Desarrollador)
- [ ] Rendimiento (stack)

## Pendiente para Redactor

- Meta title/description reales por página — a redactar en `contenido-dinamico`/`contenido-template` siguiendo las plantillas de este documento.

## Riesgos / limitaciones

- [lista o "ninguno"]
```

---

## Validaciones obligatorias

Antes de terminar:

- ¿Cada tipo de URL relevante tiene schema asignado?
- ¿La política de bots de IA está decidida o marcada pendiente cuando es relevante?
- ¿Se evitó inventar propiedades schema sin dato real?
- ¿Es coherente con el stack (no duplica lo que ya hace un plugin SEO)?

## Al terminar

Presenta el documento y destaca solo decisiones que condicionen implementación:

> "Esta es la estrategia de SEO técnico y GEO: metadatos, schema.org y política de bots de IA. ¿Confirmas o ajustamos algo antes de continuar?"

No implementes decisiones SEO aún abiertas, pero no bloquees capacidades técnicas independientes.

---

## Modo "sitio existente"

Cuando el proyecto es un modo "web existente" del Sistema LMB, esta skill se activa también en este modo. La diferencia es que ya existe un sitio en producción con URLs, contenido y, posiblemente, SEO heredado.

### Cuándo aplica

- Modo "web existente" del Sistema LMB, escenarios A (rediseño) y B (cuando afecta navegación, contenido o SEO).
- Transición de URLs documentada en `00-proyecto/auditoria-web-existente/plan-intervencion.md`.

### Input adicional

- `00-proyecto/auditoria-web-existente/inventario-urls.csv` con la columna `accion` validada.
- `00-proyecto/auditoria-web-existente/auditoria-tecnica.md` (para detectar plugin SEO activo real).
- Search Console y Analytics del sitio, **solo si están disponibles y el usuario los autoriza**.

### Sección adicional: Transición de URLs

Añadir al output `03-arquitectura/seo-tecnico.md` una sección "Transición de URLs" con esta estructura:

```markdown
## Transición de URLs

**Input:** `00-proyecto/auditoria-web-existente/inventario-urls.csv`

| URL origen | URL destino | Acción | Motivo | Estado HTTP esperado | Responsable |
|---|---|---|---|---|---|

Reglas:

- Toda fila con `accion` `fusionar`, `redirigir` o `eliminar` debe tener `url_destino` cuando aplique.
- `eliminar` sin redirección exige justificación explícita (por ejemplo, "sin tráfico, sin enlaces entrantes, decisión validada").
- Search Console/Analytics son **opcionales**: su ausencia se registra como riesgo de decisión, no bloquea automáticamente.
- Las redirecciones se implementan en `implementar-seo-tecnico` desde un mapa validado por el usuario.

### Reglas del modo sitio existente

- No implementar redirecciones desde esta skill: solo dejar la transición documentada.
- No inferir tráfico sin fuente. Si no hay Search Console/Analytics, no se afirma ni se niega valor SEO de una URL.
- No duplicar redirecciones que ya existan en un plugin SEO activo del sitio heredado: se documentan y se coordinan en la implementación.
```
