---
name: planificacion-urls
description: Define la estructura de URLs desde negocio y demanda suficientemente confirmados.
---

# Planificación de URLs

## Entradas selectivas

- `01-consultoria/auditoria-negocio.md` o contexto equivalente confirmado.
- `02-estrategia/keywords.csv` validado o identificado como propuesta, solo si búsqueda/SEO aporta a estas decisiones. En otro caso usar evidencia de navegación/uso/conversión sin fabricar el archivo.
- `00-proyecto/auditoria-web-existente/inventario-urls.csv` validado solo si se planifica la transición de una web existente.

No leas wireframes, arquitectura ni artefactos visuales o técnicos: esta planificación los precede.

## Proceso

1. Extrae de la auditoría la oferta, los perfiles, el objetivo de negocio del proyecto, el posicionamiento y las necesidades de conversión.
2. Agrupa la evidencia de necesidades y, cuando existan, keywords por intención y temática.
3. Si existe un inventario validado, identifica qué URLs se mantienen, rediseñan, fusionan o redirigen.
4. Define únicamente las URLs necesarias para cubrir oferta, intención y objetivos de negocio.
5. Comprueba coherencia y genera el CSV como propuesta; valida decisiones antes de que alimenten trabajo dependiente definitivo.
6. Si `keywords.csv` incluye columnas auxiliares como `fuente` o `cluster`, úsalas para agrupar y priorizar, no para crear URLs sin justificación estratégica.

---

## Output: `02-estrategia/planificacion-urls.csv`

**Formato CSV exacto (estas columnas, en este orden):**

```csv
url,tipo,perfil_audiencia,objetivo,keywords,requisitos_conversion,cta
/,Home,Todos,Presentar propuesta de valor y derivar a secciones,"[keyword principal 1],[keyword principal 2]","Transmitir propuesta de valor|Mostrar oferta principal|Generar credibilidad",[CTA con personalidad]
/[servicios]/,Archive:[Servicio],Perfil A,Ver oferta completa,"[keywords relacionadas]","Entender opciones disponibles|Ver que hay para su nivel|Conocer precios",[CTA con personalidad]
/[servicios]/[servicio-especifico]/,Single:[Servicio],Perfil A,Conversión principal,"[keywords específicas]","Entender qué incluye|Ver resultados/ejemplos|Conocer precio y condiciones",[CTA con personalidad]
/[productos]/,Archive:Producto,Perfil B,Explorar catálogo,"[keywords productos]","Ver variedad|Entender calidad|Conocer envío/garantía",[CTA con personalidad]
/[productos]/[producto-x]/,Single:Producto,Perfil B,Compra,"[keywords producto]","Especificaciones claras|Garantía visible|Proceso de compra fácil",[CTA con personalidad]
/blog/,Archive:Post,Todos,Atraer tráfico orgánico,"[keywords informacionales]","Contenido útil y actualizado",[CTA con personalidad]
/sobre-nosotros/,Page,Todos,Generar confianza,,"Historia|Equipo|Valores",[CTA con personalidad]
/contacto/,Page,Todos,Facilitar contacto,"[keyword contacto]","Ubicación/horario|Saber que responden rápido",[CTA con personalidad]
```

**Columnas:**

| Columna | Descripción | Ejemplo |
|---------|-------------|---------|
| `url` | Ruta de la página | `/servicios/nombre-servicio/` |
| `tipo` | Tipo específico | `Home` / `Page` / `Single:[Entidad]` / `Archive:[Entidad]` |
| `perfil_audiencia` | A quién va dirigida | Nombre del perfil de la auditoría |
| `objetivo` | Objetivo de negocio de esta página | Qué quieres que pase aquí |
| `keywords` | Keywords que ataca (separadas por coma) | Del CSV de keywords |
| `requisitos_conversion` | Qué debe ver/entender ANTES de convertir (separados por `|`) | Lo que necesita asimilar |
| `cta` | Call to action con personalidad | No genérico |

---

## Sobre el campo `tipo`

Usa formato `Tipo:Entidad` para Singles y Archives:
- `Single:[Entidad]` → Página individual (ej: `Single:Servicio`, `Single:Proyecto`)
- `Archive:[Entidad]` → Listado (ej: `Archive:Servicio`, `Archive:Proyecto`)
- `Single:Producto` → Ficha de producto (WooCommerce o custom)
- `Archive:Producto` → Catálogo
- `Archive:Post` → Blog (listado de artículos)
- `Single:Post` → Artículo individual del blog
- `Page` → Página estática
- `Home` → Portada

El nombre de la entidad debe ser descriptivo del negocio real (Servicio, Proyecto, Propiedad, Evento, etc.), no genérico.

