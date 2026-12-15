---
status: validado
contract_version: 3
fecha: 2026-12-15
sources:
  - 05-diseno/contexto-identidad-visual.md
  - 05-diseno/direccion-arte.md
  - 00-proyecto/decisiones.md
  - 00-proyecto/raons-figma-ia/tokens/tokens.css
  - 00-proyecto/raons-figma-ia/documentacion-agencia/raons-web-documentacion-desarrollo.txt
  - 00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md
---

# DESIGN · Raons

> **Vigente · 2026-12-15 · Sustituye a la versión 2 del mismo día.** Contrato visual del proyecto (skill `gestionar-contrato-visual`). La versión 2 recogió F01 · Espaciado entre letras de la agencia, R01 · Framework de verdad, R02 · Clamp solo en 4 tamaños, y F02, F05–F07, F11–F14. La versión 3 añade, tras el visto bueno de Misha a la Home piloto (2026-12-15): H03 · Un solo hover en toda la web, F09b · LinkedIn con la flecha ↗, F15–F31 · Medidas fuera de escala al estilo más cercano y D11 · Autoridad de estilos. **Validado por Misha el 2026-12-15.** Si algo de aquí choca con el Figma, manda el Figma, salvo decisión explícita.

Fuentes: [contexto de identidad](contexto-identidad-visual.md) · [dirección de arte](direccion-arte.md) · [decisiones](../00-proyecto/decisiones.md) · [tokens.css](../00-proyecto/raons-figma-ia/tokens/tokens.css) · [documentación de la agencia](../00-proyecto/raons-figma-ia/documentacion-agencia/raons-web-documentacion-desarrollo.txt) (abreviada «Agencia») · [Prompt](../00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) §2–§4 y §9.

## 1. Tesis

Cuaderno de trabajo cálido y ordenado: papel, tinta y amarillo como señal (ver [dirección de arte](direccion-arte.md)). El resultado debe ser igual a las capturas a 1440 y 390 px (Paquete §2). Libertad creativa baja: diseño cerrado (D09). Diales: densidad media, variación mínima, motion micro.

## 2. Color

Los nombres CSS son los de [tokens.css](../00-proyecto/raons-figma-ia/tokens/tokens.css) y se usan tal cual. Ningún color fuera de esta tabla.

| Token CSS | Rol (Agencia) | Valor | Uso |
| --- | --- | --- | --- |
| `--bg-page` | bg/page | #f7f4e9 | Fondo de página, nav y hero |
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
| `--text-accent-muted` | text/accent-muted | #a78b00 | Títulos de apartado y etiquetas. «Què fem» al 50 % de opacidad (F04) |
| `--text-legacy` | — | #171714 | Uso residual en el Figma; no usar en lo nuevo salvo que la captura lo pida |
| `--border-default` | border/default | #d6d0bc | Divisores |
| `--border-strong` | border/strong | #29271d | Contorno de botones e iconos |

- Móvil: divisores de listas en `ink/900` al 20 % (entre apartados) y al 12 % (entre filas); la agencia permite unificarlos con `--border-default`. Se sigue la captura.
- `[pendiente]` Fondos de Transparència: Prompt §5.3 da `#fffdf8`, `#f7f5e9` y `#2a271e`, una unidad distintos de los tokens. Se usan los tokens.
- `[pendiente]` Contraste del ocre en etiquetas de 12 px (≈3,0:1). Se copia el Figma hasta que la agencia lo decida.

## 3. Tipografía

Una sola familia: **Inter 400 y 500**, alojada en el servidor en woff2 (Paquete §3). El espaciado entre letras es un **porcentaje del tamaño** (F01; `tokens.css` lo da en px por error).

