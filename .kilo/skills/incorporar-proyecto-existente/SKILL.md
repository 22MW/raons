---
name: incorporar-proyecto-existente
description: Levantar el estado real de un proyecto o negocio que ya existe, web o no, para decidir con criterio si continuar, mejorar, rediseñar o migrar, sin rehacer por defecto ni escribir en el sistema existente.
---

# Incorporar Proyecto Existente

## Responsabilidad

Skill del Jefe para la puerta `proyecto_existente`. Coordina el conocimiento del negocio y el baseline técnico antes de decidir. No sustituye al Estratega, al Arquitecto ni al Desarrollador: reparte el trabajo y consolida el estado real. Tampoco rehace el proyecto ni migra nada por el hecho de incorporarlo.

## Orden

1. Contexto de negocio o producto (Estratega, `descubrimiento-proyecto` con profundidad comercial cuando aplique): qué es, a quién sirve, qué funciona, qué duele, objetivos, límites y qué quiere el usuario al traerlo al sistema. Si existe `00-proyecto/exploracion.md`, importar sus decisiones, hipótesis y pruebas antes de repreguntar.
2. Inventario de activos y accesos (`inventario-activos-accesos`): web o app, repositorio, carpetas locales, APIs, base de datos, MCP, hosting, documentos, marca y datos vivos. Registrar existencia y estado de acceso; nunca secretos.
3. Baseline técnico en solo lectura: componentes, versiones, dependencias, esquema de datos, contratos de API, integraciones, estado de publicación y deuda visible. Para web usar `auditar-web-existente`; para WordPress, `verificar-wordpress` y sus auditorías; para app, CLI o servicio, `preparar-entorno-proyecto` (diagnóstico) y `arquitectura-sistema` para el mapa.
4. Autoridad y límites: qué documentos, diseño o decisiones mandan; qué se conserva; qué no se toca (producción, datos, usuarios, cobros); qué entorno es seguro para observar.
5. Decisión: continuar, mejora acotada, rediseño, migración o solo documentar. Con motivo, riesgos, coste y siguiente paso.

## Exploración Técnica

Se permite explorar aplicaciones, APIs, bases de datos y MCP para conocer el estado real, con estas reglas:

- Solo lectura por defecto; escribir en el sistema existente exige alcance y autorización.
- Conexiones, MCP y credenciales se configuran fuera de la conversación; se registra «acceso disponible / pendiente», no el secreto.
- Consultas de base de datos limitadas al esquema y a muestras mínimas necesarias; no volcar datos personales ni producción.
- Descubrir herramientas y esquemas reales antes de usarlos; no inventar endpoints, tablas o capacidades.
- Declarar qué no se pudo comprobar y por qué.

## Salida

Un baseline breve en la fuente vigente del proyecto (`00-proyecto/`, auditoría existente u otra ya adoptada), sin duplicar documentos. Debe distinguir hechos comprobados, información declarada y huecos; y terminar en una decisión recomendada para validar, no en una reconstrucción automática.

## Límites

No borra, migra ni publica. No adopta un proyecto antiguo a ciegas ni presenta el baseline como aprobación. Si el usuario solo quiere continuar sin cambiar nada, no se abre un rediseño.
