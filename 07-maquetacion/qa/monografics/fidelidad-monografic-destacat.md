disposition: fix

> **Vigente · 2026-12-16 · No sustituye a nada.** Revisión de fidelidad independiente (T7 del plan sin parar), skill `revisar-fidelidad-visual`, sesión nueva sin historial del constructor. Objetivo: [monografic-destacat.html](../../monografic-destacat.html) con [framework.css](../../../06-framework/framework.css). Contrato: [DESIGN.md](../../../05-diseno/DESIGN.md) v3. Alcance del veredicto: esta plantilla a 1440 y 390 (con 1024 y 320 como comprobación de reflujo). `fix` no es aprobación humana ni publicación.

Entradas no leídas: `05-diseno/direccion-arte.md`, el brief [contexto-visual/monografics.md](../../../05-diseno/contexto-visual/monografics.md) y la sección «Monogràfic» de [wireframes.md](../../../03-arquitectura/wireframes.md) no se abrieron enteros (manda el Figma, D09 · Nada se añade al diseño; la topología se contrastó contra las capturas del Figma). Comp-diff, build state y spec: no_aplica (code-led, LMB).

**Evidencia usada:** Figma `capturas/desktop/desktop-v2-07-monografic-amb-destacat-plantilla-658-5579.jpg` (1440 × 3743) y `capturas/mobile/mobile-07-monografic-amb-destacat-plantilla-715-1680.jpg` (390 × 3846); maqueta [1440](monografic-destacat-1440.jpg) (1440 × 3747), [1024](monografic-destacat-1024.jpg), [390](monografic-destacat-390.jpg) (390 × 3759), [320](monografic-destacat-320.jpg). Las cuatro capturas son válidas: página completa, arriba del documento visible, sin zonas negras, imágenes cargadas. Comparación por tramos lado a lado y medidas de píxel (extensión de tinta y color de fondo) con script de lectura sobre las imágenes.

## persistence

pass. Fuentes LMB presentes: DESIGN v3 validado, decisiones confirmadas, framework con §10 de medidas fuera de escala (F15–F77), documento de plantilla [monografics.md](../../monografics.md), informe de QA [informe.md](informe.md) con JSON del detector. Comp, state y diff de Impeccable: no_aplica en code-led.

## fidelity

