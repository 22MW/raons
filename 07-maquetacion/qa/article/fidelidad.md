disposition: fix

> **Vigente · 2026-12-16 · No sustituye a nada.** Revisión de fidelidad visual independiente del Artículo (`/articles/[nom]/`, [article.html](../../article.html)), T7 del plan sin parar. Skill `revisar-fidelidad-visual`, revisor en sesión nueva, sin historial del constructor. Solo lectura: no se ha tocado la maqueta ni el framework; sin servidor ni capturas nuevas.

Entradas no leídas: `03-arquitectura/arquitectura-datos.md`, PROMPT y documentación de la agencia (solo citadas por el brief); `DESIGN.md` y `direccion-arte.md` no se releyeron enteros (la tesis llega por el brief derivado y el Figma manda, D09). Comp-diff, `state.json`, `spec.json` y `.impeccable/` no aplican (ruta code-led, frontera upstream).

**Evidencia usada (comprobación 0 superada):** Figma [desktop 1440 × 6836](../../../00-proyecto/raons-figma-ia/capturas/desktop/desktop-v2-05-article-658-5106.jpg) y [móvil 390 × 5900](../../../00-proyecto/raons-figma-ia/capturas/mobile/mobile-05-article-715-1472.jpg); maqueta [1440 × 6864](article-1440.jpg), [1024 × 6154](article-1024.jpg), [390 × 6047](article-390.jpg), [320 × 6524](article-320.jpg), [compartir sticky 1440 × 900](compartir-sticky-1440.jpg) y [foco 390 × 844](foco-390.png). Todas completas, con la cabecera del documento visible, imágenes cargadas y sin zonas negras. Comparación por franjas lado a lado (Figma | maqueta) a la misma escala, y muestreo de píxeles del fondo.

## persistence

Pasa. Fuentes LMB presentes: [DESIGN.md](../../../05-diseno/DESIGN.md) v3 validado, brief derivado [contexto-visual/article.md](../../../05-diseno/contexto-visual/article.md) con fuentes y versión, wireframe «Artículo» en [wireframes.md](../../../03-arquitectura/wireframes.md), documento de la plantilla [article.md](../../article.md) con modo READ e intención de superficie, y [informe de QA](informe.md) con detector y JSON. Comp-led (estado, spec, diff, aprobación de comps): no aplica en esta ruta.

## fidelity

Inventario propio de las capturas del Figma, antes de leer el contrato: nav (logo, Transparència, Monogràfics) sobre fondo superficie; columna izquierda «COMPARTIR» ocre con LinkedIn y Copiar enllaç en columna; título grande en tres líneas; fecha · autoría; entradilla grande; foto 996 × 560 con pie; cambio de fondo superficie → blanco bajo el pie de foto; cuerpo de un solo carril: párrafos, foto, etiqueta ocre, vídeo con botón de reproducción amarillo, foto, cita entre dos líneas, tres medios en fila, dos medios en fila, foto, título de sección ocre con etiqueta, lista numerada 01–05 con separadores; pie oscuro con contacto, cuatro grupos y «raons.coop» amarillo. Móvil: lo mismo en una columna, «Compartir» en fila arriba, foto de cabecera a sangre, medios de tres en carrusel, de dos apilados, fondo papel.

