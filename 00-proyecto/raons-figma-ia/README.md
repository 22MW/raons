# Raons · paquete congelado del diseño (Figma «Raons Site»)

Copia fija del diseño para desarrollar sin depender de cambios posteriores en Figma. Fecha de la copia: 15/12/2026. Figma: archivo `Q7ePqaZjYT6YQ0R8328CFE`, páginas «Desarrollo» (desktop) y «Mobile».

**Empezar por `PROMPT-agente-desarrollo.md`**: reglas, modelo de contenido (incluida la gestión de Transparència), imágenes, decisiones, pendientes y todas las pantallas una a una. `pantallas.md` es el mismo índice de pantallas en formato de consulta.

## Contenido

| Carpeta / fichero | Qué es |
| --- | --- |
| `PROMPT-agente-desarrollo.md` | Prompt completo para el agente de desarrollo |
| `pantallas.md` | Índice y explicación de las 26 pantallas + reglas + posibles erratas del diseño |
| `capturas/desktop/` | 15 capturas desktop a tamaño real (1440 px de ancho) |
| `capturas/mobile/` | 12 capturas móvil a tamaño real (390 px de ancho); la versión de «Transparència · plegat» de la página «Desarrollo» está descartada (`__DESCARTADA`) |
| `textos-completos/` | Texto completo de cada pantalla (extraído del PDF, con posición x/y). Puede tener pequeños artefactos de espaciado en palabras sueltas (p. ej. «Q uè fem» = «Què fem») |
| `textos/` | Estructura de capas de Figma por pantalla con ids de nodo (los textos largos aparecen truncados: usar `textos-completos/`) |
| `imagenes/` | 42 imágenes originales extraídas de los PDFs (equipo, logos «Formem part», ilustraciones de Transparència, fotos de proyectos/monogràfics). Índice en `imagenes/_indice-imagenes.md` |
| `svg/` | 16 SVG limpios: ilustración del hero, 5 ilustraciones de los servicios, 8 gráficos de Memòria y botón flecha |
| `tokens/tokens.css` | Variables de diseño (colores, tipografía, espaciado) tomadas de Figma |
| `documentacion-agencia/` | PDF y texto de «Raons · Web — documentación para desarrollo» (agencia) |

## Lo que NO está (pedir al cliente / agencia)

- **SVG del logo de Raons** y de los 10 logos de «Formem part»: los PDFs solo traen los logos de socios en baja resolución y el logo de Raons sale con defectos al exportarlo del PDF.
- **Iconos sueltos** (LinkedIn, enlace externo, descarga, etc.): solo se ha extraído el botón flecha. Pedir los SVG o dibujarlos exactamente como el Figma.
- **Contenido de otras memorias** (años anteriores) y qué años se mostrarán.
- Ejemplo de banner para el PDF de la memoria (no llegó).
- Frame «v2 · Components» del Figma (botones, iconos en SVG): no estaba en los PDFs; Misha lo exportará.
- Decidido: «Transparència · plegat» (móvil) vale la versión de la página «Mobile».

## Notas

- Las capas de Figma marcadas «(antic)», «eliminat» o «proposta Claude» son restos y no se implementan.
- Los PDFs originales de Figma (desktop y móvil, ~200 MB) no se incluyen en este zip; los conserva Misha.
- Capturas desktop de los 5 paneles «Què fem» y las 3 de Transparència son estados de una misma página (ver `pantallas.md`).
