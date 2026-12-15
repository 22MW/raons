---
name: stack-proyecto
description: Seleccionar un stack WordPress implementable y sin solapamientos para una arquitectura ya validada.
---

# Stack del Proyecto

Decisiones técnicas basadas en necesidades demostradas y referencias de stack leídas por dominio.

Especialización de un componente WordPress ya existente o elegido, no selección universal de tecnología. Para otro stack aplicar `sistema-lmb/metodo/recorrido-proyecto.md`. En WP leer `sistema-lmb/especializaciones/wordpress/datos-vistas.md` para consumir decisiones de datos/vistas sin elegir almacenamiento por URL ni confundir un modelo físico provisional con requisito validado.

---

## Comprobación previa de preferencias de implementación

Reutiliza preferencias ya declaradas. Solo si falta una preferencia que cambia la elección, pregunta de forma directa:

> ¿Hay alguna preferencia o restricción importante en cómo quieres construir este proyecto? Por ejemplo: PHP clásico, Bricks, Elementor, Site Editor o herramientas que quieras evitar.

Los nombres son ejemplos para quien ya los conozca, no un cuestionario obligatorio. También bastan respuestas como quién lo mantendrá, si debe editarse visualmente o qué herramienta existente hay que conservar. Recomendar una opción comprensible si no hay preferencia, sin repetir decisiones vigentes.

Si el usuario tiene preferencias claras, las respetas.
Si no las tiene, propones el stack con criterio y luego lo validas.

**Esta comprobación afecta sobre todo al frontend.**
No sustituye el análisis técnico del proyecto, pero evita imponer decisiones que dependen del perfil del profesional.

---

## Antes de empezar

Inputs obligatorios:

- `01-consultoria/auditoria-negocio.md` o requisitos/contexto equivalentes revisados.
- `02-estrategia/planificacion-urls.csv` cuando hay vistas web; datos internos sin URL no requieren inventar ese archivo.
- `03-arquitectura/arquitectura-datos.md` suficientemente definida; puede ser propuesta conjunta si se marcan dependencias abiertas
- `03-arquitectura/automatizaciones.md`, solo si existe y contiene una propuesta relevante
- `sistema-lmb/documentos/referencias-stack/criterios.md`
- `sistema-lmb/documentos/integraciones-referencia.md`
- secciones pertinentes de `sistema-lmb/documentos/referencias-stack/base-wordpress-frontend.md`

Si falta una referencia, usa criterio verificable y marca la limitación. Bloquea solo si una decisión de datos abierta impide elegir un stack compatible.

No leas el catálogo histórico completo. `sistema-lmb/documentos/mis-recomendaciones-stack.md` es solo un índice humano.

### Detección y lectura selectiva por dominios

Localiza primero señales concretas en la auditoría, las filas del CSV y la arquitectura. Lee únicamente las referencias cuyos dominios estén demostrados:

En `base-wordpress-frontend.md`, lee siempre `Estructura dinámica` y `Builder y maquetación`; busca y abre `Migraciones e importaciones`, `Multidioma` o `Utilidades específicas` solo si los inputs contienen esa necesidad.

| Señal comprobada | Referencia adicional |
|---|---|
| productos, checkout, pedidos, pagos, stock, marketplace, afiliación o donaciones | `referencias-stack/ecommerce.md` |
| acceso restringido, suscripciones, cursos, lecciones, progreso o certificados | `referencias-stack/membresias-formacion.md` |
| citas, disponibilidad, alojamientos, eventos, entradas, directorios o áreas privadas | `referencias-stack/reservas-eventos-directorios.md` |
| formularios, newsletter, CRM, email, APIs, automatizaciones o asistentes | `referencias-stack/formularios-automatizacion.md` |
| SEO, caché, rendimiento o seguridad | `referencias-stack/seo-rendimiento-seguridad.md` |
| mantenimiento recurrente, actualizaciones, backups, monitorización, salud del sitio, reportes o gestión de varias webs | `referencias-stack/seo-rendimiento-seguridad.md` |

Procedimiento:

1. Busca las señales en secciones relevantes de la auditoría y en columnas `tipo`, `objetivo` y `requisitos_conversion` del CSV.
2. Confirma la necesidad en entidades, relaciones o requisitos de `arquitectura-datos.md`.
3. Abre el documento de dominio completo solo después de esa confirmación; dentro de él busca primero el subtítulo de la necesidad.
4. Si un dominio no está detectado, no leas su referencia ni añadas plugins de ese dominio.
5. Las referencias son opciones, no obligaciones. No añadas una herramienta sin requisito trazable.

