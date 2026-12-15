---
name: crear-framework-ui
description: Crear el framework visual reutilizable desde el contrato aprobado.
---

# Crear Framework UI

Constructor web: produce CSS/BEM y demo HTML. En un medio nativo no se usa como abstracción de estilos; su verificación y tokens corresponden a ese renderer.

## Aplicación

Usar solo cuando la ruta visual validada sea `sistema_lmb_portable` o `sistema_lmb_trasladado_wordpress`. No aplica a la ruta directa con `estilos_globales_stack`.

Requiere dirección de arte y contrato visual suficientemente definidos. Puede partir de una base aportada o existente, que se conserva y extiende antes de proponer un sistema paralelo.

## Contrato de lectura selectiva

No leer carpetas ni documentos completos por defecto. Localizar primero y leer solo:

- la decisión de ruta visual y los templates representativos o prioritarios;
- las decisiones aplicables de `05-diseno/direccion-arte.md` y la narrativa normativa de `05-diseno/DESIGN.md`, ademas de `contract` si existe;
- la sección del wireframe de cada template que defina recursos del sistema;
- la fila correspondiente de `02-estrategia/planificacion-urls.csv` cuando aclare el tipo u objetivo;
- los campos o relaciones concretos de `03-arquitectura/arquitectura-datos.md` que un componente dinámico necesite;
- `05-diseno/referencias-visuales/analisis-visual.md` y decisiones aprobadas de exploracion consolidadas en su fuente vigente, solo si aportan al encargo. Para material legacy usar la referencia de `explorar-diseno`.

No crear recursos por inferencia de ejemplos. Si falta una definición necesaria, documentarla como pendiente.

## Craft upstream y primer alcance

Preparar el brief con `preparar-contexto-visual` como parte de esta tarea. Leer la frontera operativa y el generador principal seleccionado COMPLETO: Taste `vendor/design-skills/taste-skill/skills/taste-skill/SKILL.md` para web publica compatible, o Impeccable `vendor/design-skills/impeccable/.opencode/skills/impeccable/SKILL.md`, `reference/new-work.md`, `reference/operate.md` para producto/lectura. No basta con copiar sus ideas. No cargar tres generadores ni cambiar stack/BEM por sus ejemplos React/Tailwind.

Pasar page kind, audiencia, activos, restricciones, vibe, DESIGN_VARIANCE, MOTION_INTENSITY y VISUAL_DENSITY desde LMB. Declarar Design Read antes de construir. En Impeccable, la direccion y la superficie ya estan resueltas por LMB: no ejecutar init, concept-seed, comps o document. Craft-floor se lee despues de fijar direccion, sin convertir sus preferencias en vetos globales.

Construir inicialmente solo foundations y componentes que demuestran la direccion en una demo y un primer template clave. No desarrollar todo el inventario ni un catalogo generico antes de ver si funciona. La demo es espacio de iteracion, no solo una lista tecnica de tokens.

## Objetivo y alcance

Crear un sistema específico del proyecto, listo para producción y compuesto solo por tokens, foundations, layouts, componentes, patterns y estados exigidos por los inputs seleccionados. Debe traducir la dirección de arte y, si existe, el análisis visual en reglas reales; no puede ser neutro ni genérico cuando esas fuentes definan personalidad.

El framework evoluciona con las maquetas: una mejora reutilizable se integra en el sistema; una decisión única se documenta en el template.

## Construcción

### Sistema base

- Definir tokens CSS para los colores, tipografía, espaciado, radios, sombras y transiciones realmente usados.
- Usar `clamp()` para tipografía, espaciado, tamaños y layouts escalables. Las duraciones, hairlines y otros valores discretos pueden ser fijos.
- Usar media queries solo si cambia el comportamiento, por ejemplo navegación móvil o colapso de sidebar.
- Mantener BEM: `.bloque`, `.bloque__elemento`, `.bloque--variante`.
- Crear foundation, contenedores y ritmo vertical suficientes para los wireframes seleccionados.
- Crear únicamente grids, sidebars, formularios, navegación, iconos, estados, degradados, texturas, patrones o motion base que el producto requiera.
- Cuando la dirección de arte indique materialidad, asimetría, textura o expresividad, convertirla en tokens y componentes; no añadirla como estilos sueltos.

