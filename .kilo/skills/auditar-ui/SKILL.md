---
name: auditar-ui
description: Verificar UI renderizada con QA determinista y anti-slop contextual, reutilizando el detector y los playbooks originales de Impeccable.
---

# Auditar UI

Especialización web: audita render HTML/DOM/CSS con detector y navegador. Una interfaz nativa o un juego se verifican en su propio renderer (`implementar-incremento`); esta skill no los acredita. Modo por defecto: solo lectura del objeto. Si el encargo incluye corregir, el responsable aplica defectos dentro del alcance y repite pruebas afectadas. No convertir auditoria en redesign.

## Preparacion y originales

Leer `sistema-lmb/documentos/operativa/diseno-upstream.md`, el brief/contrato vigente y el objetivo exacto (demo, template o piloto). Leer completos:

- `vendor/design-skills/impeccable/.opencode/skills/impeccable/SKILL.md`.
- `vendor/design-skills/impeccable/.opencode/skills/impeccable/reference/audit.md`.
- `vendor/design-skills/impeccable/.opencode/skills/impeccable/reference/craft-floor.md`.

Para OPERATE/READ leer tambien `reference/operate.md` de esa base. Si se autoriza polish, leer su `reference/polish.md` completa. No ejecutar setup/hooks/context ni el documenter de upstream. Para critica UX amplia solicitada, cargar `reference/critique.md` integra y conservar sus dos evaluaciones A/B aisladas; el QA ordinario no fuerza Nielsen/personas completos en cada microajuste.

## QA determinista

1. Ejecutar sobre la fuente HTML o UI revisable: `node tools/design-qa.mjs <archivo-o-directorio>`. Para render: `node tools/design-qa.mjs <URL-local> -- --viewport 390x844`, y el viewport desktop representativo. Capturar JSON, exit code, target, version del engine y fecha. No escanear vendor ni todo el repositorio por defecto.
2. El wrapper usa el detector original `0.1.6`, `--json --no-config`: no instala nada, no lee PRODUCT ni otro DESIGN. Exit 0 no tiene hallazgos primarios; 2 tiene hallazgos; 1 es fallo; 3 falta runtime. Setup local deliberado: `npm ci --prefix tools/design-qa --ignore-scripts`. Una denegacion se informa, no se evade con otro instalador.
3. Verificar tokens por separado, pues `--no-config` desactiva el contexto de diseno upstream: comparar valores/clases/globals reales con DESIGN y framework; leer computed styles de componentes y estados representativos. Identificar token ausente, valor duplicado, override o excepcion local, con selector y fuente.
4. En navegador verificar anchos mobile, intermedio y desktop relevantes (p. ej. 390/768/1440, tambien 320 si aplica), zoom/texto ampliado, contenido largo/vacio, carga/error, temas realmente aprobados. Medir `scrollWidth` frente a `clientWidth`; localizar el elemento desbordado, no ocultarlo con overflow global. Un carrusel desplazable deliberado no es fallo de pagina.
5. Medir contraste real de texto/controles/foco con estados y fondos efectivos. Texto normal 4.5:1, grande 3:1 conforme a WCAG; no interpretar 18px regular como texto grande. Imagen, transparencia o gradiente requieren composicion efectiva/inspeccion adicional. No certificar AA solo porque el detector pase.
6. Recorrer Tab/Shift+Tab, Enter/Space/Escape: foco visible, orden, nombres accesibles, menus, dialogs, restauracion y ausencia de trampas. Medir targets y espaciado conforme al estandar acordado (objetivo tactil 44px cuando procede; no confundir con todas las excepciones AA).
7. Emular `prefers-reduced-motion: reduce` y probar sin JS cuando exista progressive enhancement; comprobar que contenido/controles no quedan ocultos. Revisar consola, red/assets, fonts, errores, layout shifts e interacciones. Presencia de una media query no prueba el fallback.

Registrar `verificado`, `fallo`, `no_aplica` o `no_verificado` por prueba. Un scan de fuente no prueba responsive, touch ni render; un viewport emulado tampoco prueba un gesto en dispositivo real. Sin navegador/imagen, informar el limite y no cerrar el checkpoint de fidelidad. Nunca afirmar Lighthouse/CWV sin ejecutarlos en el entorno pertinente.

## QA anti-slop

Ejecutar despues del primer render, no como jaula creativa inicial. Separar `category: quality` de `category: slop`. Conservar JSON crudo; deduplicar solo el informe, por regla/target/ubicacion, sin descartar evidencia. Revisar tambien lo que no detecta el engine: hero intercambiable, repeticion de cards o familias, bento sin funcion, eyebrows automaticos, glass/glows gratuitos, ausencia de material/recurso firma y un mismo ritmo de seccion por inercia.

Por hallazgo: patron, evidencia visual/codigo, perjuicio en ESTE template, fuente que lo justifica o contradice y accion. Resultado: defecto confirmado, decision intencional justificada, falso positivo o pendiente de evidencia. No suspender por usar Inter, beige, cards o un eyebrow. No anadir ignores amplios para conseguir cero findings; una excepcion cita el contrato y mantiene verificacion de accesibilidad.

Si Taste genero la pieza, adjuntar el preflight original completo (62 casillas con estados de la frontera operativa), sin reemplazarlo por los checks del detector. Si el resultado sigue generico, corregir el foco/composicion/material antes que sumar decoracion; abrir exploracion solo si hace falta comparar soluciones.

## Fidelidad, motion y cierre

En el checkpoint temprano o un cambio visual material ejecutar `revisar-fidelidad-visual` en contexto nuevo. Si hay motion significativo, `revisar-motion` sobre la implementacion y sus fallbacks. Estas revisiones no son ejecutadas ficticiamente por el detector.

Guardar informe y evidencia en la documentacion activa del template/demo/piloto; capturas/JSON pueden vivir en su subdirectorio `qa/[template]/`. Incluir version de contrato, fuentes revisadas, navegador/viewports/estado, independencia, hallazgos P0-P3, pruebas, excepciones y pendientes. Si cambian fuentes o render, la evidencia anterior no aprueba el nuevo resultado.

Corregir en lotes: una inspeccion conjunta, correccion y confirmacion; si tras dos rondas persisten defectos materiales, reportarlos y decidir alcance, no autoaprobar ni abrir un bucle. Repetir checks afectados despues de cambios aunque upstream desaconseje scans redundantes. Presentar resultado y evidencia; aprobacion humana y publicacion son decisiones distintas.