---

## Importante: Builders y temas

**Bricks Builder ES un tema.** No necesita otro tema base. No es como Elementor.

| Builder | ¿Es tema? | ¿Necesita tema base? |
|---------|-----------|----------------------|
| **Bricks** | Sí, es un tema completo | No |
| **Elementor** | No, es plugin | Sí (Hello Elementor recomendado) |
| **Oxygen** | No, es plugin | Sí (cualquier tema ligero) |
| **Breakdance** | No, es plugin | Sí (cualquier tema ligero) |

Si el usuario elige Bricks, NO propongas un tema adicional.

---

## Separación de decisiones

### Decisiones condicionadas por el proyecto

Son las que dependen de las necesidades reales del negocio y del tipo de funcionalidad que la web necesita.

Ejemplos no exhaustivos, solo si aplican:
- funcionalidades transaccionales
- reservas o disponibilidad
- pagos
- membresía
- filtros
- formularios
- gestión de datos
- integraciones externas
- automatizaciones validadas, si existen

### Decisiones condicionadas por el profesional

Son las que dependen más de la forma de trabajar del desarrollador que del negocio en sí.

Ejemplos no exhaustivos:
- forma de construir el frontend
- builder o tema clásico
- herramientas preferidas o vetadas
- estilo de implementación

**Regla:** si una decisión pertenece principalmente al segundo grupo, no se fija sin consulta previa o validación explícita posterior.

---

## Regla crítica

No propongas herramientas solo por costumbre personal o por preferencia genérica del sistema. Las integraciones de referencia LMB son recomendaciones prioritarias por territorio, nunca dependencias obligatorias; su detalle está en `sistema-lmb/documentos/integraciones-referencia.md`.

Cada decisión del stack debe justificarse por:
- necesidades del proyecto,
- restricciones del profesional,
- compatibilidad con la arquitectura definida.

No inventes productos ni asumas que una herramienta sigue disponible o es compatible por aparecer en la referencia. Si la decisión depende de versión, licencia o integración actual, déjala pendiente de verificación técnica.

---

## Regla de coherencia con arquitectura

El stack debe ser coherente con la arquitectura de datos definida.

- No se eligen herramientas incompatibles con los CPTs, CCTs, relaciones o queries previstas
- No se simplifica el stack a costa de romper la estructura definida
- Los requisitos, fuente canónica y comportamientos necesarios mandan sobre la comodidad del plugin.

Si hay conflicto, conservar requisitos y decisiones validadas; revisar conjuntamente representación física y capacidad real según la fuente especializada. No imponer un plugin para salvar una elección CPT/CCT provisional ni romper una estructura acordada sin justificar y validar el impacto. Las APIs del dominio responsable se conservan, incluida compatibilidad HPOS de WooCommerce cuando aplique.

### Editabilidad Del Contenido

Consumir la seccion `Editabilidad del contenido` de arquitectura segun `definir-editabilidad`. Comprobar soporte real de nativos, campos/medios/repetidores, propietarios (option pages, posts/CPT, terminos, usuarios u otros), interfaz sin builder para ese actor, permisos y bindings al renderer. Registrar version/capacidad pendiente cuando no este comprobada; no prometer restriccion por campo con controles solo ocultos ni imponer JetEngine o panel custom. Si falta el acuerdo editorial, resolver solo esa dependencia antes de cerrar la eleccion afectada.

### Automatizaciones

No añadir n8n, Make ni otro orquestador por aparecer en una referencia. Para cada automatización validada comprobar, por orden: capacidad nativa de WordPress/WooCommerce/plugin responsable, integración directa sencilla y orquestador externo. Elegir n8n solo cuando aporta coordinación, observabilidad o lógica útil entre sistemas y existe una vía operable.

Documentar responsabilidad exclusiva, disponibilidad (`existente`, `por_preparar`, `no_confirmada`), costes relevantes, canal de implementación y dependencia de servicios externos. Si n8n ya existe, registrarlo; si no existe, no convertir su instalación en parte implícita del stack ni de la implementación del workflow.

---

## Output: `03-arquitectura/stack-proyecto.md`

