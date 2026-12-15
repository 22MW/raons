---
description: Reglas generales sobre integraciones de referencia LMB, integraciones de proyecto y elección de interfaz oficial.
---

# Integraciones de referencia y específicas

Regula cómo el Sistema LMB elige herramientas externas y su interfaz de trabajo. No es un catálogo cerrado ni una whitelist: las recomendaciones son preferencias profesionales, nunca requisitos.

## Dos niveles de integración

### Integraciones de referencia LMB

Herramientas que se recomiendan como primera opción profesional en un territorio concreto. Se proponen cuando la necesidad existe y encajan; el profesional puede preferir otra herramienta, ya tener otra licencia, trabajar con otra solución o tener una restricción del cliente.

| Territorio | Recomendación de referencia |
|---|---|
| Arquitectura dinámica WordPress | JetEngine |
| Control técnico WordPress | Novamira |
| Automatización e integración de sistemas | n8n |
| Mantenimiento y operación WordPress | Modular DS |

Los territorios son orientativos. Ante solapamiento, se elige la herramienta más adecuada para esa operación concreta. Una referencia no obliga a las demás capas del proyecto ni sustituye a las otras: JetEngine estructura datos, Novamira controla técnicamente, n8n orquesta y Modular DS mantiene.

### Integraciones específicas de proyecto

Cualquier MCP, API, CLI, servicio externo, plugin o SaaS que un proyecto necesite y que no pertenezca al nivel anterior. El Arquitecto, el Desarrollador o el responsable de la capa afectada las detecta y propone cuando existe una necesidad demostrable. No se incorporan al CORE por el hecho de usarse una vez, ni se añaden a todos los proyectos.

Referencia LMB no significa única opción permitida. Herramienta no documentada en LMB no significa herramienta prohibida.

## Capacidades antes que herramientas

Primero se formula la capacidad necesaria («comprobar actualizaciones», «recibir avisos de caída», «traducir la web») y después se decide qué herramienta y qué interfaz la resuelven. Partir siempre de la herramienta disponible lleva a usarla como martillo universal y a duplicar funciones que el proyecto no necesita. Esto permite incorporar cualquier integración futura sin rediseñar el sistema.

## Un proveedor, varias interfaces

Un mismo proveedor puede ofrecer MCP, API, SDK/CLI y panel manual, con coberturas distintas. Antes de programar una integración desde cero:

1. Comprobar qué interfaz oficial existe.
2. Usar la de mayor nivel que cubra la operación: MCP → API oficial → SDK/CLI oficial.
3. Si ninguna cubre la operación, usar el procedimiento manual documentado o una integración custom verificada.

Comprobaciones obligatorias:

- Discovery antes de usar: capacidades reales, no las supuestas por la interfaz web ni por una versión anterior.
- Una capacidad del producto no está necesariamente expuesta en todas sus interfaces. MCP primero; API para lo que el MCP no exponga; manual cuando ninguna interfaz programática lo cubra.
- Sin interfaz programática verificada, se documenta la limitación; no se inventan tools ni endpoints.
- Una herramienta conectada no obliga a usarla: la necesidad manda.

## Conciliación con WordPress y el stack

Estas reglas no sustituyen las jerarquías existentes:

- WordPress core, WooCommerce, el plugin responsable y los canales técnicos del stack se usan mediante sus APIs públicas antes que por almacenamiento interno o código custom.
- La interfaz oficial de un proveedor externo (MCP → API → SDK/CLI) precede a la integración custom de ese proveedor.
- La lógica permanente del proyecto vive en plugin propio; un MCP ejecuta operaciones, no alberga lógica ni sustituye arquitectura.
- La selección de herramientas del stack se rige por `referencias-stack/criterios.md`; este documento rige la integración y la elección de interfaz por operación.

## Registro por proyecto

- La necesidad y la herramienta seleccionada se registran en `03-arquitectura/stack-proyecto.md` (sección de mantenimiento, operación o integraciones según corresponda).
- La interfaz elegida, su configuración no secreta y las capacidades verificadas se registran en los artefactos de implementación (`06-implementacion/setup-proyecto.md`, `entorno-tecnico.md` o el informe de la operación).
- Las capacidades cambian con el tiempo: se documentan con fecha y no se convierten en reglas permanentes del CORE.
- Los secretos nunca se guardan en Markdown, prompts, logs o archivos versionables.
