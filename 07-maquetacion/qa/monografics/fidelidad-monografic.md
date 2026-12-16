disposition: fix

> **Vigente · 2026-12-16 · No sustituye a nada.** Revisión de fidelidad independiente (T7 del plan sin parar) de **Monogràfic · plantilla sin destacado** (`/monografics/[nom]/`), skill `revisar-fidelidad-visual`. Revisor: Desarrollador en sesión nueva, sin el hilo del constructor. Solo lectura. Alcance del veredicto: [monografic.html](../../monografic.html) a 1440 y 390, contra `658:5387` (desktop) y el móvil derivado de `715:1680`. `ship` o `fix` no es aprobación humana ni permiso de publicar.

**Entradas sin leer o que no existen:** comp/state/spec/diff de Impeccable no aplican (ruta code-led, [diseno-upstream.md](../../../sistema-lmb/documentos/operativa/diseno-upstream.md)). No hay captura Figma móvil de esta variante (se revisa la derivación). No se leyó el CSS completo: solo los puntos citados.

**Método:** primero las imágenes (Figma y maqueta, enteras y por recortes lado a lado a tamaño real), después el contrato. Colores muestreados en píxel en ambos lados. Capturas usadas: [monografic-1440.jpg](monografic-1440.jpg) (1440 × 2987) y [monografic-390.jpg](monografic-390.jpg) (390 × 3120), frente a [desktop-v2-07-monografic-plantilla-658-5387.jpg](../../../00-proyecto/raons-figma-ia/capturas/desktop/desktop-v2-07-monografic-plantilla-658-5387.jpg) (1440 × 2983) y [mobile-07-monografic-amb-destacat-plantilla-715-1680.jpg](../../../00-proyecto/raons-figma-ia/capturas/mobile/mobile-07-monografic-amb-destacat-plantilla-715-1680.jpg) (390 × 3846).

**Check 0 · Evidencia:** válida. Las dos capturas son de página completa, con la parte de arriba a la vista, sin zonas negras, todas las fotos cargadas y en el estado que dicen (sin destacado). No hace falta recapturar.

## persistence

Pasa. Fuentes LMB presentes y enlazadas: [DESIGN.md](../../../05-diseno/DESIGN.md) v3 validado, [direccion-arte.md](../../../05-diseno/direccion-arte.md), brief [contexto-visual/monografics.md](../../../05-diseno/contexto-visual/monografics.md), [wireframes.md](../../../03-arquitectura/wireframes.md) «Monogràfic», documento [monografics.md](../../monografics.md) con modo READ e intención de superficie, [framework-ui.md](../../../06-framework/framework-ui.md) §10 y [informe de QA](informe.md) con JSON del detector. Sin PRODUCT.md ni state.json: no aplican en LMB code-led. Maqueta con 0 `style=`.

## fidelity

Inventario propio del Figma desktop `658:5387`: nav amarilla con logo, «/ monogràfics» y dos botones de contorno; título grande, subtítulo a dos líneas; foto 996 × 560 cortada por el amarillo a 352; cuaderno con etiqueta lateral en mayúsculas y bloques a la derecha («Sobre aquest monogràfic» en texto grande, Continguts en 2 columnas de 3 filas con divisor ocre, miniatura con flecha amarilla, tipo en ocre, título, autoría; Recursos en filas con pastilla de formato y círculo de descarga o ↗); franja amarilla con anterior · siguiente (círculo + pastilla oscura con texto amarillo); pie oscuro con contacto, cuatro columnas y «raons.coop» en amarillo.