Estas etiquetas conservan el contrato del CSV e informan funciones/agrupaciones; no eligen tecnología, CPT ni un archive nativo. Si WordPress está elegido, el Arquitecto documenta su traducción según `sistema-lmb/especializaciones/wordpress/datos-vistas.md`, sin reinterpretar automáticamente rutas ya implementadas.

---

## Validación de URLs

Antes de generar el CSV, verifica:

- [ ] No hay URLs duplicadas
- [ ] No hay conflictos de jerarquía (ej: `/servicios/` y `/servicios/consultoria/` deben ser coherentes)
- [ ] Cada Archive o Single responde a una necesidad real de navegación, detalle o indexación
- [ ] Las URLs son SEO-friendly (sin caracteres especiales, usando guiones)
- [ ] Los slugs son descriptivos y cortos
- [ ] No hay URLs con acentos o caracteres especiales

## Regla de coherencia Archive/Single

Archive y Single son independientes. Usa ambos cuando se necesiten listado y detalle; usa solo uno cuando la experiencia, el modelo o la indexación lo justifiquen.

No hay una tabla de parejas obligatorias. Archive expresa intención de colección y Single de detalle en la propuesta; una entidad puede existir sin URL individual o una colección resolverse dentro de otra página. El listado de blog y los recursos de un plugin responsable conservan su configuración real hasta justificar un cambio. La traducción WordPress de vista/ruta/recurso pertenece a WP-V1 de la fuente especializada, no a este CSV estratégico.

---

## Sobre requisitos de conversión

Son lo que el usuario necesita ver o asimilar ANTES de estar listo para convertir. Esto es clave para los wireframes.

**Estructura:** Piensa qué preguntas tiene el visitante que deben responderse antes de que haga clic en el CTA.

**Ejemplos genéricos:**
- Servicio profesional → "Ver casos de éxito|Entender el proceso|Conocer al equipo"
- Producto premium → "Entender la calidad|Ver garantía|Saber que hay devolución"
- Formación → "Ver qué aprenderá|Conocer al formador|Leer opiniones"
- Negocio local → "Ver ubicación|Conocer horarios|Ver fotos reales del lugar"

Separa múltiples requisitos con `|` (pipe).

---

## Sobre CTAs

Los CTAs deben tener personalidad. No uses textos genéricos.

**Esta tabla es ilustrativa. Los CTAs dependen del tono de marca definido en la auditoría del proyecto, no de la lista.**

| ❌ Genérico | ✅ Con alma |
|-------------|-------------|
| Ver más | Descubre cómo funciona |
| Comprar | Hazte con el tuyo |
| Contactar | Hablemos de tu proyecto |
| Enviar | Cuéntanos qué necesitas |
| Suscribirse | Únete a la comunidad |
| Reservar | Guarda tu plaza |

Adapta el CTA al tono de marca definido en la auditoría.

---

## Chequeos obligatorios antes de finalizar

Antes de generar el CSV, verifica:

### Oferta principal del negocio
- ¿Qué vende/ofrece el negocio?
- ¿Es repetible? (fichas similares entre sí)
  - → Si sí, evaluar edición estructurada, listado y detalle por separado.

### Tipos de contenido
- ¿Hay blog? → definir los listados y detalles que realmente necesite.
- ¿Hay categorías de blog? → Evaluar taxonomía

### Intención SEO
- ¿Hay keywords transaccionales? → Evaluar landings o listados
- ¿Hay keywords informacionales? → Evaluar contenido de blog

### Estructura base a evaluar
Según el negocio pueden hacer falta:
- Home (`/`)
- Página de contacto (`/contacto/`)
- Página "sobre nosotros" (`/sobre-nosotros/` o similar)
- Blog (si hay estrategia de contenido)
- Páginas legales (si es web comercial):
  - `/aviso-legal/`
  - `/politica-de-privacidad/`
  - `/politica-de-cookies/`

### Regla de detección de entidades

Si detectas oferta repetible, explica brevemente si requiere entidad, listado, detalle o una página editorial. La decisión se toma por edición, navegación, conversión y SEO, no por una pareja obligatoria.

### Ejemplo de error común

**Esta tabla es ilustrativa. Muestra un error frecuente y su corrección, no una regla obligatoria.**

| Negocio | ❌ Estructura incompleta | ✅ Estructura coherente |
|---------|------------------------|------------------------|
| Escuela de cocina | Home, Sobre nosotros, Blog, Contacto | Home, Sobre nosotros, Blog, Contacto, Archive:Curso, Single:Curso, Legal |

La estructura correcta depende del análisis del negocio, no de esta tabla.

---

## Al terminar

Resume:
- Número de URLs
- Distribución por tipo (X singles, Y archives, Z pages)
- Objetivos principales del sitio
- **Entidades detectadas y su cobertura**
