---
name: revisar-motion
description: Revisar animaciones, proponer mejoras u oportunidades mediante las skills originales de Emil sin hacer obligatorio el movimiento.
---

# Revisar motion

Adaptador web de Emil (CSS/JS de interfaz). El propósito, la frecuencia y la evidencia son criterios comunes, pero cámara, personajes o escenas de un juego se revisan con evidencia de su renderer, no con esta skill.

Seleccionar UNA operacion desde el encargo. Revisar motion existente no necesita aprobar su existencia: se puede detectar que deba retirarse. Buscar oportunidades es solo propuesta; no activa un motion system.

Leer `sistema-lmb/documentos/operativa/diseno-upstream.md`, Motion Intent/contrato, componente real, estados, frecuencia, dispositivos y stack. Cargar completos los originales correspondientes, preservados en `vendor/design-skills/emil/skills/`:

| Operacion | Originales |
|---|---|
| Revision focalizada | `review-animations/SKILL.md` y `review-animations/STANDARDS.md` |
| Auditoria y plan | `improve-animations/SKILL.md`, `improve-animations/AUDIT.md`, `improve-animations/PLAN-TEMPLATE.md` |
| Oportunidades reales | `find-animation-opportunities/SKILL.md` |
| Precisar lenguaje | `animation-vocabulary/SKILL.md`, solo si hace falta |

Para una revision de craft profunda puede leerse `emil-design-eng/SKILL.md`; no es requisito de todos los modos. No cargar animate/prototype por el mero hecho de revisar.

## Frontera de aplicacion

Conservar filtros de necesidad, frecuencia, proposito, herramienta, timing, interrupcion, accesibilidad y rendimiento. `No animar` es resultado valido. Los presets/curvas de Emil no sobreescriben tokens aprobados. Teclado, duracion >300ms, ease-in, blur o una propiedad distinta de transform no son automaticamente defectos: demostrar impacto y contexto. Medir soporte/rendimiento reales; una API por si sola no garantiza aceleracion.

Revisar secuencia completa: disparo, entrada, salida, repeticion rapida/interrupcion, foco, hover tactil, scroll y fallback. Emular reduced motion y ausencia de JS; confirmar contenido visible y ninguna espera que bloquee una tarea. Camara lenta/frame a frame cuando la herramienta exista; separar viewport emulado, gesto sintetico y dispositivo fisico. Declarar lo no comprobado.

## Salidas y permisos

- Revision: tabla original `Before | After | Why`, ubicacion y veredicto `Block`/`Approve` dentro del alcance. Sin source edits salvo correccion explicitamente incluida.
- Plan: conservar plantilla autocontenida, codigo actual, valores, limites y verificaciones mecanicas/perceptivas. Guardar junto al artefacto tecnico vigente, no imponer otro arbol `plans/`. Revision de fuente por commit cuando exista, o evidencia de archivos/version/fecha si no hay Git; no ejecutar operaciones Git para cumplir la plantilla.
- Oportunidades: propuestas filtradas y candidatos rechazados con razon. No cumplir cuotas de 5-7 si solo hay una oportunidad o ninguna.

No invocar la variante `execute`/worktrees de improve-animations sin encargo propio, no promover prototipos ni instalar librerias. Nuevos efectos materiales requieren actualizar/validar Motion Intent antes de construir con `crear-motion-system`. Con correccion autorizada repetir solo pruebas afectadas. La documentacion y el QA viven con la superficie, no crean una fase de motion obligatoria.
