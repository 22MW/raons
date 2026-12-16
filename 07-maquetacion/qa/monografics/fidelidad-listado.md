disposition: fix

> **Vigente · 2026-12-16 · No sustituye a nada.** Revisión de fidelidad independiente de **Monogràfics · listado** (`/monografics/`), plan sin parar T7. Skill `revisar-fidelidad-visual` con los originales `impeccable-finish-reviewer.md` y `craft-floor.md` leídos enteros, y la frontera [diseno-upstream.md](../../../sistema-lmb/documentos/operativa/diseno-upstream.md). Sesión nueva, solo lectura, sin servidor ni capturas nuevas. Alcance del veredicto: solo el listado, a 1440 y 390. `fix` no es aprobación humana ni permiso de publicar.

Entradas no usadas o no aplicables: comp-diff, `state.json`, `spec.json` y PRODUCT.md no aplican (ruta code-led; el Figma es la referencia aprobada y se compara a mano). No revisados: hover, foco y menú móvil abierto (no están en las capturas); el detector no se vuelve a ejecutar (sus JSON están en esta carpeta). Recortes de trabajo de esta revisión en el scratchpad de la sesión, no guardados.

**Evidencia (check 0):** válida. [Figma 1440](../../../00-proyecto/raons-figma-ia/capturas/desktop/desktop-v2-06-monografics-feed-658-5245.jpg) (1440 × 2638) y [Figma 390](../../../00-proyecto/raons-figma-ia/capturas/mobile/mobile-06-monografics-feed-715-1597.jpg) (390 × 3400); [maqueta 1440](monografics-1440.jpg) (1440 × 2646) y [maqueta 390](monografics-390.jpg) (390 × 3484). Página completa, arriba visible, seis fotos cargadas, sin zonas negras ni parciales.

## persistence

pass. [DESIGN.md](../../../05-diseno/DESIGN.md) v3 validado, [direccion-arte.md](../../../05-diseno/direccion-arte.md) validada, brief derivado [monografics.md](../../../05-diseno/contexto-visual/monografics.md) con fuentes y versión, wireframe «Monogràfics» en [wireframes.md](../../../03-arquitectura/wireframes.md), documento [monografics.md](../../monografics.md) con modo (EXPERIENCE), primer viewport y secuencia, QA en [informe.md](informe.md). Sin ronda de comps (D09 · Figma cerrado): no es hallazgo.

## fidelity

Medidas tomadas sobre las capturas (píxeles de la captura; color muestreado en ambos lados).