| Elemento | Estado | Prueba / cita |
| --- | --- | --- |
| Topología y orden de lectura (desktop) | match | Mismas bandas y mismo orden; alto 2987 frente a 2983 |
| Navegación amarilla con «/ monogràfics» | adaptation | F42 · Logo → «/ monogràfics» (un espacio en vez de dos; el texto queda ~16 px más a la izquierda). Botones ~4 px más a la izquierda que en el Figma, irrelevante |
| Cabecera: título, subtítulo, foto cortada a 352 de 560 (recurso firma) | match | Corte del amarillo en 351 de 560 en ambos |
| Sobre aquest monogràfic (desktop) | match | Mismo cuerpo, mismas cinco líneas y saltos |
| Continguts 2 × 3 con divisor, miniatura y flecha | match | Recorte lado a lado: mismos cortes de línea, misma flecha, mismas posiciones |
| Recursos con pastilla y círculo | match | PDF/PDF/↗/ZIP, mismos divisores |
| Anterior · siguiente: forma y texto | match | A17 · Anterior/siguiente en círculo |
| Anterior · siguiente: color de las pastillas | contradicted | Figma muestreado en el interior de la pastilla, desktop y móvil: ~#2a1f01 (marrón cálido). Maqueta: #29271d (`--bg-inverse`). El pie del Figma sí es #29271d (muestreado 42,39,30), así que la pastilla es otro color, no ruido de JPEG. No figura en §10 ni en pendientes |
| Pie (desktop) | match | Mismo reparto; diferencias de 2–3 px |
| TYPE | match | Inter en todo, como el Figma (D09). Escalas y pesos iguales en desktop |
| MATERIAL | match | Fotos reales del paquete, en cover (F11, F12); flechas e iconos del sprite propio. Sin imitación de material |
| GROUND | match | Amarillo 255,202,8 / papel 247,245,233 / pie 41,38,29 idénticos en píxel en Figma y maqueta, desktop y móvil |
| Móvil: título «Habitar en comú» | adaptation sin cita | Figma ~36 px (ancho de la palabra 275 frente a 306); maqueta Portada 40. DESIGN dice «H1 de página: 36» en móvil. Es el mismo criterio que F54 · Título de la bienvenida de la Memòria y F70 · Título de Transparència (36 → Portada 40), pero no hay fila para el monogràfic |
| Móvil: subtítulo | adaptation | F45 · Subtítulo del monogràfic en móvil (17 → Entradeta 18) |
| Móvil: texto de «Sobre» | adaptation | F46 · Texto de «Sobre aquest monogràfic» en móvil (20/28 → Subtítol 22); se ve, mismas 9 líneas |
| Móvil: títulos de Continguts | adaptation | F49 · Títulos de Continguts en móvil (24/31 → Subtítol 22/26); «La casa no acaba a la porta» pasa de 3 a 2 líneas |
| Móvil: recursos, pastilla, flecha | adaptation | F50 · Títulos de Recursos, F52 · Relleno de la pastilla, F53 · Flecha sobre la miniatura |
| Móvil: derivación sin destacado | adaptation | Documentada en [monografics.md](../../monografics.md) §3: se quita la banda oscura de `715:1680` y entre «Sobre» y Continguts quedan 72. En la captura el salto se lee como uno más del cuaderno, sin hueco ni doble espacio. Razonable; no hay Figma que la contradiga |
| Móvil: pie, columna derecha y dirección | contradicted (pieza común) | Figma: segunda columna en x 233 y «Carrer de la Concòrdia 30» en una línea. Maqueta: columna en x 205 y el «30» cae solo en otra línea. Igual en [home-control-390.jpg](home-control-390.jpg) frente al Figma de la Home: es del pie común, no de esta plantilla. F21 · Enlaces del pie en móvil (14 → 15) explica el tamaño, no el reparto de columnas. También el botón del email es ~18 px más estrecho (254 frente a 272) |
| Etiquetas laterales en mayúsculas | match | Son los títulos de bloque del Figma (D09); excepción justificada del floor |
| Contenido añadido sin aprobación | ninguno | Texto igual al paquete, con sus erratas (comprobado por el constructor por script; a la vista coincide) |

## ceiling

Alcanzado para lo que pide la dirección: cuaderno sobrio, color de edición a todo el ancho y el corte de la foto como único gesto. No queda ningún recurso del mundo aprobado sin usar; no hay motion aprobado (no aplica).

## material_fixes

1. **Color de las pastillas de anterior · siguiente** (fidelity, GROUND de un elemento): el Figma pinta ~#2a1f01 y la maqueta #29271d. Decisión para Misha: o se acepta el token oscuro único (y se apunta como fila F de §10), o se añade la variable al framework con su OK. Prueba: [monografic-1440.jpg](monografic-1440.jpg) y Figma desktop, pastillas en y ≈ 2530; móvil, y ≈ 3268 del Figma.
2. **Pie común en móvil: reparto de columnas** (fidelity, pieza común): segunda columna a x 233 como el Figma, para que «Carrer de la Concòrdia 30» quepa en una línea; botón del email a ~272. Afecta a todas las páginas (regla 5: mirar dónde se usa). Prueba: [monografic-390.jpg](monografic-390.jpg) y = 2780–2830 frente a Figma móvil y = 3530–3580.
3. **Título móvil sin fila en §10** (documentación de una adaptación): añadir a [framework-ui.md](../../../06-framework/framework-ui.md) §10 «Título del monogràfic en móvil · 36 · Portada 40», como F54 y F70, o pasarlo a 36 si se quiere seguir el «H1 de página: 36» de DESIGN. Prueba: [monografic-390.jpg](monografic-390.jpg) zona y = 95–140, ancho de «Habitar en comú» 306 frente a 275.

Fuera de fidelidad, sin cambio aquí: P1 · Ocre en etiquetas de 12 px en móvil (3,01:1) sigue abierto en el contrato, como dice el [informe](informe.md). A30 · «/ monogràfics» como enlace, A31 · Menú móvil en Monogràfics y A32 · Colores de edición son decisiones pendientes, no fallos.

## keep

El corte de la foto por el amarillo a todo el ancho (352 de 560 en desktop, la mitad en móvil) y la rejilla del cuaderno, que hoy coinciden con el Figma al píxel: no tocarlos al corregir el pie o las pastillas.