### Componentes y patrones

- Priorizar componentes BEM y patterns sobre combinaciones de utilidades.
- Las utilidades transversales documentadas pueden complementar: contenedores, grids, stack, cluster, flow, visibilidad y accesibilidad.
- Si una estructura combina layout, espaciado y apariencia; representa una pieza reconocible; o se repite, crear un componente, variante o pattern con nombre propio.
- Implementar estados de hover, focus, active, disabled, vacío y carga solo cuando el componente o producto los necesite.
- Incluir formularios con el patrón de etiqueta definido, sin imponer floating labels.
- Incluir navegación y hamburguesa funcional solo si el proyecto la requiere. El demo debe incorporar JavaScript accesible para el toggle cuando lo muestre.

### Accesibilidad y responsive

- Verificar contraste AA y requisitos adicionales del proyecto en estados aplicables, con las excepciones normativas de disabled. No confundir la recomendacion AAA con un requisito universal.
- Los roles de estado se distinguen semanticamente y no dependen solo de color; pueden usar colores de marca si su significado y contraste son correctos.
- Mantener jerarquía funcional h1–h6, foco visible, controles accesibles y HTML demostrativo semántico.
- Añadir `prefers-reduced-motion`; no añadir motion avanzado sin Motion Intent validado.
- Si hay Motion Intent aprobado, integrar `crear-motion-system` cuando exista base suficiente; se revisa en el mismo checkpoint visual, sin aprobacion tecnica extra por rutina.

## Outputs

- `06-framework/framework.css`: CSS de producción, sin estilos ad hoc.
- `06-framework/framework-ui.md`: tokens, componentes, variantes, patrones, límites y decisiones pendientes.
- `06-framework/demo-guia-estilo.html`: demostración de todos y solo los recursos existentes; puede usar clases auxiliares `.demo-*` en un bloque interno.
- `06-framework/mapeo-componentes-datos.md`: solo si existen componentes dinámicos; por componente, entidad, campos, contexto, formato, fallback y visibilidad.

La guía debe demostrar la escala tipográfica, contraste, tokens de radio y sombra, y los componentes, grids, formularios, navegación, layouts, estados y motion que realmente existan.

## QA

Antes de presentar:

- Confirmar trazabilidad entre decisiones visuales aplicables y tokens, componentes o patterns creados. La ausencia de referencias no rebaja la direccion propia ni exige un informe de ausencia.
- Confirmar que no hay componentes especulativos, estilos fuera del sistema ni clases utilitarias sustituyendo piezas semánticas.
- Verificar fluidez, responsive, contraste, foco, reduced motion y estados aplicables.
- Verificar que el demo usa recursos reales del framework y que el mapeo de datos no inventa campos.
- Revisar que el resultado evita los patrones genéricos que contradigan la dirección de arte.

Ejecutar `auditar-ui` sobre la demo real. Si se uso Taste, recorrer sus 62 checks completos con evidencia, no_aplica y excepciones justificadas; no afirmar preflight aprobado desde codigo sin render. La fidelidad independiente se cierra sobre demo y primera pieza suficientemente representativa, no sobre una paleta aislada.

## Evolución desde maquetación

Ante una mejora, revisar reutilización, coherencia, impacto y complejidad. Si procede, actualizar las fuentes activas afectadas. Si altera criterio visual global dentro del alcance, coordinar la actualización del contrato; si excede el alcance, proponerla sin aplicarla.

## Entrega

Presentar archivos, decisiones visuales, pendientes y QA. Si el encargo incluye maquetas, continuar hasta el primer template representativo y ejecutar `revisar-fidelidad-visual`; presentar el conjunto en un unico checkpoint visual temprano. No expandir al resto sin validacion visual humana de esa pieza. Autorizar un lote no demuestra que el usuario ya haya visto y aceptado su lenguaje visual. Una direccion ya validada sobre render puede reutilizar ese checkpoint si sigue vigente.