| Estilo Figma | Token | Desktop (tamaño / interlineado, tracking) | Móvil | Uso |
| --- | --- | --- | --- | --- |
| 1 Portada | `--fs-portada` | 72 / 76, −2 % | 40 / 43, −1 % (H1 de página: 36) | Hero, títulos de sección de la Home, H1 |
| 2 Títol | `--fs-titol` | 48 / 54, −1,5 % | 28–32, −1 % | Títulos de apartado y panel |
| 3 Subtítol | `--fs-subtitol` | 32 / 38, −1 % | 22–26 | Subapartados, entradilla de artículo, citas |
| 4 Entradeta | `--fs-entradeta` | 24 / 31, −0,5 % | 18 / 26 (20 en artículo) | Intros de sección y página |
| 7 Cos Gran | `--fs-cos-gran` | 19 / 28 | 16 / 24 | Listas de servicios, filas, cuerpo de artículo (17) |
| 5 Cos | `--fs-cos` | 16 / 24 | 15 / 22 | Texto pequeño, descripciones, botones (16) |
| 6 Etiqueta | `--fs-etiqueta` | 12 / 16, 500, +2 % | igual | Etiquetas; mayúsculas en títulos de sección |
| Interfície | `--fs-interficie` | 16 / 22, 500 | — | Interfaz (Figma) |
| Marca pie | — | 72 | 56 | «raons.coop» del pie |

- **Fluidez (R02):** solo Portada, Títol, Subtítol y Entradeta escalan entre 390 y 1440, con los `clamp()` de la agencia: `--fs-portada: clamp(40px, 28.1px + 3.05vw, 72px)`, `--fs-titol: clamp(28px, 20.6px + 1.9vw, 48px)`, `--fs-subtitol: clamp(22px, 18.3px + 0.95vw, 32px)`, `--fs-entradeta: clamp(18px, 15.8px + 0.57vw, 24px)`. Todo lo demás (Cos Gran, Cos, interlineados, espacios, tamaños de componentes) usa el valor móvil hasta 1023 y el de desktop desde 1024.
- **Un texto, un estilo (R01):** todo texto usa uno de estos estilos. Si el Figma tiene una medida que no encaja en ninguno, se pregunta antes de crear nada; no se escribe un tamaño local.
- **Cortes de línea:** siguen el render del navegador; no se fijan anchos para copiar los del Figma (F13).
- **Medidas del Figma sin estilo propio** (F15–F31): se usa el estilo o token más cercano. La lista de cada caso está en [framework-ui.md](../06-framework/framework-ui.md) §10. En las plantillas nuevas, una medida así se usa igual y se añade a esa lista para revisarla.

## 4. Espaciado, radios y rejilla

- Espaciado: 4 · 8 · 16 · 24 · 32 · 48 px; en móvil también 12, 20 y 28. Solo con tokens (R01).
- Radios: 8 y 16 px; 32 px en el visor desktop; 12 px en las tarjetas de memòries; 999 px en botones e iconos.
- Secciones (F07): desktop 80 arriba y 96 abajo (120 en «Un equip plural»); móvil 56 arriba y 64 abajo.

| Rango | Layout | Margen lateral |
| --- | --- | --- |
| ≥ 1200 px | Desktop. Contenido máx. 1344 px centrado; desde 1440 solo crece el margen | 48 px (52 en la nav) |
| 1024–1199 px | Desktop con columna izquierda de 240 px (provisional, Prompt §4) | 48 px |
| < 1024 px | Móvil, fluido en ancho entre 320 y 1023 (tablet sin diseño: provisional) | 20 px |

Rejilla desktop: columna izquierda 300 + gap 48 + panel 996. Hero de la Home: texto 764 + 48 + ilustración 532. Tarjetas: cifras y datos 4 × 300 (gap 48); equipo 5 × 230 (gap 48); logos 6 × 211 (gap 16); proyectos relacionados 3 × 311 (gap 32); proyectos de memòria 3 × 427; «Què oferim» y contenidos de monogràfic 2 × 474 (gap 48).

Móvil: una columna; la columna izquierda desaparece y su contenido se reubica (etiqueta encima del bloque, «Compartir» al final del artículo, índice de Transparència como botón flotante). Cifras, equipo, memòries y datos en 2 columnas (gap 16–20); logos en 3; **proyectos relacionados y vídeos en carrusel** con scroll-snap (F11).

## 5. Componentes exigidos

Diez componentes cubren el sitio (Agencia, Componentes). Resumen normativo:

- **Botón pill** (Groc y Fosc): radio 999, alto 44 en todos los casos (F25), padding 9 × 18, texto en Cos a 400 (F22, F27); se ajusta a su texto, nunca a todo el ancho. **Botón + flecha**: pill + círculo de 44 a 2 px.
- **Círculo de icono**: XL 44, MD 30, SM 20; contorno de 1 px; relleno amarillo en las flechas destacadas. Iconos: los SVG aportados por Misha (flecha, ↗, cerrar, descarga, LinkedIn, más, menos), con el color desde el framework.
- **Nav**: desktop 92 de alto, padding 24 × 52, fondo `--bg-page`, sticky, logo 174 × 30, botones Transparència y Monogràfics. Móvil 72, padding 14 × 20, logo al 80 % y botón «Menú». Variante monogràfics: fondo amarillo y «/ monogràfics». Menú móvil sin divisores entre enlaces (F03).
- **Hero de la Home**: el fondo `--bg-page` llega hasta «Què fem»; el botón queda entero dentro del beige (F06).
- **Menú móvil**, **franja destacada** (dos a la vez en desktop, A09), **servicios de la Home** (pestañas verticales en desktop, acordeón en móvil), **apartados plegables**, **índice de Transparència**, **visor de proyecto** (recorre los proyectos en círculo, F05), **carruseles móviles**, **barras sticky secundarias** y **pie**: medidas en Agencia, Componentes.
- **Equipo**: en cada persona, el icono de LinkedIn y, a su lado, la flecha ↗ del Figma, dentro del mismo enlace (F09b).
- **Fotos**: recorte por el centro, sin punto focal (F12); la foto del visor no se deforma (F14).
- Acordeones móviles de «Què fem» y Transparència **cerrados por defecto y sin autocierre** (Paquete §9, en [decisiones](../00-proyecto/decisiones.md)).
- **Sistema (R01):** cada componente es una clase base con modificadores (BEM); nombres genéricos, no por página; ninguna medida fuera de tokens y estilos.

## 6. Estados e interacción

- **Hover** (H03): uno solo en toda la web, definido una vez en el framework y solo con ratón. El icono invierte fondo y dibujo; si el resultado coincide con el fondo de la zona, va sin relleno, con borde y dibujo del color contrario. En un botón con texto e icono solo cambia el icono; un botón sin icono se invierte él mismo; los enlaces de texto se subrayan. La agencia no diseñó el hover: esta regla sustituye su propuesta provisional (Prompt §4).
- **Foco** (Prompt §4 y F02): contorno de 2 px en `ink/900` a 2 px de separación, y **claro sobre fondos oscuros**.
- Áreas táctiles de 44 × 44 como mínimo en móvil.
- Accesibilidad e interacción según Agencia, Accesibilidad: `aria-expanded` en acordeones, `tablist` en servicios desktop, `<dialog>` con foco atrapado en visor y menú, `scroll-margin-top` para compensar la nav sticky, `lang="ca"`.

## 7. Motion

Nivel micro. Solo el descrito: el visor móvil sube desde abajo (≈300 ms, ease-out) y los acordeones se abren. Con `prefers-reduced-motion`, nada. Carruseles sin autoplay. Ningún otro efecto (D09).

## 8. Imágenes

Tamaños por uso en Agencia, Imágenes (por ejemplo, ilustración del hero 452 × 450 en desktop y 320 × 320 en móvil; imagen del visor 540 × 260 y 390 × 260 a sangre). Las ilustraciones son SVG del [paquete](../00-proyecto/raons-figma-ia/svg/); los gráficos de la memoria se generan desde los campos, no como imagen (A10).

## 9. Criterios para revisar el framework y el piloto

1. Colores, tipografía y espacios salen solo de los tokens y estilos de este documento; ningún valor suelto (R01).
2. La Home a 1440 y 390 px coincide con sus [capturas](../00-proyecto/raons-figma-ia/capturas/) en columnas, tamaños, alineaciones y ritmo. Las diferencias decididas (F06, F11, F14) no son fallos; los cortes de línea por render tampoco (F13).
3. Ningún texto, sección, color o animación que no esté en el Figma.
4. Los puntos `[pendiente]` (fondos de Transparència, contraste del ocre, tablet y petróleo) siguen la opción provisional indicada y quedan anotados en el informe de cada plantilla.
5. El hover de cualquier pieza nueva sale de la regla única de H03, sin estados propios.

**Quién lo consume:** `06-framework/framework.css` es la única fuente de estilos que traslada este contrato (D11); el tema de WordPress lo carga tal cual.
