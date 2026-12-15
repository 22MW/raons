---
status: borrador
contract_version: 1
fecha: 2026-12-15
sources:
  - 05-diseno/contexto-identidad-visual.md
  - 05-diseno/direccion-arte.md
  - 00-proyecto/raons-figma-ia/tokens/tokens.css
  - 00-proyecto/raons-figma-ia/documentacion-agencia/raons-web-documentacion-desarrollo.txt
  - 00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md
---

# DESIGN · Raons

> **Vigente · 2026-12-15 · No sustituye a nada.** Contrato visual del proyecto (skill `gestionar-contrato-visual`). Estado **borrador**: pasa los valores del Figma confirmado por el cliente (D09 · Diseño y textos tal cual) al formato LMB, sin cambiarlos. Validación de Misha pendiente. Si algo de aquí choca con el Figma, manda el Figma.

Fuentes: [contexto de identidad](contexto-identidad-visual.md) · [dirección de arte](direccion-arte.md) · [tokens.css](../00-proyecto/raons-figma-ia/tokens/tokens.css) · [documentación de la agencia](../00-proyecto/raons-figma-ia/documentacion-agencia/raons-web-documentacion-desarrollo.txt) (abreviada «Agencia») · [Prompt](../00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) §2–§4 y §9.

## 1. Tesis

Cuaderno de trabajo cálido y ordenado: papel, tinta y amarillo como señal. Ver [dirección de arte](direccion-arte.md). El resultado debe ser igual a las capturas a 1440 y 390 px (Paquete §2).

## 2. Color

Los nombres CSS son los de [tokens.css](../00-proyecto/raons-figma-ia/tokens/tokens.css); se usan tal cual. Ningún color fuera de esta tabla.

| Token CSS | Rol (Agencia) | Valor | Uso |
| --- | --- | --- | --- |
| `--bg-page` | bg/page | #f7f4e9 | Fondo de página y nav |
| `--bg-surface` | bg/surface | #fffdf7 | Secciones alternas, apartados, pop-up |
| `--bg-muted` | bg/muted | #eeeadd | Fondos suaves |
| `--bg-section-alt` | bg/section-alt | #e9e4d2 | Secciones alternas (Figma) |
| `--bg-accent` | bg/accent | #ffcb08 | Franja destacada, estado activo, nav de monogràfics |
| `--bg-accent-mid` | bg/accent-mid | #ffe071 | Amarillo medio (Figma) |
| `--bg-inverse` | bg/inverse | #29271d | Bloques oscuros: trayectoria, memòries, pie, fondo del visor. **Token único**: si se confirma, pasa a petróleo #0f475d sin tocar nada más (Prompt §4) |
| `--bg-inverse-warm` | bg/inverse-warm | #4c3c04 | Oscuro cálido (Figma) |
| `--bg-feature` | fons/destacat | #222223 | Bloque destacado (Figma) |
| `--bg-white` | fons/blanc | #ffffff | Blanco puro (Figma) |
| `--text-primary` | text/primary | #29271d | Texto principal |
| `--text-secondary` | text/secondary | #686354 | Texto secundario, nombres del equipo |
| `--text-on-accent` | text/on-accent | #3b351c | Texto sobre amarillo |
| `--text-inverse` | text/inverse | #fffdf7 | Texto sobre oscuro |
| `--text-white` | text/invers | #ffffff | Texto blanco (Figma) |
| `--text-accent` | text/accent | #ffcb08 | Cifras y títulos sobre oscuro |
| `--text-accent-muted` | text/accent-muted | #a78b00 | Títulos de apartado, etiquetas, «Què fem» |
| `--text-legacy` | — | #171714 | Uso residual en el Figma; no usar en lo nuevo salvo que la captura lo pida |
| `--border-default` | border/default | #d6d0bc | Divisores |
| `--border-strong` | border/strong | #29271d | Contorno de botones e iconos |

- Móvil: divisores de listas en `ink/900` al 20 % (entre apartados) y al 12 % (entre filas); la agencia permite unificarlos con `--border-default`. El piloto sigue la captura.
- `[pendiente]` Fondos de Transparència: Prompt §5.3 da `#fffdf8`, `#f7f5e9` y `#2a271e`, una unidad distintos de los tokens. Se usan los tokens (`--bg-surface`, `--bg-page`, `--bg-inverse`); a confirmar.
- `[pendiente]` Contraste del ocre `--text-accent-muted` en etiquetas de 12 px (≈3,2:1). Hasta que se decida, se copia el Figma (Agencia, Puntos abiertos).

## 3. Tipografía

Una sola familia: **Inter 400 y 500**, alojada en el servidor en woff2 (Paquete §3). Entre 390 y 1440 px se escala con `clamp()` (Agencia).

| Estilo Figma | Token | Desktop (tamaño / interlineado, tracking) | Móvil | Uso |
| --- | --- | --- | --- | --- |
| 1 Portada | `--fs-portada` | 72 / 76, −2 px | 40 / 43, −1 % (H1 de página: 36) | Hero, títulos de sección de la Home, H1 |
| 2 Títol | `--fs-titol` | 48 / 54, −1,5 px | 28–32, −1 % | Títulos de apartado y panel |
| 3 Subtítol | `--fs-subtitol` | 32 / 38, −1 px | 22–26 | Subapartados, entradilla de artículo, citas |
| 4 Entradeta | `--fs-entradeta` | 24 / 31, −0,5 px | 18 / 26 (20 en artículo) | Intros de sección y página |
| 7 Cos Gran | `--fs-cos-gran` | 19 / 28 | 16 / 24 | Listas de servicios, filas, cuerpo de artículo (17) |
| 5 Cos | `--fs-cos` | 16 / 24 | 15 / 22 | Texto pequeño, descripciones, botones (16) |
| 6 Etiqueta | `--fs-etiqueta` | 12 / 16, 500, +2 px | igual | Etiquetas; mayúsculas en títulos de sección |
| Interficie | `--fs-interficie` | 16 / 22, 500 | — | Interfaz (Figma) |
| Marca pie | — | 72 | 56 | «raons.coop» del pie |

