disposition: fix

> **Vigente · 2026-12-16 · No sustituye a nada.** Revisión de fidelidad independiente de la Memòria anual 2025 (T7 · Revisión de fidelidad, plan sin parar). Skill `revisar-fidelidad-visual`, sesión nueva sin historial del constructor. Solo lectura: no se ha tocado la maqueta, el CSS ni el JS.
>
> **Alcance del veredicto:** [memoria.html](../../memoria.html) con `DESIGN.md` `contract_version: 3`, contra el Figma [658:4886 (1440)](../../../00-proyecto/raons-figma-ia/capturas/desktop/desktop-v2-04-memoria-2025-658-4886.jpg) y [715:1786 (390)](../../../00-proyecto/raons-figma-ia/capturas/mobile/mobile-04-memoria-2025-715-1786.jpg). `ship` o `fix` aquí no es aprobación humana ni permiso de publicar.
>
> **Originales leídos enteros:** `vendor/design-skills/impeccable/skill/agents/impeccable-finish-reviewer.md`, `vendor/design-skills/impeccable/.opencode/skills/impeccable/reference/craft-floor.md`, `sistema-lmb/documentos/operativa/diseno-upstream.md`.
>
> **Entradas que no aplican (code-led, no son hallazgo):** comp aprobado, `state.json`, `spec.json` y diff de Impeccable; `PRODUCT.md` (se mapea al brief derivado). Autoridad visual: las capturas del Figma (D09 · nada se añade al diseño).
>
> **No leído:** `direccion-arte.md` y `DESIGN.md` completos (solo cabecera y versión; el brief derivado cita sus secciones), los JSON del detector (se usa su resumen en [informe.md](informe.md)), `wireframes.md` más allá de localizar la sección.

## Evidencia (comprobación 0)

Válida. Siete capturas a página completa, del ancho que dicen, con cabecera visible, imágenes cargadas y sin zonas negras: [1440](memoria-1440.jpg) (1440 × 5827), [1024](memoria-1024.jpg), [390](memoria-390.jpg) (390 × 6249), [320](memoria-320.jpg), [sin JS 390](memoria-sin-js-390.jpg). Figma: 1440 × 5806 y 390 × 6268. Método: comparación lado a lado por franjas a escala y recortes 1:1 en móvil; color de fondo muestreado en píxeles en ambos lados.

## persistence

Pasa. Existen y están enlazadas las fuentes LMB: [DESIGN.md](../../../05-diseno/DESIGN.md) v3, [direccion-arte.md](../../../05-diseno/direccion-arte.md), brief derivado [memoria.md](../../../05-diseno/contexto-visual/memoria.md), [wireframes.md](../../../03-arquitectura/wireframes.md) «Memòria anual», documento [memoria.md](../../memoria.md), QA [informe.md](informe.md) y la tabla de medidas fuera de escala [framework-ui.md](../../../06-framework/framework-ui.md) §10.

## fidelity

Inventario propio del Figma, antes de leer el contrato: nav en superficie → foto del equipo a sangre → barra «Totes les memòries» · «PDF» → etiqueta, título y bienvenida centrados → 8 datos con donut o barras en 4 × 2 (móvil 2 columnas) → bloque A oscuro con imagen a la derecha → bloque B en superficie con imagen a la derecha → «Projectes destacats de l'any» con 3 tarjetas y flecha amarilla → Fites con imagen a la izquierda y lista 01–04 → anterior · siguiente → Gràcies centrado → pie oscuro con «raons.coop».

