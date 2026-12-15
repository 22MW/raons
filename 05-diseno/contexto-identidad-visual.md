# Contexto de identidad visual · Raons

> **Vigente · 2026-12-15 · Sustituye a la versión del 2026-12-15 (modo sin parar anterior), que no siguió la plantilla de la skill.** Skill `revisar-identidad-visual`, cargada y aplicada por el Jefe con el rol de Creativo (T1 de plan del modo sin parar del 2026-12-15, ya cerrado). **Validado por Misha el 2026-12-15**, con H03 y F09b al día.

## Fuentes revisadas

| Fuente | Tipo | Acceso o limitación |
| --- | --- | --- |
| [Capturas del Figma «Raons Site»](../00-proyecto/raons-figma-ia/capturas/) 1440 y 390 | Activo oficial (diseño cerrado por la agencia y confirmado por el cliente, D09) | Completo en imagen. Sin acceso al archivo Figma vivo |
| [Documentación de la agencia](../00-proyecto/raons-figma-ia/documentacion-agencia/raons-web-documentacion-desarrollo.txt) | Especificación oficial | Completa; tiene sus propios «Puntos abiertos» |
| [PROMPT-agente-desarrollo.md](../00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) | Decisiones de Misha sobre el paquete | Completo |
| [tokens.css](../00-proyecto/raons-figma-ia/tokens/tokens.css) | Derivado: extraído de las variables del Figma al montar el paquete | No es de la agencia. Espaciado entre letras en px por error (ver Conflictos) |
| [svg/](../00-proyecto/raons-figma-ia/svg/) (16) y [imagenes/](../00-proyecto/raons-figma-ia/imagenes/) | Activos oficiales | Logos de «Formem part» en baja |
| [`00-proyecto/raons-figma-ia/svg/iconos/`](../00-proyecto/raons-figma-ia/svg/iconos/) (logo, flecha, flecha ↗, cerrar, descarga, LinkedIn, más, menos) | Activos oficiales aportados por Misha el 2026-12-15 | Revisados: sin scripts ni enlaces externos |
| Web actual [raons.coop](https://raons.coop/) | Identidad anterior | Solo se usa para contenido y URLs (N02–N04); no para el aspecto |

## Identidad obligatoria

| Elemento | Decisión | Fuente | Restricción de uso |
| --- | --- | --- | --- |
| Composición de cada pantalla | Igual que las capturas a 1440 y 390 | Paquete §2, D09 | Si la agencia y el Figma no coinciden, manda el Figma, salvo decisión explícita (F06 · Beige del hero hasta «Què fem», F11 · Carrusel en móvil) |
| Color | Los 20 valores de color del Figma, con sus nombres semánticos | Agencia (Tokens de diseño), `tokens.css` | Ningún color nuevo (D09). `bg/inverse` en un único token (Paquete §4) |
| Tipografía | Inter 400 y 500, alojada en el servidor; 7 estilos del Figma con tamaños de desktop y móvil de la agencia | Agencia (Tipografía), Paquete §3 | Espaciado entre letras en % (F01 · Espaciado de la agencia). `clamp()` solo en Portada, Títol, Subtítol y Entradeta (R02) |
| Espaciado y radios | Escala 4 · 8 · 16 · 24 · 32 · 48 (en móvil también 12, 20, 28); radios 8, 12, 16, 32 y 999 | Agencia (Espaciado y radios) | Solo con tokens (R01). Espacio de sección de la agencia (F07) |
| Rejilla | Desktop 1440: margen 48, 300 + 48 + 996, máximo 1344. Móvil 390: margen 20 | Agencia (Layout) | Tablet sin diseño (ver Ausentes) |
| Ilustraciones | Las del paquete, sin redibujar | `svg/` | Faltan dos (ver Ausentes) |
| Logo e iconos | Los SVG aportados por Misha | [`svg/iconos/`](../00-proyecto/raons-figma-ia/svg/iconos/) | Color por el framework, sin tocar el dibujo |
| Fotos | Las del paquete; recorte por el centro | `imagenes/`, F12 · Fotos recortadas por el centro | Lo importante, en el centro de la foto |

## Material orientativo o prescindible

| Elemento | Estado | Uso permitido |
| --- | --- | --- |
| Propuesta de tablet de la agencia (móvil hasta 1023, desktop desde 1024, columna 240 hasta 1199) | Orientativo | Se aplica como provisional hasta que la agencia lo cierre |
| Hover y foco de la agencia | Sustituido | El hover lo fija H03 · Un solo hover en toda la web; el foco sigue la propuesta, claro sobre oscuro (F02) |
| Aspecto de la web actual | Prescindible | Ninguno; la identidad nueva la sustituye entera |
| Flecha ↗ junto a LinkedIn en el equipo | Oficial | Se pone, en el mismo enlace (F09b · LinkedIn con la flecha ↗) |

## Elementos ausentes

- Diseño de tablet (768–1199).
- Ilustración de Participació ciutadana con arcos (nodo 686:9400) e ilustración móvil de Urbanisme participatiu (686:9652). Se usan las del paquete y se marca el hueco.
- Logos de «Formem part» en alta o SVG.
- Estado desactivado del visor: no hace falta, el visor es circular (F05).

## Conflictos

| Conflicto | Evidencia | Resolución |
| --- | --- | --- |
| Espaciado entre letras | Agencia y capturas en %; `tokens.css` en px | Resuelto: % de la agencia (F01). Avisar a la agencia o corregir el derivado |
| Medidas fluidas | La agencia recomienda `clamp()` entre 390 y 1440 | Resuelto: solo en 4 tamaños de letra (R02) |
| Franja blanca de 72 px bajo el hero | Captura desktop | Resuelto: error del Figma; beige hasta «Què fem» (F06) |
| Proyectos en móvil | Captura apilada; agencia y wireframe, carrusel | Resuelto: carrusel (F11) |
| Foto del visor desktop estirada ×1,33 | Captura | Resuelto: error del Figma (F14) |
| Petróleo `#0f475d` para `bg/inverse` | Agencia, Puntos abiertos | Abierto en la agencia; un único token lo cambia de golpe |
| Ocre en etiquetas de 12 px (3,0:1) | Agencia, Puntos abiertos | Abierto: se copia el Figma; no cumple AA para texto pequeño |

## Conclusión operativa

- **Libertad creativa: baja.** El diseño está cerrado (D09). La dirección de arte describe y protege el Figma; no lo reinterpreta.
- **Restricciones no negociables:** composición de las capturas, paleta de 20 colores, Inter 400/500 con los 7 estilos, escala de espaciado, ilustraciones y textos del paquete, nada añadido.
- **Decisiones abiertas:** tablet, petróleo, contraste del ocre pequeño, ilustraciones que faltan, logos de «Formem part».
- **Referencias pendientes de analizar:** no aplica; no hay referencias de inspiración.
- **Web actual:** el informe adicional `identidad-visual-actual.md` no aplica: la identidad anterior no se conserva ni condiciona nada; la web actual solo aporta contenido y URLs.
