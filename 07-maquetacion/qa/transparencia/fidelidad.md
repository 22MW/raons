disposition: fix

> **Vigente · 2026-12-16 · No sustituye a nada.** Revisión de fidelidad independiente de Transparència (T7 del plan sin parar), skill `revisar-fidelidad-visual`, sesión nueva sin historial del constructor. Solo lectura: sin servidor ni capturas nuevas. Objetivo: [transparencia.html](../../transparencia.html) con [framework.css](../../../06-framework/framework.css) y [framework.js](../../../06-framework/assets/js/framework.js). Alcance del veredicto: los seis estados del Figma (`658:4492`, `658:2989`, `658:3592`, `686:9993`, `715:946`, `682:8229`) más 1024 y 320 plegados.

Originales leídos enteros: `vendor/design-skills/impeccable/skill/agents/impeccable-finish-reviewer.md`, `vendor/design-skills/impeccable/.opencode/skills/impeccable/reference/craft-floor.md` y la frontera `sistema-lmb/documentos/operativa/diseno-upstream.md`. Método: recortes lado a lado Figma / maqueta a escala real o 0,55–0,75 (scratchpad, no guardados) y muestreo de píxeles. Sin leer: `DESIGN.md`, `direccion-arte.md`, brief y wireframe enteros (el Figma manda por D09 y la comparación es directa contra él); `textos-completos` (no se ha cotejado el texto palabra a palabra); [transparencia-sin-js-390.jpg](transparencia-sin-js-390.jpg) solo en su arranque. Comp-diff, build state y spec: `no_aplica` (code-led).

## persistence

- **pass**, con una salvedad de evidencia. Las nueve capturas existen, a los anchos que dicen, completas desde la cabecera hasta el pie, sin zonas negras ni imágenes sin cargar; altos coherentes con los del Figma (plegado 1440: 3525 frente a 3527; todo abierto 1440: 15076 frente a 15201; móvil todo abierto 15278 frente a 15524).
- **Salvedad · estado del índice en las capturas de página completa:** [transparencia-plegat-1440.jpg](transparencia-plegat-1440.jpg) marca «Memòries», [transparencia-obert-1440.jpg](transparencia-obert-1440.jpg) «Qui en forma part» y [transparencia-1024.jpg](transparencia-1024.jpg) «Memòries», arriba del todo; el Figma (`658:4492`, `658:3592`) marca el primero. El JS (módulo 7, `rootMargin: -60%`) lo explica: la captura agranda la ventana a todo el alto y el «40 % superior» llega hasta los apartados; en una ventana real de 900 el primero queda marcado (`marcar(0)`). Es un artefacto de captura, no un fallo, pero **el estado inicial del índice no está visto en imagen** (fix 4).
- Fuentes LMB presentes: [transparencia.md](../../transparencia.md), [informe.md](informe.md) con JSON del detector, F65–F77 en [framework-ui.md](../../../06-framework/framework-ui.md) §10, A39–A42 en `temp/decisiones-pendientes.md`.

## fidelity

Inventario propio del Figma antes de leer documentos: cabecera con logo y dos pastillas (Transparència marcada); índice lateral con el actual en amarillo; título a dos líneas, entradilla, etiqueta «Origen i història», texto a dos columnas y línea de tiempo con puntos ocres; apartados a todo el ancho con fondos alternos (papel / superficie), título ocre, entradilla gris y círculo +/− ocre; Memòries siempre abierto sobre oscuro con cuatro tarjetas amarillas de año y pastilla del CV; pie oscuro. Abiertos: filas con dibujo, filas año + viñetas, foto de grupo, subapartados con +/−, filas de personas, listas numeradas, tabla de Subvencions, documentos con pastilla PDF ocre.

