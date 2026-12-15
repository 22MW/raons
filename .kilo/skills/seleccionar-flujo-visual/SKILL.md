---
name: seleccionar-flujo-visual
description: Elegir una ruta de produccion visual por capacidades y declarar la autoridad de estilos.
---

# Seleccionar Flujo Visual

## Alcance

Orquestacion del Jefe de Proyecto para una decisión estructural. Reutiliza diagnóstico y decisiones existentes; no vuelve a consultar especialistas si las capacidades y restricciones ya están demostradas.

Se ejecuta con `05-diseno/DESIGN.md` validado y capacidades suficientes. No exige abrir/cerrar exploracion ni registrar su ausencia. Solo una incertidumbre material activa que afecte la ruta bloquea esa decision.

## Principios

- Ruta es el recorrido de produccion; canal es el mecanismo tecnico.
- La elegibilidad depende de capacidades verificadas, no de marcas o MCPs.
- Los canales se resuelven despues de elegir ruta.
- Antes de construir se declara una sola autoridad de estilos.

## Ramas previas

- Referencias: consultar `analisis-visual.md` solo si esa rama se ejecuto.
- Exploracion: consultar decisiones aprobadas consolidadas en sus fuentes solo si existen; material legacy puede leerse mediante la referencia Stitch de `explorar-diseno`.
- Motion: no condiciona la ruta; si existe Motion Intent dentro de direccion de arte, se ejecuta posteriormente segun la ruta elegida.

## Aplicabilidad y medio

Antes de exigir `DESIGN.md` o elegir ruta, resolver si el proyecto tiene capa visual y de qué medio es:

- Sin capa visual (CLI, servicio, utilidad) se omite este recorrido; la calidad de comandos, ayuda y salida pertenece a su implementación, no a una maqueta.
- Con capa visual web se aplica la especialización de rutas siguiente, con o sin WordPress según el componente.
- Con capa visual nativa (app, juego) se conserva el criterio de pieza representativa, dirección/contrato y revisión con pruebas del entorno pertinente (`implementar-incremento`); no se exigen framework CSS, maqueta HTML ni QA de navegador como pasos del recorrido. La identidad/dirección de arte sí aplican; su verificación usa evidencia del renderer real.

No confundir ruta de producción con medio: la especialización web/WordPress se activa por componente, no convierte cualquier producto en un sitio.

## Rutas web

Las rutas siguientes son la especialización de producción web, con WordPress cuando ese componente esté elegido:

| Ruta | Construccion | Elegibilidad minima |
|---|---|---|
| `sistema_lmb_portable` | Framework CSS y maquetas; WordPress despues | Contrato validado y capacidades de produccion portable |
| `implementacion_directa_wordpress` | Foundation, piloto y frontend en WordPress | Entorno seguro; capacidades de construccion, QA y rollback |
| `sistema_lmb_trasladado_wordpress` | Sistema portable y posterior traduccion al stack | Capacidades portables y de traduccion, QA y rollback |

Stitch y otros proveedores de exploracion no son rutas.

## Autoridad de estilos

Elegir una:

- `framework_css_externo`: `framework.css` es normativo en produccion.
- `estilos_globales_stack`: globals del stack son normativos; cualquier framework previo queda como fuente de mapeo congelada.

No mantener ambas como fuentes normativas. Toda convivencia temporal requiere direccion de sincronizacion, alcance y retirada de duplicidad documentados. En modo web existente, registrar la autoridad y neutralizacion de estilos heredados en el plan de intervencion.

## Delegaciones

### Creativo

Solicitar solo:

- estado de contrato y ramas visuales condicionales;
- matices que afecten la produccion;
- riesgos de perdida de fidelidad.

No forzar ni reabrir exploracion para poder elegir una ruta tecnica.

### Desarrollador

Solicitar:

- entorno y datos vivos;
- inventario de capacidades verificadas;
- canales candidatos por capacidad;
- QA, editabilidad y rollback disponibles;
- bloqueos.

## Procedimiento

1. Verificar contrato y decisiones materiales que condicionan la ruta, sin ceremonia para capacidades no usadas.
2. Leer el diagnostico disponible o solicitar únicamente el dato de capacidad que falte.
3. Eliminar rutas no elegibles.
4. Presentar solo rutas elegibles con construccion inicial, editabilidad, autoridad propuesta y riesgos.
5. Obtener validacion conjunta de ruta y autoridad cuando esa decisión condicione la producción.
6. Resolver `capacidad -> canal principal -> fallback` por operacion.
7. Solicitar nuevas confirmaciones si un canal cambia formato persistido, editabilidad, autoridad, riesgo o rollback.

Prioridad de canal:

1. Compatibilidad con stack y autoridad elegida.
2. API o ability especifica y publica.
3. Menor privilegio y superficie de cambio.
4. Mayor editabilidad y mantenibilidad.
5. Mejor verificacion y rollback.
6. Menor duplicacion de fuentes de verdad.

## Resultado

Presentar:

- ruta elegida y rutas descartadas por incapacidad;
- autoridad unica de estilos;
- primer artefacto o piloto que se construira;
- tabla de capacidades, canal principal y fallback;
- riesgos, limitaciones y rollback;
- estado de framework y maquetacion: requerido o `no_aplica_por_ruta`.

Continuidad:

- portable o trasladada: contexto derivado, framework/demo y primer template, QA y checkpoint visual antes del resto;
- directa: preparar entorno, inventariar templates y construir foundation/demo y piloto no publicado; mismo QA y checkpoint antes de expandir.

Los originales de diseno se consumen por adaptadores, sin cambiar la autoridad de estilos. `preparar-contexto-visual` es preparacion de la tarea, no fase o aprobacion extra. La revision de fidelidad de una pieza representativa usa un contexto nuevo.

## Alcance de autorización

La validacion de ruta no implica por sí sola escritura. Una autorización explícita posterior puede cubrir conjuntamente los pasos definidos de producción visual. Volver a preguntar solo si cambia alcance, entorno, persistencia o riesgo. Mantener diferenciadas:

1. persistir o sincronizar contrato;
2. construir piloto;
3. implementar inventario completo;
4. publicar o desplegar.

## Bloqueos

- Contrato no validado o incertidumbre activa que cambie materialmente esta decision.
- Ruta ofrecida sin capacidades suficientes.
- Autoridad de estilos ambigua.
- Escritura real sin autorizacion.
- Produccion con datos vivos sin entorno, backup y plan exigibles.