~~~markdown
# Stack del Proyecto — [Nombre]

## Builder / Maquetación

**Elección:** [Builder elegido]

**Justificación:**
- [Por qué esta opción]
- [Requisitos del proyecto que cubre]
- [Compatibilidad con la arquitectura de datos]

## Tema

**Elección:** [Tema elegido]

**Nota:** [Si es Bricks, indicar que Bricks ES el tema. Si es Elementor/Oxygen/etc., indicar el tema base]

## Gestión de datos

**Elección:** [WordPress core / JetEngine / otra solución / no aplica]

**Justificación:**
- [Necesidad estructural concreta que cubre]
- [Compatibilidad verificada o pendiente con el frontend]
- [Canal de implementación disponible o pendiente]

## Plugins principales

| Plugin | Para qué | Notas |
|--------|----------|-------|
| [Plugin] | [necesidad demostrada] | [responsabilidad exclusiva] |
| [Plugin] | [función] | [si aplica] |

## Automatizaciones

(Incluir solo si `03-arquitectura/automatizaciones.md` existe y la necesidad fue validada.)

| Necesidad | Solución | Responsabilidad | Disponibilidad | Costes/dependencias |
|---|---|---|---|---|
| [proceso] | [nativo / API / n8n / otra] | [papel exclusivo] | [estado] | [dato o pendiente] |

## Mantenimiento y operación

(Incluir solo si el proyecto o el profesional requieren mantenimiento posterior, o existe una necesidad real demostrada.)

| Necesidad | Solución | Interfaz prevista | Responsabilidad | Disponibilidad |
|---|---|---|---|---|
| [mantenimiento recurrente / backups / monitorización / reportes] | [Modular DS u otra] | [MCP / API / panel] | [papel exclusivo] | [existente / por preparar / pendiente] |

## Preferencias y sustituciones del usuario

| Necesidad | Recomendación inicial | Preferencia del usuario | Decisión final | Motivo |
|----------|----------------------|--------------------------|----------------|--------|
| [Facturación] | [WooCommerce PDF Invoices] | [Zoho Invoice] | [Zoho Invoice] | [El cliente ya lo usa] |

## Alternativas descartadas

| Opción | Por qué no se elige |
|--------|---------------------|
| [Opción] | [Motivo] |

## Notas técnicas

- [Decisiones importantes]
- [Restricciones del cliente si las hay]
- [Integraciones necesarias si las hay]

## Estructura de carpetas web/

```
web/
└── wp-content/
    ├── themes/
    │   └── [bricks o tema-base]/
    └── plugins/
        └── [cliente]-functions/
            ├── [cliente]-functions.php
            └── includes/
```

---

## Autoridad de estilos

Al definir el stack, documenta las autoridades de estilos compatibles y recomienda una. La autoridad definitiva se confirma al seleccionar la ruta de producción visual:

- `framework_css_externo`: `framework.css` se carga en producción y se mantiene como fuente técnica normativa.
- `estilos_globales_stack`: los estilos globales del builder o tema son la autoridad técnica. `framework.css` queda congelado como fuente de mapeo y traducción, no se carga en producción.

No se mantienen ambas autoridades simultáneamente. La convivencia temporal exige mapeo documentado en `06-framework/mapeo-componentes-datos.md` o `06-implementacion/frontend/mapeo-diseno-stack.md`, con dirección de sincronización y plan para eliminar duplicidad.
~~~

---

## Al terminar

Antes de cerrar, presenta recomendaciones y pregunta solo si preferencias, licencias o integraciones relevantes siguen desconocidas:

> Estas son mis recomendaciones iniciales para este proyecto. ¿Hay alguna herramienta que prefieras usar, alguna licencia que ya tengas, algún plugin que quieras evitar o alguna integración externa obligatoria?

Evalúa sustituciones por cobertura, compatibilidad, riesgos y mantenibilidad. Si ya existe una preferencia vigente, no la vuelvas a preguntar. Las compatibilidades dependientes de versión quedan pendientes de verificación técnica sin bloquear decisiones independientes.

Después resume:

- Builder elegido
- Tema (y si es Bricks, indicar que Bricks es el tema)
- Plugins principales
- Notas importantes
- Mantenimiento y operación, si procede
- Autoridad de estilos recomendada y decisiones pendientes para confirmarla
- Rutas de producción potencialmente elegibles (sin decidir todavía)
