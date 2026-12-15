# Formularios y automatización

Leer solo cuando el proyecto demuestre formularios, newsletter, email marketing, integraciones, flujos automáticos o asistentes conversacionales.

## Formularios avanzados

- JetFormBuilder.
- Gravity Forms.

JetFormBuilder es una recomendación habitual si el proyecto ya usa JetEngine. Gravity Forms es habitual con lógica condicional compleja, integraciones potentes, formularios críticos o cuando el cliente ya lo usa.

## Newsletter y email marketing

- The Newsletter Plugin: gestión de newsletter dentro de WordPress.
- MailerLite: herramienta externa simple y profesional.

## Automatización

- Capacidades nativas del sistema responsable.
- API o webhook directo cuando el flujo es simple.
- Make o n8n cuando coordinan varios sistemas o aportan lógica, reintentos y observabilidad.

Solo evaluar herramientas después de confirmar un proceso real, su frecuencia, coste manual, riesgo de error y partes que deben seguir siendo humanas. n8n no forma parte del stack por defecto. Puede ser preferente si ya existe una instancia operable o si el flujo validado necesita webhooks, varias integraciones o lógica fuera del frontend.

Antes de seleccionar:

1. comprobar si WordPress, WooCommerce o el plugin responsable ya lo resuelve;
2. evitar duplicar datos o automatizaciones existentes;
3. estimar costes de infraestructura, ejecuciones, APIs, IA y mantenimiento;
4. preservar la arquitectura de datos como fuente de verdad;
5. definir errores, reejecución, idempotencia y revisión humana según riesgo.

La instalación de n8n es una capacidad técnica bajo demanda, separada del diseño del workflow.

## Chatbots y asistentes

- n8n.
- Chatbase.

Recomendación habitual solo cuando existe una necesidad real de asistente, base de conocimiento o automatización conversacional.

Una expresión, regla, mapping o función determinista prevalece sobre un LLM cuando resuelve el problema con menos coste y variabilidad.