| Elemento | Estado | Prueba |
| --- | --- | --- |
| **TYPE** · Inter 400 en título, entradilla, cuerpo y cita | match | Mismo carácter, peso, ancho y cortes de línea en 1440 (título en 3 líneas, entradilla en 4, mismos cortes de párrafo) |
| **MATERIAL** · fotos reales con pie, sin texturas ni efectos | match | Mismas 5 fotos, mismos recortes centrados (F12); ningún material imitado |
| **GROUND** · superficie arriba, blanco en el cuerpo (desktop), papel (móvil), pie oscuro | match | Píxeles: cabecera Figma (254,253,248) / maqueta (254,253,248); cuerpo (255,255,255) en ambos; móvil (247,245,233) en ambos. Corte superficie → blanco bajo el pie de la foto, igual |
| Nav desktop y móvil | match | Misma posición y pastillas; «Menú» en móvil |
| «Compartir» en columna, sticky (desktop) | match / adaptation | Posición 140 frente a 132 (F33 · Espacio superior del artículo en desktop). Sticky verificado en [compartir-sticky-1440](compartir-sticky-1440.jpg) |
| «Compartir» en fila arriba (móvil) | match | Igual que el Figma |
| Título, fecha · autoría, entradilla (desktop) | match | Mismo tamaño, cortes y aire |
| Título y entradilla (móvil) | adaptation | Más grandes que el Figma (34 → 40, 20 → 22): F34 · Título del artículo en móvil y F35 · Entradilla del artículo en móvil (R01) |
| Foto de cabecera 996 × 560 (desktop) / a sangre (móvil) | match | |
| Pie de la foto de cabecera en móvil | adaptation sin fila | Algo mayor que en el Figma (12 frente a ≈ 9–10); está en [article.md](../../article.md) §6, pero no en la tabla de [framework-ui.md](../../../06-framework/framework-ui.md) §10 |
| Párrafos del cuerpo (móvil) | adaptation | 17 → 18: F36 · Texto del artículo en móvil. Más alto total (6047 frente a 5900), explicado por F34–F40 |
| Etiquetas ocres «Subtìtol —» | match | Mismo tamaño, color y posición. Dobles espacios del paquete mostrados como uno (navegador) |
| Vídeo con botón de reproducción amarillo | pendiente, fuera de veredicto | Falta el botón (Figma, centro del vídeo en desktop y móvil). Cubierto por **A23 · Vídeo en el cuerpo del artículo** |
| Cita entre dos líneas | match (móvil: adaptation F38 · Cita del artículo en móvil) | |
| Medios de tres en fila (desktop) / carrusel (móvil) | match | Carrusel de 260 con el tercero asomando, como el Figma |
| Medios de dos en fila (desktop) / apilados (móvil) | match | |
| Título de sección ocre «Claus…» | match (móvil: adaptation F37 · Título de sección del artículo en móvil) | |
| Lista numerada 01–05 con separadores | match | Número y sangría iguales en ambos anchos |
| «03 Final» (categoría y compartir con X) | no aplica | No está en la captura; **A22 · «03 Final» del artículo** pendiente |
| Prefijos «Títol —», «Cos de text —» | match | Texto del paquete tal cual (D09); **A25 · Prefijos de relleno del paquete** pendiente |
| Aviso «Copiat» | no aplica | **A24 · Aviso «Copiat»** pendiente; el Figma no lo muestra |
| Pie oscuro desktop | match | Mismo reparto y tamaños |
| Pie oscuro móvil · columnas de enlaces | contradicted | En [article-390](article-390.jpg), «Carrer de la Concòrdia 30» se parte y deja «30» solo en una línea; en el Figma cabe en una (columna izquierda ≈ 213 de ancho, derecha desde x ≈ 233). La maqueta reparte el ancho en dos columnas iguales (`.peu__enllacos`, `repeat(2, minmax(0, 1fr))`, gap 20 → ≈ 165 cada una). F21 · Enlaces del pie en móvil solo cubre el tamaño de letra (15 frente a 14), no el reparto. Es el pie compartido: pasa igual en [home-control-390](home-control-390.jpg) |
| Añadido sin aprobación | ninguno | Ni barra de progreso, ni índice, ni tiempo de lectura, ni relacionados |
| 1024 y 320 | match | Sin desbordes; a 320 el título baja a 7 líneas sin romper palabras; carrusel y pie en orden |
| Foco | match | Contorno doble visible en «Copiar enllaç» ([foco-390](foco-390.png)), F02 |

## ceiling

Reached. La barra de calidad es el propio Figma de la agencia (D09: se reproduce, no se reinterpreta). La maqueta llega a él en composición, ritmo, letra, fondo e imagen; no hay recursos propios del mundo sin usar, porque el brief no define ningún recurso firma para esta plantilla.

**Suelo (craft-floor), separado de la ejecución:** las etiquetas sobre título («COMPARTIR», «SUBTÌTOL — …») son eyebrows que el suelo rechaza, pero son del Figma cerrado (D09) y la frontera upstream subordina esa prohibición a una decisión LMB: excepción, no fallo. Las rayas «—» son texto del paquete (A25). La `box-shadow` de la cabecera y del pie es relleno de color sin desplazamiento visible ni desenfoque, no una sombra dura. Sin texto en degradado, sin glifos como iconos, sin bordes laterales de color, sin tarjetas.

**Desacuerdo con decisiones ya aprobadas o abiertas (no es calidad de ejecución):** el ocre de las etiquetas de 12 px queda en 3,0–3,3:1 (P1 abierto del contrato, en el informe de QA); los tamaños móviles mayores que el Figma (F34–F38) son decisiones de R01 · Estilo más cercano pendientes de Misha.

## material_fixes

1. **Pie móvil, reparto de columnas** (fidelidad, pie compartido; regla 5 · se usa en todas las plantillas): en [article-390](article-390.jpg), zona del pie, «30» queda solo en su línea; el Figma reparte ≈ 213 / ≈ 157 con la segunda columna en x ≈ 233 y la dirección en una línea. Ajustar `.peu__enllacos` en móvil a la proporción del Figma (o, si se decide mantener columnas iguales, registrarlo como fila F nueva con OK de Misha). Revisar después Home y el resto de plantillas.
2. **Registrar el pie de la foto de cabecera en móvil** en [framework-ui.md](../../../06-framework/framework-ui.md) §10 (Figma ≈ 9–10 frente a 12 de `.media__peu`): hoy solo está en [article.md](../../article.md) §6; R01 exige que toda medida fuera de escala esté en esa tabla. Solo documentación.

## keep

La reproducción literal del Figma en desktop (cortes de línea, ritmo entre bloques, fondo superficie → blanco bajo la foto, «Compartir» sticky) y el carril único de lectura sin nada añadido: ningún ajuste del pie debe tocar `.lectura` ni el aire entre bloques.

---

**Alcance del veredicto:** Artículo a 1440, 1024, 390 y 320, con el framework a 2026-12-16. `fix` es el resultado de esta revisión; no es aprobación humana ni permiso de publicación. Cargado: skill `revisar-fidelidad-visual`; originales íntegros `impeccable-finish-reviewer.md` y `craft-floor.md`; frontera `diseno-upstream.md`. No hecho: verdict pass (corresponde tras los fixes, con este mismo revisor).
