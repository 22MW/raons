> **DERIVADO / regenerable / no editar como fuente primaria** · 2026-12-15 · `contract_version: 2` (DESIGN.md borrador) · Skill `preparar-contexto-visual`, preparada por el Desarrollador para T4 (framework de nuevo).

# Brief visual derivado: Home (y visor de proyecto)

**Fuentes y estado de sus decisiones:**
- [DESIGN.md](../DESIGN.md): v2, borrador.
- [direccion-arte.md](../direccion-arte.md) y [contexto-identidad-visual.md](../contexto-identidad-visual.md): vigentes.
- [decisiones.md](../../00-proyecto/decisiones.md): D09, R01, R02, C3, C4 y F01–F14, todas vigentes.
- [wireframes.md](../../03-arquitectura/wireframes.md): Home y Visor.
- [planificacion-urls.csv](../../02-estrategia/planificacion-urls.csv): filas `/` y `/projectes/[nom]/`.
- [arquitectura-datos.md](../../03-arquitectura/arquitectura-datos.md).
- [Documentación de la agencia](../../00-proyecto/raons-figma-ia/documentacion-agencia/raons-web-documentacion-desarrollo.txt) y [capturas](../../00-proyecto/raons-figma-ia/capturas/).

Este brief no introduce decisiones. Si una fuente cambia, se regenera.

- **Producto y audiencia:** administraciones públicas (prioritario), ciudadanía y red cooperativa (fila `/` del CSV). El objetivo es que una administración entienda qué hace Raons y la contacte.
- **Medio y superficie:**
  - Web pública, Home `/` (wireframe «Home»).
  - Visor `/projectes/[nom]/`: la Home con el `<dialog>` abierto (A01).
  - Viewports de referencia: 390 y 1440. Comprobación también a 320 y 1024.
- **Modo funcional:**
  - Home: PERSUADE. Argumento, prueba (proyectos, cifras, equipo, redes) y acción (contacto).
  - Visor: EXPERIENCE/READ. El caso real lidera y la interfaz solo facilita recorrerlo.
- **Éxito:** entender los 5 servicios y su «Què oferim», ver casos con clientes reales y escribir a `hola@raons.coop`.
- **Design Read:** «Reading this as: web institucional de cooperativa (Home PERSUADE, visor EXPERIENCE/READ) para administraciones públicas, con lenguaje sobrio de "cuaderno de trabajo" (papel, tinta, amarillo señal), leaning toward CSS nativo + BEM sobre tokens del Figma, sin librerías».
- **Tesis y vibe:** cuaderno de trabajo; papel crema, tinta oscura y amarillo como señal. Sobrio, cercano y concreto (dirección de arte §1–§2).
- **Primer viewport:**
  - Titular Portada a la izquierda e ilustración isométrica a la derecha (desktop).
  - En móvil, todo apilado: contexto, titular, entradilla, CTA e ilustración.
  - Acción única: «Explica’ns el teu projecte».
- **Secuencia:**
  1. Navegación y franjas.
  2. Portada.
  3. Què fem: pestañas en desktop, acordeón en móvil.
  4. Trajectòria (oscura).
  5. Equip.
  6. Formem part.
  7. Pie oscuro.
  - Ritmo de sección F07: 80/96 en desktop (120 en Equip), 56/64 en móvil.
- **Recurso firma:** las ilustraciones isométricas de cubos amarillos de la agencia y el logo de cubos. No se inventa otro.
- **Densidad y variación:**
  - Media. Cuadrículas regulares; variación solo la que trae el Figma.
  - D09: nada se añade al diseño.
- **DESIGN_VARIANCE: 1.** D09: el Figma está cerrado y se reproduce, no se interpreta.
- **MOTION_INTENSITY: 1–2.**
  - Solo hay feedback de hover y foco, y la subida de la hoja del visor en móvil (300 ms, DESIGN §7).
  - Sin entradas automáticas.
- **VISUAL_DENSITY: 4.** Bloques espaciados con listas y rejillas de personas y logotipos.
- **Motion e interacción:**
  - Menú móvil `<dialog>`.
  - Pestañas con teclado en desktop y acordeón en móvil.
  - Carrusel con scroll-snap (F11).
  - Visor con History API y recorrido circular (F05).
  - Todo respeta `prefers-reduced-motion`.
- **Contenido real:**
  - Textos del Figma y los 5 servicios con sus «Què oferim».
  - 3 proyectos de Urbanisme, 9 personas, 10 logotipos y 4 cifras.
  - Los campos vacíos no se pintan ([mapeo](../../06-framework/mapeo-componentes-datos.md)).
- **Activos:**
  - Inter 400/500 (OFL).
  - Ilustraciones SVG y fotos del paquete (`00-proyecto/raons-figma-ia/`).
  - Iconos de [`00-proyecto/raons-figma-ia/svg/iconos/`](../../00-proyecto/raons-figma-ia/svg/iconos/).
  - Fotos con `object-fit: cover`, sin encuadre manual (F12). La foto del visor nunca se deforma (F14).
- **Restricciones:**
  - Solo los 20 colores de `tokens.css`.
  - Un solo tema claro (D09).
  - AA de contraste, salvo el ocre (pendiente abierto) y «Què fem» al 50 % (F04).
  - Foco claro sobre fondo oscuro (F02).
  - Sin forzar saltos de línea (F13).
- **Defaults rechazados:**
  - Cambiar Inter, la paleta crema o los eyebrows: son marca y Figma (D09).
  - Añadir sombras, degradados, animaciones de entrada o tarjetas nuevas.
- **Libertad de ejecución:**
  - Solo la técnica: nombres BEM, tokens y comportamiento accesible.
  - Abierto: los pendientes F15–F26 de [framework-ui.md](../../06-framework/framework-ui.md).
- **Autoridad de estilos:** [`06-framework/framework.css`](../../06-framework/framework.css) (D11, propuesta). Objetivo local; nada en `web/` (C4).
- **Generador y QA:**
  - Taste (preflight de 62 casillas), subordinado a D09 (C3).
  - QA con `auditar-ui` (Impeccable `audit.md` y `craft-floor.md`) en [qa/framework/](../../06-framework/qa/framework/informe.md).
  - Fidelidad independiente: `revisar-fidelidad-visual` en una sesión nueva.