| Elemento | Estado | Prueba |
| --- | --- | --- |
| Navegación amarilla: logo con cubos en tinta, «/ monogràfics», Transparència y Home en contorno | match (salvo margen, ver fila siguiente) | 1440, y 0–75 |
| Margen lateral de la navegación en desktop | adaptation sin citar | Figma: logo desde x 48 y pills hasta 1391; maqueta: 52 y 1387 (`--marge-nav` 52, el de la Home). Mismo desvío en el listado (658:5245). No figura en §10 |
| Hueco logo → «/ monogràfics» | adaptation citada (F42) | Figma 235, maqueta 239 |
| Cabecera: título Portada, subtítulo Subtítol, foto cortada por el amarillo | match | 1440: H1 402–931 frente a 403–930, corte del amarillo a ~736 en ambos |
| H1 en móvil | adaptation sin citar | Figma: «Habitar en comú» 23–292 de ancho (≈ 36 px); maqueta: 24–322 (Portada 40). DESIGN §3 anota «H1 de página: 36» y §10 recoge los casos hermanos (F34, F54, F70), pero no este |
| Subtítulo móvil 17 → Entradeta 18 | adaptation citada (F45) | 390 |
| «Sobre aquest monogràfic» (etiqueta lateral + texto) | match en desktop; adaptation citada en móvil (F46, F47) | 1440 tramo 2; 390 tramo 1 |
| Bloque destacado oscuro: etiqueta lateral, «Monogràfic de l’any» ocre, título amarillo, entradilla clara, botón amarillo + círculo, foto a la derecha | match | 1440 tramo 2, mismas posiciones ±4 px |
| Encuadre de la foto del destacado en móvil | contradicted (menor) | Figma: caja 350 × 260 con la foto ampliada (cabezas grandes, sin la tercera niña); maqueta: misma caja con la foto entera en `cover` centrado (aparece la tercera niña a la derecha). En desktop el encuadre difiere poco (Figma algo más arriba) |
| Espacios del destacado en móvil | adaptation citada (F48) | 390 |
| Continguts: 6 filas en 2 columnas, miniatura 150 con flecha amarilla, tipo ocre, título, autoría, divisor ocre | match en desktop | 1440 tramo 3, posiciones iguales ±4 px |
| Continguts en móvil: títulos 24/31 → 22/26 | adaptation citada (F49); la página queda 87 px más baja | 390 tramo 2 |
| Recursos per continuar: título, descripción, pastilla de formato + descarga, ↗ para URL, divisores | match | 1440 tramo 3–4; 390 tramo 3 (F50–F52 citadas) |
| Anterior · siguiente en banda amarilla (centrado desktop, en dos líneas en móvil) | match | 1440 tramo 4; 390 tramo 3 |
| Pie | match en desktop; en móvil, «30» de la dirección cae solo en una línea y la segunda columna empieza en x 205 (Figma 233) | Igual en la Home de control ([home-control-390](home-control-390.jpg)): componente compartido, consecuencia de F21 · Enlaces del pie en móvil. Fuera del alcance de esta plantilla |
| TYPE | match | Inter 400 en toda la página, mismos pesos, anchos y tracking que el Figma; ningún tipo de otro carácter |
| MATERIAL | match | Fotos reales del paquete, iconos del sprite propio en trazo uniforme, sin sombras ni efectos de material imitado |
| GROUND | match | Píxeles muestreados en las mismas zonas: amarillo (255, 202, 8) en ambos; papel (247, 245, 233) en ambos; oscuro (42, 39, 30) Figma frente a (41, 38, 29) maqueta, diferencia de compresión |
| Añadido sin aprobación | ninguno | Mismo inventario de elementos y mismo orden en las dos anchuras |

## ceiling

reached. Los recursos propios del mundo aprobado están todos: cabecera teñida con el color de edición que corta la foto, cuaderno etiqueta-izquierda/bloque-derecha, bloque oscuro como única inversión, flechas en círculo y pastillas de formato. Sin motion aprobado para esta plantilla, no se echa en falta. Floor: las etiquetas en mayúsculas sobre los bloques y «Monogràfic de l’any» son elementos dibujados en el Figma (D09), no eyebrows añadidos; no hay gradientes, sombras duras, cajas anidadas, glifos como iconos ni bordes laterales de color.

## material_fixes

1. H1 en móvil (390, cabecera, y 105–135): el Figma da ≈ 36 px y la maqueta usa Portada 40 sin fila en §10. O se lleva a 36 (DESIGN ya nombra «H1 de página: 36») o se añade una fila F a [framework-ui.md](../../../06-framework/framework-ui.md) §10 junto a F34/F54/F70 para que Misha lo decida. Hoy es una desviación sin citar (D09).
2. Encuadre de la foto del destacado en móvil (390, bloque oscuro, y ≈ 898–1158): el Figma la muestra ampliada y encuadrada sobre las dos niñas; la maqueta la enseña entera. Si el encuadre es de la agencia, hace falta un recorte de la imagen (produce: foto del destacado recortada como el Figma) o un punto focal editable en el framework; si no, apuntarlo como diferencia aceptada en §10.
3. Margen lateral de la navegación en Monogràfics (1440, y 25–70): Figma 48 (logo en x 48, pills hasta 1391), maqueta 52. Es la misma barra que en la Home (52 allí, que coincide con su Figma): añadir la diferencia a §10 o pedir a Misha cuál vale; no cambiar el componente sin su OK, porque lo usan todas las plantillas.

## keep

La cabecera teñida que corta la foto, el cuaderno con etiqueta a la izquierda y la geometría de Continguts y Recursos en desktop, que hoy coinciden con el Figma a pocos píxeles: los ajustes de arriba no deben tocar ese ritmo ni el componente de pie y navegación compartido con la Home.
