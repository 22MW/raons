---
name: elegir-modelo
description: Recomendar el modelo menos escaso que pueda hacer bien una tarea, equilibrando calidad/capacidad, disponibilidad/cuota y especialización; y, al presentar planes o listas largas, indicar el esfuerzo (E0–E4) o modelo recomendado por bloque. Sin convertir cada consulta en un router de modelos.
---

# Elegir modelo

## Objetivo

Determinar rápidamente si el modelo propuesto para una tarea está sobredimensionado o es insuficiente, y proponer la alternativa menos escasa que siga haciendo bien el trabajo.

Al presentar un plan o una lista larga de tareas, esta skill además asigna un esfuerzo o modelo recomendado **por bloque**, no por microtarea, según la clasificación E0–E4 de `sistema-lmb/documentos/operativa/modelos-ia.md`.

Esta skill NO cambia la configuración de Kilo, NO ejecuta la tarea y NO construye un router automático.

Solo recomienda modelo y se detiene.

No debe ejecutarse en cada consulta.

Se activa únicamente cuando:

* el usuario pregunta qué modelo usar;
* el usuario propone explícitamente un modelo para una tarea;
* se presenta un plan o una lista larga de tareas y conviene indicar el esfuerzo o modelo por bloque;
* otra regla solicita comprobar si una elección costosa o escasa está justificada.

---

## Regla fundamental

Usar el modelo menos escaso/caro que pueda hacer BIEN la tarea.

No optimizar solo por coste. No optimizar solo por calidad.

* Si la tarea necesita Kimi K3, usarlo y decirlo.
* Si DeepSeek V4.1 Flash obtiene prácticamente el mismo resultado, no quemar Kimi K3.
* No escalar por inseguridad, por longitud de la tarea ni porque una respuesta no convenza.

Antes de escalar, comprobar si el problema real es falta de contexto, instrucciones ambiguas, información ausente, una skill mal planteada o una tarea mal delimitada. Solo escalar si aumentar la capacidad del modelo puede resolverlo de verdad.

---

## Tres ejes independientes

Evaluar por separado, sin mezclarlos:

1. **Calidad/capacidad** — razonamiento, contexto soportado, comportamiento agentic, uso de herramientas.
2. **Disponibilidad/cuota** — requests estimadas por 5 h y cuota mensual declarada dentro de OpenCode Go.
3. **Especialización** — si el modelo aporta algo concreto a ese tipo de tarea (código complejo, contexto enorme, trabajo masivo sobre archivos, segunda opinión con criterio distinto).

Un modelo puede ser excelente y aun así ser mala elección por escasez. Un modelo abundante puede ser mala elección para una tarea que no sabe hacer.

---

## Datos de referencia — OpenCode Go

Snapshot comprobado en el panel el 2026-09-24. Los modelos y las cuotas cambian: no tratarlos como permanentes.

| Modelo | Req. est. / 5 h | Uso mensual |
|---|---:|---:|
| Kimi K3 | 110 | $15 |
| Qwen3.8 Max | 160 | $15 |
| Qwen3.7 Max | 170 | $30 |
| GLM-5.3 | 220 | $15 |
| DeepSeek V4 Pro | 1.050 | $15 |
| Kimi K2.6 | 1.150 | $60 |
| Kimi K2.7 Code | 1.350 | $60 |
| GPT 5.6 Luna | 2.050 | $15 |
| MiniMax M3 | 3.200 | $60 |
| MiMo-V2.6-Pro | 3.250 | $15 |
| GPT 6 Luna | 4.230 | $15 |
| Qwen3.7 Plus | 4.300 | $60 |
| Qwen3.8 Flash | 5.400 | $30 |
| GLM-5.3-Flash | 6.320 | $60 |
| DeepSeek V4 Flash Vision Exp | 6.500 | $15 |
| LongCat-2.0 | 11.400 | $60 |
| DeepSeek V4 Flash | 13.000 | $30 |
| DeepSeek V4.1 Flash | 26.000 (4× usage) | $60 |
| MiMo-V2.6-Flash | 30.100 | $60 |
| MiMo-V2.5 | 30.100 | $60 |
| Muse Spark 1.3 Contributor | 45.300 | $60 |
| Space Bunny Free | ∞ | ∞ (temporal) |

Notas:

* «Req. est. / 5 h» es una estimación del panel: sirve para comparar órdenes de magnitud, no como cifra exacta.
* DeepSeek V4.1 Flash aparece con `4× usage`: su margen efectivo es menor que la cifra bruta, pero sigue siendo un modelo muy abundante.
* Fuera de esta economía quedan los modelos premium (GPT-5.6 Sol, Astra), que no forman parte de OpenCode Go.
* Si estos datos tienen más de un mes o el panel cambia, recomprobarlos antes de recomendar. No asumir cuotas antiguas.

---

## Jerarquía de niveles

### Nivel 1 — Default / trabajo normal

**DeepSeek V4.1 Flash — high**

Modelo por defecto del Brain. Usar para la mayor parte del trabajo: análisis normal, documentación, sesiones, contenidos, editorial, shorts, distribución, eventos, planificación, guiones, consultas normales de negocio, papers, JSON/regex/YAML, código rutinario, mantenimiento, edición de archivos, razonamiento medio y trabajo diario.

**DeepSeek V4.1 Flash — max** cuando esa misma tarea normal necesita algo más de razonamiento (varias restricciones, decisión editorial complicada, debugging algo más profundo, planificación con muchas dependencias) sin cambiar de familia de modelo.

Si no existe un motivo claro para usar otro modelo, usar este. No escalar automáticamente porque la tarea sea larga.

### Nivel 2 — Trabajo agentic / mucho volumen

**MiMo-V2.6-Flash** o **MiniMax M3**

Cuando haya muchas acciones, uso intensivo de herramientas, modificación de múltiples archivos, workflows largos, tareas mecánicas pero extensas o iteración agentic.

* MiMo-V2.6-Flash: disponibilidad muy alta; primera opción a probar en volumen.
* MiniMax M3: preferible si demuestra mejor comportamiento con herramientas y agentes.

No es un escalón de razonamiento superior: es especialización por tipo de trabajo.

### Nivel 3 — Más razonamiento sin gastar los escasos

**GPT 6 Luna**, **MiMo-V2.6-Pro**, **DeepSeek V4 Pro**

Escalón antes de mandar tareas automáticamente a Kimi K3. Elegir según el caso y comparar si hay duda.

* GPT 6 Luna: bastante más capacidad disponible que Kimi K3; alternativa para razonamiento medio-alto.
* MiMo-V2.6-Pro: razonamiento con cuota mensual baja ($15) aunque con menos requests que Luna; vigilar el consumo.
* DeepSeek V4 Pro: 1.050 req/5 h y $15; alternativa acotada cuando se necesita un DeepSeek más capaz que Flash.

### Nivel 4 — Especialistas / uso puntual

* **Kimi K2.7 Code** — código complejo cuando realmente aporte frente al default.
* **Qwen3.8 Max** — segunda opinión o análisis donde se sepa que aporta algo específico. No usarlo como segunda opinión habitual: ~160 req/5 h.
* **Kimi K3 — max** — estrategia compleja, contexto muy grande, knowledge work, síntesis entre muchos documentos o problemas donde tenga una ventaja clara. NO usarlo de forma rutinaria ni para trabajo que DeepSeek resuelva.

### Nivel 5 — Decisiones muy importantes (fuera de OpenCode Go)

* **GPT-5.6 Sol — high**
* **Astra — high / xhigh**

Solo para decisiones importantes de arquitectura, cambios profundos de LMB Brain, diseño del propio sistema, problemas especialmente difíciles o situaciones donde un error tenga coste alto.

Que una tarea sea importante no obliga automáticamente a usar Sol ni Astra. No usarlos por comodidad ni para trabajo operativo normal.

### Space Bunny Free

Límites aparentemente infinitos y temporales.

Puede probarse en documentación, transformaciones simples, resúmenes, tareas mecánicas y experimentos de bajo riesgo.

No convertirlo en modelo principal solo porque sea gratis. No confiarle cambios críticos de arquitectura o de LMB Brain hasta que demuestre calidad suficiente.

---

## Criterios de elección

Evaluar lo necesario, no más:

1. Importancia real de la tarea y coste de equivocarse.
2. Complejidad del razonamiento.
3. Cantidad y dispersión del contexto.
4. Necesidad de herramientas, ejecución agentic o trabajo sobre muchos archivos.
5. Tamaño y duración del trabajo.
6. Límites conocidos del modelo elegido.
7. Si se está desperdiciando un modelo escaso.
8. Si existe una opción suficientemente buena y mucho más abundante.