| Elemento | Estado | Prueba / cita |
| --- | --- | --- |
| Topología: nav amarilla → cabecera amarilla → 6 filas → pie | match | Misma secuencia y orden de monogràfics a 1440 y 390 |
| Primer viewport desktop: etiqueta a la izquierda (x 48), presentación en Títol (x 397) | match | Recorte 0–560: misma posición, mismo corte de líneas (5 líneas) |
| Filas desktop: foto 300 × 200 + título + texto + flecha 44 | match | Primera foto en y 578 y última en y 2057 en ambas; pie empieza en y 2313 en ambas |
| Corte del texto de la fila 1 desktop | adaptation | Figma corta antes de «habitatge» y la fila 2 llega más lejos con el mismo ancho: corte forzado de la agencia. Maqueta sin cortes forzados (F13 · Sin cortes forzados) |
| Nav desktop: «raons / monogràfics» | adaptation | Separación tras la barra menor que en el Figma: F42 · Logo → «/ monogràfics» |
| Nav desktop: margen lateral | contradicted (menor, sin cita) | Figma: contenido de la nav de x 48 a x 1391; maqueta: x 52 a x 1387 (4 px más hacia dentro a cada lado). La maqueta usa la nav común (en la Home, Figma y maqueta acaban los dos en x 1387); el Figma de Monogràfics la dibuja a 48. Ninguna fila de §10 lo cita |
| Presentación móvil | adaptation | 26/32 → Títol 28: F43; una línea más y cabecera 40 px más alta (F44) |
| Nav móvil «/ monogràfics» | adaptation | 17 → Entradeta 18: F41 |
| Títulos de las tarjetas móviles («Habitar en comú»…) | contradicted (menor, sin cita) | «Habitar en comú» mide 200 px de ancho en el Figma y 214 en la maqueta (+7 %): unos 26 → 28 (Títol). La fila F43 cubre solo la presentación; el documento nombra «26» en general, pero ninguna fila de §10 cita los títulos del listado |
| Tarjeta móvil: foto 350 × 210, texto, flecha, divisor | match | Misma foto, mismo corte del texto, divisor bajo cada tarjeta; cabecera → primera foto, 32 en ambas |
| Etiqueta «Una col·lecció editorial de Raons» oculta en móvil | match | No está en `715:1597` |
| Botones Transparència y Home (desktop), «Menú» (móvil) | match | Paquete §9 |
| Pie desktop | adaptation (sin fila en §10) | Mismo contenido y columnas; «raons.coop» 7 px más abajo y página 8 px más alta. El documento lo atribuye «al pie», sin fila F. Pie común |
| Pie móvil: «30» de la dirección pasa de línea | adaptation | F21 · Enlaces del pie en móvil (Cos 15), aceptado en la Home ([home.md](../../home.md)) |
| TYPE | contradicted (detalle) | Inter en ambos lados, mismo peso y escala. Pero la ele geminada se dibuja distinta: el Figma pinta «col·lectiva» con el punto volado separado y la maqueta la junta («ŀl», glifo catalán de Inter); en la etiqueta en mayúsculas «COL·LECCIÓ» el punto casi desaparece. Se ve en la línea 5 de la presentación (1440 y 390), en el texto de «Habitar en comú» y en «Espais en disputa». La fuente HTML usa «·» normal y `lang="ca"`: el cambio viene del renderizado de la fuente, no del texto. Sin cita en §10 |
| MATERIAL | match | Fotos reales del paquete, planas, sin sombras ni texturas; flecha SVG en círculo de 1 px |
| GROUND | match | Amarillo (255, 202, 8) y papel (247, 245, 233) iguales píxel a píxel en ambos lados; pie (42, 39, 30) frente a (41, 38, 29), sin deriva de temperatura |
| Añadido sin aprobación | ninguno visible | El `h1` oculto «Monogràfics» es solo para lectores de pantalla |

Floor (craft-floor «Refuse»): la etiqueta sobre la presentación es una eyebrow, pero la dibuja el Figma y D09 la exige; excepción justificada por decisión LMB ([diseno-upstream.md](../../../sistema-lmb/documentos/operativa/diseno-upstream.md), «Preferencias visuales»). Sin tarjetas con caja, sin sombras, sin numeración, sin glifos como iconos.

## ceiling

reached. La referencia de calidad es el Figma cerrado (D09) y no deja recursos propios sin usar: el listado no lleva movimiento ni ornamento en el diseño.

## material_fixes

1. TYPE · Ele geminada: diagnosticar por qué «l·l» sale como «ŀl» unido (glifo catalán de Inter con `lang="ca"` o versión del archivo de Inter) y decidir con Misha si se sigue el Figma (punto separado) o se cita como adaptación. Prueba: presentación línea 5 a 1440 (y ≈ 380–430) y etiqueta en x 48–290, y 170–190. Afecta a todas las páginas (regla 5: avisar antes de tocarlo).
2. Títulos de las tarjetas del listado en móvil: 26 en el Figma frente a 28 (Títol) en la maqueta. Añadir la fila a §10 de [framework-ui.md](../../../06-framework/framework-ui.md) si es el estilo más cercano decidido, o corregir. Prueba: «Habitar en comú» a 390, 200 frente a 214 px de ancho.
3. Margen lateral de la nav desktop: el Figma de Monogràfics lo dibuja a 48 y la maqueta usa el de la nav común (52 y 53). Citar como adaptación de pieza común o seguir el Figma. Prueba: recorte 0–90 a 1440, contenido de x 48–1391 frente a x 52–1387.
4. Pie desktop: «raons.coop» 7 px más abajo (página de 2646 frente a 2638). Citarlo en §10 o corregirlo en el pie común. Prueba: últimos 360 px a 1440.

## keep

La cabecera y las filas desktop, iguales al Figma en posición y ritmo (fotos en y 578 y 2057, pie en y 2313), con los colores exactos del amarillo y el papel: no tocar al corregir.