| Elemento | Estado | Prueba y motivo |
| --- | --- | --- |
| Topología y orden de lectura | match | Mismo orden en 1440 y 390; altos 5827 / 5806 y 6249 / 6268 |
| Nav, foto de cabecera y barra | match | Franja 0–1000 de 1440 superpone al píxel; foto blanda (F64 · Foto de cabecera de la Memòria, ya registrada) |
| Bienvenida 1440 | match | Mismos cortes de línea en título y texto |
| Título de bienvenida en móvil | adaptation | F54 · Título de la bienvenida de la Memòria en móvil (36/41 → Portada 40/43); mismos cortes |
| Texto de bienvenida en móvil | adaptation sin cita | Figma ≈ 17 px con ≈ 24 de interlineado, 7 líneas; maqueta Entradeta 18/26, 8 líneas (+≈ 30 px). Ninguna fila de §10 lo cubre (F17 y F36 son el mismo caso en otras plantillas). Ver fix 2 |
| 8 datos: donuts, barras, cifras y textos | match | Formas y colores iguales a los del Figma en 1440 y 390; fila de datos −9 px (informe); barra de Pressupost al 98 % (A38 · Gráficos y color de datos, pendiente, no es fallo) |
| Bloques A y B | match / adaptation | 1440 al píxel. Móvil: títulos en Títol 28 (F55 · Títulos de los bloques A, B y Fites), imagen → etiqueta 16 (F58) |
| Projectes destacats | match / adaptation | Tres tarjetas, flecha amarilla, textos iguales; +22 px arriba (F57 · Aire de «Projectes destacats»); título móvil F56 |
| Fites | match / adaptation | 1440 al píxel; móvil títulos de fita en Entradeta 18/26 (F59), por eso «02. Formació…» ocupa una línea donde el Figma usa dos |
| Anterior · siguiente | match | Mismo dibujo y mismo salto a dos filas en 390; «Memoria» sin acento (A36, pendiente) |
| Gràcies | match | Mismos cortes en 1440 y 390 (F62 en móvil) |
| Pie 1440 | match | Columnas en la misma x (≈ 614) |
| Pie móvil: rejilla de enlaces | contradicted | Figma: columna izquierda ≈ 193 px y segunda columna en x ≈ 233; «Carrer de la Concòrdia 30» en una línea. Maqueta: dos columnas iguales (`.peu__enllacos`, `repeat(2, minmax(0, 1fr))`), segunda en x ≈ 205 y «30» solo en otra línea ([390](memoria-390.jpg), pie; también [320](memoria-320.jpg) y [sin JS](memoria-sin-js-390.jpg)). El tamaño 15 frente a 14 es F21; el reparto de columnas no está en §10. Ver fix 1 |
| Título de bienvenida a 1024 y 320 | adaptation (fuera del Figma) | El Figma no dibuja esos anchos; la última línea queda en «gent» sola ([1024](memoria-1024.jpg) y [320](memoria-320.jpg), arriba). Ver fix 3 |
| TYPE | match | Inter 400 en display y cuerpo, mismo carácter, peso y apertura que el Figma; tamaños fuera de escala solo donde dice §10 |
| MATERIAL | match | Fotos reales del paquete; gráficos en SVG dibujados desde `data-grafic-valors` con la forma de los SVG de referencia del paquete; sin sombras, degradados ni falsa materialidad |
| GROUND | match | Muestreo de píxeles: papel 255,253,248 frente a 254,253,248; superficie 247,245,233 igual; oscuro 42,39,30 frente a 41,38,29. Sin deriva |
| Añadido sin aprobación | ninguno | Sin JS: cifras en texto (A20), comportamiento pedido, no añadido visual |

## ceiling

reached. La barra de calidad es el Figma cerrado (D09); a 1440 la maqueta lo reproduce casi al píxel y el recurso firma (gráficos en la paleta amarilla con la cifra dentro) está entero. No hay recursos del mundo aprobado sin usar.

**Floor (craft-floor «Refuse»):** las etiquetas sobre los títulos («Memòria anual 2025», «Monogràfic de l'any», etc.) y la numeración 01–04 son elementos del Figma y campos editables (D09); la frontera LMB subordina la prohibición del eyebrow a esa decisión, así que no son fallo. La numeración de fites informa del orden. Sin texto en degradado, sombras duras, bordes laterales de color ni iconos de glifo (sprite propio). El contraste del ocre en etiquetas de 12 px (3,0–3,3:1) sigue abierto en el contrato, no es de esta plantilla.

## material_fixes

1. **Pie móvil, reparto de columnas** (fidelidad, contradicted): a 390 y 320 la rejilla de enlaces debe repartir como el Figma (izquierda ≈ 193, segunda columna en x ≈ 233 a 390) para que «Carrer de la Concòrdia 30» quepa en una línea; hoy «30» queda solo. Prueba: [memoria-390.jpg](memoria-390.jpg), pie, columna izquierda. **Es el pie común:** afecta a todas las plantillas; mirar dónde se usa antes de tocarlo (regla 5) y, si hace falta una variable nueva, con OK.
2. **Texto de bienvenida en móvil sin fila en §10** (adaptación sin cita): Figma ≈ 17/24 en 7 líneas, maqueta Entradeta 18/26 en 8. Basta con añadir la fila a [framework-ui.md](../../../06-framework/framework-ui.md) §10 (como F17 y F36) para que Misha decida «vale el estilo» o «estilo nuevo»; no exige cambio visual. Prueba: [memoria-390.jpg](memoria-390.jpg), y ≈ 460–640.
3. **Título de bienvenida con una palabra sola en la última línea a 1024 y 320** (calidad, fuera del Figma): «gent» sola. Si se acepta, equilibrar las líneas de los títulos centrados desde el framework (no es un corte forzado, F13); necesita OK por ser cambio del framework. Prueba: [memoria-1024.jpg](memoria-1024.jpg) y ≈ 440–520; [memoria-320.jpg](memoria-320.jpg) y ≈ 410–520.

## keep

La versión de 1440 tal cual (casi al píxel con el Figma) y los gráficos dibujados desde los datos con los colores de la marca y la cifra siempre en texto.

## Separación: ejecución frente a decisiones aprobadas

- **Calidad de ejecución:** fixes 1 y 3.
- **Documentación de una adaptación:** fix 2.
- **No son fallo (decisiones o pendientes ya registrados):** F54–F64 de §10; A33 · Formato de `valors`, A34 · Texto de las tarjetas de proyecto, A35 · Contador del visor, A36 · «Memoria» sin acento, A37 · Barra sticky a 320, A38 · Gráficos y color de datos (barra de Pressupost al 98 % y color del texto de datos); contraste del ocre en etiquetas (contrato).