| Elemento | Estado | Prueba / cita |
| --- | --- | --- |
| **GROUND** | match | Píxeles iguales en ambos lados: cabecera y banda superficie `247,245,233`; banda papel `255,253,248` / `254,253,248`; Memòries y pie `42,39,30` / `41,38,29` |
| **TYPE** | match | Inter en todos los niveles, mismos pesos y escalones. Detalle: la maqueta dibuja «l·l» como el signo catalán unido (`ŀl`: «coŀlaboren», «coŀlectiu») por `lang="ca"`; el Figma lo pinta suelto. Tipográficamente correcto, sin cita (ver fix 6) |
| **MATERIAL** | contradicted (parcial) | Los dibujos de los seis eixos se ven dentro de **cuadrados blancos** sobre la banda superficie de Metodologia ([transparencia-obert-1440.jpg](transparencia-obert-1440.jpg) y [transparencia-apartats-oberts-1440.jpg](transparencia-apartats-oberts-1440.jpg), y≈1960–2900, x≈350–475); en el Figma el dibujo queda sobre el fondo. Causa: `04-…` a `09-….png` son RGB con fondo blanco (`01-missio.png` es RGBA y no lo tiene). Foto del equipo y tarjetas: match |
| Cabecera y navegación | match | Pastilla «Transparència» marcada; A42 · Estado «página actual» pendiente |
| Índice lateral desktop | adaptation | Lista y orden de `658:3592` (8 etiquetas, sin el «Fonaments» repetido de `658:4492`): cita A06 y Prompt §5.3 |
| Primer pantallazo (título, entradilla, Origen, línea de tiempo) | match | Recorte 0–900 a 1440: mismas posiciones ±4 px. Eyebrow «Origen i història»: excepción D09 (es del Figma y campo editable) |
| Orden de apartados | adaptation | `658:4492` pone Metodologia antes que Fonaments; se sigue `658:3592` y `686:9993` (Prompt §5.3, campo `ordre`) |
| Franja blanca bajo la cabecera | adaptation pendiente | A39 · Franja blanca bajo la cabecera (como F06) |
| Apartado plegado (título, entradilla, +) | match / adaptation | Alto 224 igual. Ancho de entradilla a 804: F69 |
| Memòries (fondo, título, tarjetas, CV) | match / adaptation | Desktop: año y tarjeta igual; la etiqueta «Memòria» sale más pequeña (≈67 px de ancho frente a ≈78 en el Figma, [transparencia-plegat-1440.jpg](transparencia-plegat-1440.jpg) y≈1660): sin fila F (fix 3). Móvil: F75 |
| Filas con dibujo (Fonaments, Metodologia) | match en composición; ver MATERIAL | Columnas 124 / nombre ocre / texto, divisores |
| Premis (año + viñetas) | match | Viñetas solo desktop, como el Figma |
| Equip: foto, subapartados, personas | match / adaptation | Etiqueta «.» de relleno vacía (documentado). Col·laboradores algo más aireado (+≈80 px acumulados): dentro de F73 / tokens de fila |
| Organització, Consell Rector, listas numeradas | match | |
| Finances | match | |
| **Subvencions: tabla** | contradicted | La cabecera de la tabla (ANY · ADMINISTRACIÓ…) queda **pegada** a la entradilla: ≈14 px frente a ≈40 en el Figma (1440, y≈13400 de [transparencia-obert-1440.jpg](transparencia-obert-1440.jpg)); en móvil el divisor también queda pegado (≈10 frente a ≈32, [transparencia-obert-390.jpg](transparencia-obert-390.jpg) y≈12700). Ninguna fila F lo cubre. Número de filas: A41 · Filas de Subvencions, pendiente |
| Documentació (grupos, PDF, descarga) | match | Pastilla ocre: P1 de contraste ya abierto en el contrato |
| Acordeón +/− y estados plegado / abierto / sin JS | match | Coinciden con los tres estados desktop y los dos móviles |
| Índice flotante móvil (`682:8229`) | match / adaptation pendiente | Chips iguales; botón amarillo sin icono: A40 · Icono del botón del índice flotante |
| Fondos en móvil (todos en papel con línea) | adaptation | Como `715:946` y `686:9993` |
| Títulos y tiempos en móvil | adaptation | F65–F77 (título 40, años 28, tarjeta 94…) |
| Pie | match | Componente compartido; mismo que Home (control sin cambios) |
| Añadido sin aprobación | ninguno | |

## ceiling

Sin QUALITY BAR propia: el listón es el Figma de la agencia (D09). Con eso, **reached** salvo el material de los dibujos de los eixos, que en el Figma son tinta sobre papel y aquí parecen pegatinas blancas: es el único recurso firma del bloque abierto que pierde calidad.

## material_fixes

1. **produce: dibujos `04-eix-…png` a `09-eix-…DUPLICADO.png` con fondo transparente** (como `01-missio.png`), o una variante del framework que los funda con el fondo (`mix-blend-mode: multiply`, ya usado en `.logotip > img`), con OK de Misha si es pieza nueva. Prueba: [transparencia-obert-1440.jpg](transparencia-obert-1440.jpg), Metodologia, cuadrados blancos de 124 × 124 sobre `247,245,233`; Figma `658:3592` sin ellos. (Fidelidad · MATERIAL)
2. **Aire entre la entradilla de Subvencions y la tabla:** ≈40 en desktop y ≈32 en móvil como el Figma, con el token de espacio de la tabla o del subapartado (añadir fila F si no hay valor exacto). Prueba: 1440 y≈13400, 390 y≈12700; Figma `658:3592` y `715:946`. (Fidelidad · geometría)
3. **Etiqueta «Memòria» de la tarjeta de año en desktop** al tamaño del Figma (≈16; hoy `.t-cos` sin `@d`), o fila F que lo justifique. Prueba: [transparencia-plegat-1440.jpg](transparencia-plegat-1440.jpg) y≈1660, ancho de la palabra ≈67 frente a ≈78. (Fidelidad · escala)
4. **Evidencia del índice arriba:** recapturar a 1440 y 1024 el primer pantallazo con ventana real de 900 (no página completa) para ver «Fonaments» marcado como en `658:4492`. No es cambio de código; cierra la salvedad de persistence.
5. Ninguno más de fidelidad. Lo pendiente (A39 · Franja blanca bajo la cabecera, A40 · Icono del botón del índice flotante, A41 · Filas de Subvencions, A42 · Estado «página actual», F69 · Ancho de la entradilla) es decisión de Misha, no fallo de ejecución.
6. **Pregunta, no fallo:** «l·l» se ve unido (`ŀl`) por `lang="ca"` y la fuente; el Figma lo pinta suelto. Decidir si se deja (correcto en catalán) o se desactiva el rasgo para calcar el Figma, y apuntarlo como decisión.

## keep

Fondos exactos (papel, superficie, oscuro), el ritmo de apartados de 224 plegados con alternancia de bandas, la línea de tiempo y las tarjetas amarillas: no tocar nada de eso al corregir; los arreglos son de un activo, un espacio y una etiqueta.