No subir de modelo solo porque la tarea sea larga, solo porque sea importante o solo porque la primera respuesta no convenza.

---

## Jerarquía de fallback

Si el modelo elegido no basta, falla o se agota, subir un escalón; no saltar al premium:

1. DeepSeek V4.1 Flash (high → max)
2. MiMo-V2.6-Flash / MiniMax M3 (volumen y agentic)
3. GPT 6 Luna / MiMo-V2.6-Pro / DeepSeek V4 Pro (razonamiento)
4. Kimi K2.7 Code / Qwen3.8 Max / Kimi K3 (especialistas)
5. GPT-5.6 Sol / Astra (solo si 1–4 no bastan y el coste del error lo justifica)

Si un modelo falla por cuota, no reintentar en bucle: usar el siguiente disponible del mismo nivel o bajar al nivel inferior que resuelva la tarea.

---

## Reglas de desescalada

* Astra o Sol para trabajo rutinario → recomendar DeepSeek V4.1 Flash u otro modelo abundante según la naturaleza de la tarea.
* Kimi K3 para una tarea cotidiana → preferir DeepSeek V4.1 Flash.
* Qwen3.8 Max como segunda opinión habitual → preferir GPT 6 Luna u otra opción más abundante.
* Tarea de manipular muchos archivos o workflow prolongado → valorar MiMo-V2.6-Flash o MiniMax M3.
* Tarea larga pero sencilla → mantener Nivel 1; la longitud no justifica escalar.
* Tarea importante pero no difícil → mantener el nivel que resuelve; la importancia no justifica por sí sola el premium.

---

## Workspaces

Situación actual extraordinaria: hasta 3 workspaces de OpenCode Go durante las modificaciones importantes previas al lanzamiento.

Objetivo posterior: volver a 2 workspaces y que el routing eficiente baste para los dos.

Al recomendar, aprovechar primero los modelos abundantes antes de justificar más capacidad contratada. No asumir que el tercer workspace se renueva automáticamente.

---

## Esfuerzo por bloque en planes (E0–E4)

Cuando se presente un plan o una lista larga de tareas, añadir una línea por bloque o grupo de tareas, no por microtarea:

> Bloque: [qué se hace] · Esfuerzo: E0/E1/E2/E3/E4 · Modelo: [el disponible o el tipo] · Motivo: [una frase]

Los niveles y ejemplos completos están en `sistema-lmb/documentos/operativa/modelos-ia.md`. Resumen:

- **E0 Rutina** — resultado inequívoco y de bajo riesgo (erratas, formato, renombrar, búsquedas).
- **E1 Normal** — implementación clara con verificación (incremento acotado, copy, ajustes de UI).
- **E2 Complejo** — muchas dependencias, incertidumbre o riesgo (arquitectura, plan multibloque, seguridad, dinero, datos).
- **E3 Visión** — hay que mirar imágenes o render (revisión de UI, capturas, maquetas).
- **E4 Contexto largo** — mucho material que mantener coherente (repos grandes, transcripciones, auditorías).

Si el plan es corto o mecánico, basta una indicación general. Si no consta qué modelos hay disponibles, indicar el tipo de esfuerzo sin inventar nombres. Esta clasificación convive con la jerarquía concreta de OpenCode Go de arriba: E0–E4 mide el esfuerzo; los niveles 1–5 traducen ese esfuerzo al modelo concreto disponible.

---

## Salida

La respuesta debe ser mínima: modelo, motivo y, si aplica, alternativa.

Ejemplo:

NO CAMBIAR
DeepSeek V4.1 Flash — high

Motivo: tarea normal del Brain; existe opción abundante suficiente.

O:

CAMBIAR
MiMo-V2.6-Flash

Motivo: workflow largo con muchas acciones sobre archivos; no hace falta gastar un especialista.

O:

CAMBIAR
Kimi K3 — max

Motivo: contexto muy grande y síntesis estratégica real; DeepSeek no lo cubre.

O:

CAMBIAR
GPT-5.6 Sol — high

Motivo: decisión de alto impacto donde el coste de un error justifica salir de OpenCode Go.

---

## Regla de parada

Después de recomendar el modelo, detenerse.

No leer archivos.

No ejecutar la tarea.

No cambiar configuración.

No iniciar otro workflow.
