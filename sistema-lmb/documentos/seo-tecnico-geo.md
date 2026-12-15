# SEO Técnico y GEO — Referencia

Documento de conocimiento para las skills `seo-tecnico` (Arquitecto) e `implementar-seo-tecnico` (Desarrollador).

Define la base técnica de posicionamiento del proyecto: metadatos dinámicos, schema.org, sitemap, robots.txt y política de bots de IA.

No cubre:
- SEO off-page (linkbuilding, autoridad de dominio).
- Analítica de posicionamiento continuo / rank tracking.
- Multi-idioma / hreflang (queda fuera de alcance del sistema actual).

---

## 1. Crawlers de IA (referencia cambiante)

| User-agent candidato | Proveedor asociado | Verificación necesaria |
|---|---|---|
| `GPTBot`, `ChatGPT-User`, `OAI-SearchBot` | OpenAI | Confirmar documentación oficial y propósito vigente de cada agente |
| `ClaudeBot`, `anthropic-ai` | Anthropic | Confirmar nombres y controles oficiales vigentes |
| `PerplexityBot` | Perplexity | Confirmar política y comportamiento vigente |
| `Google-Extended` | Google | Confirmar alcance del control; no equipararlo automáticamente con indexación de buscador |
| `Applebot-Extended` | Apple | Confirmar documentación y alcance vigente |
| `CCBot`, `Bytespider`, `Amazonbot` | Proveedores diversos | Evaluar propósito, licencia de contenido y necesidad del proyecto |

**Regla:** esta tabla no certifica nombres, usos ni efectos SEO/GEO. Verificar fuentes oficiales actuales antes de generar `robots.txt`. Permitir un crawler no garantiza indexación, citas, aparición en respuestas ni uso específico; bloquear uno tampoco sustituye controles de acceso para contenido privado. Documentar la política cuando sea relevante para el proyecto.

---

## 2. `llms.txt` (opcional)

Estándar emergente (no oficial de W3C/Google) para resumir el sitio en texto plano/Markdown legible por LLMs. Se sirve en la raíz: `https://dominio.com/llms.txt`.

**Cuándo proponerlo:** proyectos con contenido extenso, documentación, blog o catálogo donde interesa que un agente de IA entienda rápido la estructura del sitio. No es imprescindible en webs pequeñas (ej. landing de 5 páginas).

**Formato base:**

```markdown
# [Nombre del proyecto]

> [Una frase que resume qué es y a quién sirve]

## Secciones principales

- [Nombre sección]: [URL] — [qué contiene]
- [Nombre sección]: [URL] — [qué contiene]

## Contenido destacado

- [Título]: [URL]
```

No se genera automáticamente. Se crea solo cuando aporta al alcance o el usuario lo solicita; en el resto se marca `no_aplica` sin una pregunta obligatoria.

---

## 3. Mapeo schema.org por tipo de URL (`planificacion-urls.csv` → schema)

Los tipos expresan función de la superficie, no obligan a un recurso/archivo nativo WordPress. Si aplica ese stack, usar `sistema-lmb/especializaciones/wordpress/datos-vistas.md` para el mapeo real y su fuente de datos, sin cambiar la gramática del CSV.

| Tipo (`planificacion-urls.csv`) | Schema.org recomendado | Notas |
|---|---|---|
| `Home` | `Organization` o `LocalBusiness` (si hay ubicación física) + `WebSite` (con `SearchAction` solo si hay buscador interno real) | No inventar `SearchAction` si no existe buscador |
| `Page` | `WebPage` (o `ContactPage`/`AboutPage` si aplica el tipo específico) | Mínimo viable |
| `Single:[Entidad]` (servicio/curso/etc.) | `Service` o `Product` según naturaleza + `BreadcrumbList` | Elegir `Product` solo si hay precio/oferta real |
| `Archive:[Entidad]` | `CollectionPage` + `BreadcrumbList` | `ItemList` opcional, no obligatorio |
| `Single:Post` | `BlogPosting` (o `Article`) + `BreadcrumbList` + `author` (`Person`/`Organization`) | Requiere fecha publicación/modificación reales |
| `Archive:Post` | `Blog` + `BreadcrumbList` | — |
| `Single:Producto` (WooCommerce) | `Product` con `offers` (precio, disponibilidad) | Usar datos reales de WooCommerce, nunca inventados |
| `Archive:Producto` | `CollectionPage` + `BreadcrumbList` | — |

**Adicionales condicionales:**
- Si hay preguntas/respuestas reales visibles en una superficie → evaluar `FAQPage` según contenido, plugin SEO responsable y reglas vigentes del buscador; no depende de que se guarden en CCT, CPT o campos. No garantiza rich result ni admite preguntas inventadas.
- Si hay reseñas/valoraciones reales visibles y verificables → evaluar `Review`/`AggregateRating` solo si cumplen el tipo y elegibilidad vigentes. Testimonio o CCT no bastan por sí solos; no inventar cifras ni duplicar el plugin SEO. El almacenamiento no acredita elegibilidad.
- `Organization` en Home debe incluir `sameAs` con perfiles sociales reales del negocio (de la auditoría), si existen.

---

## 4. Meta title / meta description — buenas prácticas

- **Meta title:** 50–60 caracteres orientativos. Incluye keyword principal + diferenciador. Sin repetir la marca en cada página si ya está en el patrón general del sitio.
- **Meta description:** 140–160 caracteres orientativos. Resume el objetivo de la página y contiene un motivo para entrar (no relleno genérico).
- Cada URL tiene meta title/description **únicos**. Nunca duplicar el mismo texto entre páginas.
- El copy real lo redacta el Redactor (`contenido-dinamico` / `contenido-template`); esta skill solo define el patrón/plantilla, no el texto final.

---

## 5. Checklist QA técnico mínimo

- [ ] `<title>` dinámico y único por página
- [ ] Meta description dinámica y única por página
- [ ] Canonical presente y sin duplicar por parámetros/paginación
- [ ] Open Graph mínimo: `og:title`, `og:description`, `og:image`, `og:type`, `og:url`
- [ ] Twitter Card mínimo: `twitter:card`, `twitter:title`, `twitter:description`
- [ ] JSON-LD válido sintácticamente (sin comas colgantes, propiedades obligatorias del tipo presentes)
- [ ] `robots.txt` accesible y refleja la política de bots de IA acordada
- [ ] Sitemap accesible y referenciado desde `robots.txt`
- [ ] `llms.txt` accesible si se decidió generarlo
- [ ] No hay JSON-LD duplicado entre plugin SEO y plugin propio para el mismo tipo de dato