Escalas fluidas propuestas por la agencia: `--fs-portada: clamp(40px, 28.1px + 3.05vw, 72px)`, `--fs-titol: clamp(28px, 20.6px + 1.9vw, 48px)`, `--fs-subtitol: clamp(22px, 18.3px + 0.95vw, 32px)`, `--fs-entradeta: clamp(18px, 15.8px + 0.57vw, 24px)`.

## 4. Espaciado, radios y rejilla

- Espaciado: 4 · 8 · 16 · 24 · 32 · 48 px; en móvil también 12, 20 y 28.
- Radios: 8 y 16 px; 32 px en el visor desktop; 12 px en las tarjetas de memòries; 999 px en botones e iconos.
- Secciones: padding vertical 80 arriba y 96–120 abajo en desktop; 48–56 arriba y 56–64 abajo en móvil.

| Rango | Layout | Margen lateral |
| --- | --- | --- |
| ≥ 1200 px | Desktop. Contenido máx. 1344 px centrado; desde 1440 solo crece el margen | 48 px (52 en la nav) |
| 768–1199 px | `[pendiente]` Sin diseño. Provisional: móvil hasta 1023, desktop desde 1024 con columna izquierda de 240 px entre 1024 y 1199 (Prompt §4) | — |
| < 768 px | Móvil, fluido entre 320 y 767 | 20 px |

Rejilla desktop: columna izquierda 300 + gap 48 + panel 996. Hero de la Home: texto 764 + 48 + ilustración 532. Tarjetas: cifras y datos 4 × 300 (gap 48); equipo 5 × 230 (gap 48); logos 6 × 211 (gap 16); proyectos relacionados 3 × 311 (gap 32); proyectos de memòria 3 × 427; «Què oferim» y contenidos de monogràfic 2 × 474 (gap 48).

Móvil: una columna; la columna izquierda desaparece y su contenido se reubica (etiqueta encima del bloque, «Compartir» al final del artículo, índice de Transparència como botón flotante). Cifras, equipo, memòries y datos en 2 columnas (gap 16–20); logos en 3; proyectos relacionados y vídeos en carrusel.

## 5. Componentes exigidos

Diez componentes cubren el sitio (Agencia, Componentes). Resumen normativo:

- **Botón pill** (Groc y Fosc): radio 999, alto 44, padding 9 × 18, texto 16; se ajusta a su texto, nunca a todo el ancho. **Botón + flecha**: pill + círculo de 44 a 2 px.
- **Círculo de icono**: XL 44, MD 30, SM 20; contorno 1 px; relleno amarillo en flechas destacadas. Iconos: plus, minus, close, flechas, descarga, LinkedIn.
- **Nav**: desktop 92 de alto, padding 24 × 52, fondo `--bg-page`, sticky, logo 174 × 30, botones Transparència y Monogràfics. Móvil 72, padding 14 × 20, logo al 80 % y botón «Menú». Variante monogràfics: fondo amarillo y «/ monogràfics».
- **Menú móvil**, **franja destacada**, **servicios de la Home** (pestañas verticales en desktop, acordeón en móvil), **apartados plegables**, **índice de Transparència**, **visor de proyecto**, **carruseles móviles**, **barras sticky secundarias** y **pie**: medidas en Agencia, Componentes.
- Comportamiento decidido que manda sobre la propuesta de la agencia: acordeones móviles de «Què fem» y Transparència **cerrados por defecto y sin autocierre** (Paquete §9, en [decisiones](../00-proyecto/decisiones.md)).

## 6. Estados e interacción

- `[pendiente]` Hover y foco no diseñados. Provisional (Prompt §4): botones claros y círculos de flecha pasan a relleno amarillo; enlaces de texto con subrayado; foco visible con contorno de 2 px en `ink/900` y 2 px de separación (Agencia, Accesibilidad).
- Áreas táctiles de 44 × 44 como mínimo en móvil.
- Accesibilidad e interacción según Agencia, Accesibilidad: `aria-expanded` en acordeones, `tablist` en servicios desktop, `<dialog>` con foco atrapado en visor y menú, `scroll-margin-top` para compensar la nav sticky, `lang="ca"`.

## 7. Motion

Solo el descrito: visor móvil sube desde abajo (≈300 ms, ease-out); apertura de acordeones. Con `prefers-reduced-motion`, nada. Ningún otro efecto (D09).

## 8. Imágenes

Tamaños por uso en Agencia, Imágenes (por ejemplo, ilustración hero 452 × 450 desktop y 320 × 320 móvil; imagen del visor 540 × 260 y 390 × 260 a sangre). Las ilustraciones son SVG del [paquete](../00-proyecto/raons-figma-ia/svg/); los gráficos de la memoria se generan desde los campos, no como imagen.

## 9. Criterios para revisar el framework y el piloto

1. Colores, tipografía y espacios salen solo de los tokens de este documento.
2. La Home a 1440 y 390 px coincide con sus [capturas](../00-proyecto/raons-figma-ia/capturas/): columnas, tamaños, alineaciones y cortes.
3. Ningún texto, sección, color o animación que no esté en el Figma.
4. Los puntos `[pendiente]` siguen la opción provisional indicada y quedan anotados en el informe del piloto.
