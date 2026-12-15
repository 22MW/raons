---
name: crear-motion-system
description: Traducir el Motion Intent validado en efectos, fallbacks y recursos tecnicos mantenibles.
---

# Crear Motion System

Especialización de motion web (CSS, IntersectionObserver, WAAPI, GSAP). El Motion Intent puede ser común, pero la técnica y verificación nativa o de motor de juego no pasan por esta jerarquía CSS.

## Activacion

Ejecutar solo cuando `05-diseno/direccion-arte.md` contiene Motion Intent dentro de una direccion de arte validada. Esa validacion conjunta es suficiente; no crear checkpoint propio para Motion Intent.

Si no existe, no inventar motion ni abrir esta skill. Si el usuario pide incorporarlo despues, actualizar y revalidar la direccion de arte mediante el flujo de cambio correspondiente.

Leer `sistema-lmb/documentos/operativa/diseno-upstream.md` y los originales completos `vendor/design-skills/emil/skills/emil-design-eng/SKILL.md` y `vendor/design-skills/emil/skills/animate/SKILL.md`. Leer `animate/RECIPES.md` de esa base cuando corresponda al efecto y `animation-vocabulary/SKILL.md` cuando haya que precisar terminos. No resumirlos en presets LMB.

Conservar los filtros de necesidad/frecuencia/proposito antes de elegir tecnica; no animar es un resultado valido. Si animate pide `pick-ui-library`, mantener el stack aprobado: esa referencia es consejo condicionado, no permiso de instalar otra primitiva. Duraciones, curvas y escalas upstream son puntos de partida subordinados a tokens y uso reales.

## Momento segun ruta

- Portable o trasladada: con framework base suficiente, integrar en demo/primer template y verificar en el checkpoint visual conjunto.
- Directa en WordPress: con foundation suficiente, integrar en el piloto autorizado. No crear otra aprobacion tecnica por rutina.

Inputs visuales auxiliares solo por rama:

- `analisis-visual.md`, si existe;
- decisiones aprobadas de exploracion, si existen, consolidadas en su fuente vigente.

Ninguno puede ampliar el Motion Intent.

## Inputs tecnicos

- Motion Intent de `05-diseno/direccion-arte.md`
- `05-diseno/DESIGN.md`, narrativa y valores aplicables
- autoridad de estilos y ruta elegidas
- framework o foundation vigente
- componentes y templates afectados

## Jerarquia de implementacion

Asignar cada efecto al nivel minimo suficiente:

1. CSS para estados, transiciones o animaciones sencillas.
2. IntersectionObserver para activacion por viewport; WAAPI para control programatico cuando sea suficiente.
3. Libreria ya aprobada para presencia, gestos o springs cuando exista necesidad real.
4. GSAP ScrollTrigger/Timeline cuando scrub, pinning o coreografia lo justifiquen y el stack lo permita.

Justificar cada subida de nivel. GSAP no es valor por defecto.

## Output principal

`06-framework/motion-system.md` en rutas portables o trasladadas. En ruta directa, registrar el mismo contrato tecnico en el artefacto de implementacion visual definido para el proyecto, sin crear un framework portable por inercia.

```markdown
# Motion System - [Proyecto]

## Fuente y alcance
- Direccion de arte:
- Ruta y autoridad de estilos:
- Nivel aprobado:

## Catalogo
| Efecto canonico | Intencion | Target | Trigger | Herramienta | Justificacion | Templates |
|---|---|---|---|---|---|---|

## Timing
| Token | Valor | Uso |
|---|---|---|

## Fallbacks
| Efecto | Sin JS | Reduced motion | Mobile |
|---|---|---|---|

## Carga e implementacion
- CSS:
- JS:
- Dependencias:
- Carga condicional por template:

## Anti-reglas
- [extraidas del Motion Intent]

## QA
- [casos verificables]
```

## Recursos condicionales

- CSS separado solo si la cantidad o aislamiento lo justifican; si no, integrar en la autoridad de estilos vigente.
- Demo solo para efectos interactivos, scroll o secuencias que necesiten validacion visual fuera del piloto.
- JS solo cuando CSS no resuelva el efecto.

Documentar ubicacion y carga. No crear `framework.css` ni `motion-system.css` en ruta directa salvo que la autoridad elegida lo requiera.

## Seguridad de render y accesibilidad

- El contenido es visible sin JS.
- Una clase de preparacion, por ejemplo `.motion-ready`, puede activar estados iniciales solo despues de cargar JS.
- Cubrir todos los efectos con `prefers-reduced-motion`.
- Si se usa GSAP, aplicar `gsap.matchMedia()` y limpiar instancias.
- Evitar animar propiedades que provoquen layout continuo cuando transform u opacity resuelvan el efecto.
- Mantener foco, lectura, controles y navegacion operativos durante la animacion.
- Prohibido el scroll hijacking total.
- Scroll horizontal narrativo exige fallback vertical completo.

Patron optativo para reveals cuya alternativa aprobada es estatica (no reset universal de toda la UI):

```css
.motion-ready .motion-reveal {
  opacity: 0;
  transform: translateY(var(--motion-distance));
}

.motion-ready .motion-reveal.is-visible {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .motion-ready .motion-reveal {
    animation: none !important;
    transition: none !important;
    transform: none !important;
    opacity: 1 !important;
  }
}
```

## Limites

- Catalogo cerrado: no añadir efectos no previstos en Motion Intent.
- Clases aditivas: no deformar HTML semantico para animar.
- Sin variantes ad hoc ni una segunda autoridad de estilos; valores calculados en runtime se permiten cuando la tecnica lo exige y estan encapsulados.
- Cada efecto tiene intencion, fallback y degradacion mobile.
- Secuencias complejas se marcan como riesgo y requieren viabilidad tecnica.
- No sobreanimar ni ocultar contenido hasta que JS cargue.

## Criterio de cierre

- Cada efecto usa el nivel tecnico minimo.
- Timing y nombres son canonicos.
- Reduced motion, ausencia de JS y mobile estan cubiertos.
- La carga es condicional y respeta la autoridad de estilos.
- Los efectos se verificaron en demo o piloto cuando era necesario.

Ejecutar `revisar-motion` sobre motion significativo; comprobar de verdad reduced motion, ausencia de JS, interrupcion y mobile. Los esqueletos de Taste y recetas Emil no garantizan estos fallbacks: un track horizontal oculto o un sticky residual deben corregirse en la implementacion, nunca en vendor.

Presentar el motion system dentro de la validacion del framework o del piloto correspondiente, no como fase creativa independiente.
