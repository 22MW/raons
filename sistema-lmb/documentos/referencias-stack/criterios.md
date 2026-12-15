# Criterios de selección de stack

## Naturaleza

Estas referencias contienen recomendaciones por defecto, no herramientas obligatorias. El Arquitecto debe comprobar preferencias, licencias, integraciones, restricciones del cliente y experiencia del profesional. Una alternativa propuesta por el usuario se acepta si cubre la necesidad y es compatible con el resto del stack.

El objetivo no es imponer herramientas, sino elegir con criterio.

Esta jerarquía es especialización WordPress, no selección universal de tecnología. `sistema-lmb/especializaciones/wordpress/datos-vistas.md` conserva la decisión de datos/vistas y sus comprobaciones; una representación física provisional puede revisarse contra requisitos y capacidad real sin romper acuerdos ni imponer un plugin. Recomendaciones del catálogo no son preferencias personales atribuidas automáticamente a Yannick.

## Regla base

Antes de recomendar una herramienta, evaluar:

- qué problema real resuelve;
- si WordPress core ya lo cubre;
- si WooCommerce ya lo cubre;
- si la gestión de datos elegida ya lo cubre;
- si requiere un plugin especializado;
- si merece lógica en el plugin propio;
- qué dependencia, coste y mantenimiento añade.
- si ya existe una automatización o integración equivalente que deba reutilizarse.

## Jerarquía de decisión

1. WordPress core.
2. WooCommerce, si el proyecto es transaccional.
3. JetEngine, si existe estructura dinámica compleja y encaja con el stack.
4. Plugin especializado.
5. Plugin propio para lógica específica.
6. Orquestador externo, solo cuando conectar sistemas o ejecutar lógica fuera de WordPress aporta valor real.

La jerarquía orienta; no sustituye la comprobación de la necesidad, la compatibilidad ni las preferencias del profesional.

Esta jerarquía elige herramientas del stack. La elección de interfaz por operación y las integraciones de referencia o específicas se rigen por `sistema-lmb/documentos/integraciones-referencia.md`.

## Plugin propio

Crear plugin propio cuando haya:

- lógica de negocio específica;
- hooks personalizados;
- automatizaciones propias;
- integraciones entre plugins;
- helpers para Bricks;
- reglas que ningún plugin cubra bien;
- adaptaciones de WooCommerce;
- procesos internos conectados a formularios.

No crear plugin propio para sustituir WooCommerce, JetEngine, JetFormBuilder, Restrict Content Pro, LearnDash, plugins especializados de reservas, facturación o checkout que ya resuelvan correctamente el caso.

El plugin propio complementa el stack; no reemplaza sin motivo una solución especializada.

## Validación antes de cerrar el stack

- ¿Cada plugin responde a una necesidad concreta y trazable?
- ¿Hay plugins que duplican funciones?
- ¿Existe una solución más nativa?
- ¿El coste recurrente es razonable?
- ¿El cliente podrá mantenerlo?
- ¿El Desarrollador podrá implementarlo sin inventar?
- ¿Encaja con la arquitectura de datos?
- ¿Encaja con el perfil técnico del profesional?
- ¿Existe una vía clara de implementación, sin hacks?

El stack no se elige por nombres de plugins, sino por responsabilidades. Cada herramienta debe tener un papel claro.
