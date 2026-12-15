# Dirección de arte · Raons

> **Vigente · 2026-12-15 · Sustituye a la versión corta del 2026-12-15 (modo sin parar anterior), que no seguía la plantilla de la skill.** Skill `direccion-arte`, cargada y aplicada por el Jefe con el rol de Creativo (T1 de plan del modo sin parar del 2026-12-15, ya cerrado). **Validado por Misha el 2026-12-15.** La dirección ya está cerrada en el Figma (D09): este documento la describe y la protege, no la reinterpreta. Fuentes: [contexto-identidad-visual.md](contexto-identidad-visual.md), [documentación de la agencia](../00-proyecto/raons-figma-ia/documentacion-agencia/raons-web-documentacion-desarrollo.txt), [capturas](../00-proyecto/raons-figma-ia/capturas/), [wireframes.md](../03-arquitectura/wireframes.md) y [decisiones.md](../00-proyecto/decisiones.md).

## 1. Tesis visual

Una cooperativa que «transforma entorns posant les persones al centre» se presenta como un **cuaderno de trabajo cálido y ordenado**: papel beige, tinta casi negra y un amarillo que solo señala lo importante. Rigor institucional sin frialdad. Se diferencia por la tipografía grande y apretada sobre mucho aire, y por la columna de índice a la izquierda, que ordena cada página como un expediente.

## 2. Ejes

| Eje | Decisión | Intensidad | Consecuencia visible |
| --- | --- | --- | --- |
| Expresividad | Sobria | Baja-media | La expresión la llevan los titulares de 72 px y las ilustraciones de línea; nada más decora |
| Densidad | Espaciosa | Media | Secciones de 80/96 px en desktop y textos cortos con mucho aire; las listas y filas de Transparència son más densas |
| Composición | Geométrica | Alta | Rejilla estricta 300 + 48 + 996; todo se alinea a esas columnas |
| Limpieza | Controlada | Alta | Divisores y contornos de 1 px, sin sombras ni texturas |
| Riesgo | Conservador | Bajo | Se reproduce el Figma; ninguna variación propia (D09) |

## 3. Lenguaje material

| Aspecto | Decisión | Aplicación | Límite |
| --- | --- | --- | --- |
| Materialidad y textura | Papel y tinta: fondos planos beige y casi blanco | Alternancia de `bg-page` y `bg-surface` entre secciones | Sin texturas, ruido ni degradados |
| Fotografía o ilustración | Ilustración de línea negra con cubos amarillos (hero y servicios); fotos reales de proyectos y equipo | Ilustraciones del paquete en SVG; fotos recortadas por el centro (F12) | No se redibujan ni se generan ilustraciones nuevas |
| Superficies y profundidad | Planas; la profundidad solo la da el color de los bloques oscuros | Trayectoria, pie, visor y franja de monogràfic en `bg-inverse` | Sin sombras, cristal ni capas superpuestas |
| Forma, borde y radio | Pill (999) en botones; círculos con contorno de 1 px; radios 8 y 16, 32 en el visor desktop, 12 en tarjetas de memòria | Componentes del framework con sus variantes | Ningún radio fuera de la escala |

## 4. Color y tipografía

- **Roles de color:**
  - Papel (`bg-page`, `bg-surface`, `bg-muted`) para leer; tinta (`text-primary`, `text-secondary`) para el texto.
  - **Amarillo** (`bg-accent`) solo para lo activo y lo destacado: franja, pestaña o servicio abierto, flechas destacadas y cifras sobre oscuro.
  - **Ocre** (`text-accent-muted`) para títulos de apartado y etiquetas.
  - Oscuro (`bg-inverse`) para los bloques de cierre y el visor.
- **Prohibido:**
  - colores fuera de los 20 del Figma;
  - amarillo como fondo de secciones enteras, salvo la franja y la cabecera de monogràfics;
  - texto amarillo sobre fondo claro.
- **Tipografía:**
  - Inter 400 y 500.
  - Siete estilos del Figma (Portada, Títol, Subtítol, Entradeta, Cos Gran, Cos y Etiqueta) más Interfície.
  - La jerarquía va por tamaño, no por peso: el 500 solo en etiquetas, botones e interfaz.
- **Legibilidad:**
  - Texto normal a 4,5:1 como mínimo.
  - Foco visible siempre, claro sobre fondos oscuros (F02).
  - Excepción conocida y abierta: el ocre en etiquetas de 12 px (3,0:1), copiado del Figma hasta que la agencia lo resuelva.

## 5. Layout y ritmo

- **Contenedores.** Máximo 1344 px centrado; desde 1440 solo crece el margen. Margen de 48 en desktop y 20 en móvil. Patrón de cuaderno: columna de 300 px (índice, etiquetas, lista de servicios) + 48 + panel de 996 px.
- **Ritmo vertical.** Espacio de sección de la agencia (F07): 80 arriba y 96 abajo en desktop (120 en «Un equip plural»); 56 y 64 en móvil. Dentro de la sección, solo la escala de 4 a 48.
- **Rupturas permitidas.** Solo las del Figma:
  - el botón del hero apoyado en el borde inferior del bloque, con el beige hasta «Què fem» (F06);
  - la imagen a sangre del visor móvil;
  - el «raons.coop» de 72 px del pie.
- **Responsive:**
  - Dos estados de diseño: móvil hasta 1023 y desktop desde 1024. Es provisional, según la propuesta de la agencia, con columna de 240 px entre 1024 y 1199.
  - En móvil desaparece la columna izquierda y su contenido se reubica: la etiqueta encima, el índice como botón flotante y «Compartir» al final.
  - Solo los 4 tamaños de letra grandes escalan de forma fluida entre 390 y 1440 (R02). Todo lo demás cambia de valor de golpe en 1024.

## 6. Componentes clave

| Componente o patrón | Comportamiento visual | Diferenciador | No hacer |
| --- | --- | --- | --- |
| Botón pill y botón + flecha | 44 px de alto, se ajusta a su texto; el círculo de 44 px va pegado a 2 px | El par pill + círculo es la firma de la acción | Botones a todo el ancho; iconos dentro del pill |
| Círculo de icono | XL 44, MD 30, SM 20; contorno de 1 px; amarillo en las flechas destacadas | El mismo dibujo para más/menos, cerrar, descarga y flechas | Iconos sin círculo donde el Figma lo pone |
| Pestañas de servicio (desktop) / acordeón (móvil) | Lista de 5 a la izquierda con el activo en amarillo y panel a la derecha. En móvil, cabecera «1 — Título» con +/−, abierta en amarillo | El número va al mismo tamaño que el título | Tarjetas o carrusel para los servicios |
| Proyectos relacionados | 3 tarjetas en desktop; **carrusel con scroll-snap en móvil** (F11), de 280 px y con la siguiente asomando | Flecha amarilla en círculo sobre la foto | Flechas de carrusel, autoplay o barra visible |
| Apartados plegables (Transparència) | Título ocre + círculo XL; subapartados con círculo MD y divisor | Ordena la transparencia como el índice de un expediente | Animaciones de apertura largas |
| Índice lateral | Sticky en la columna izquierda, con el activo en pill amarilla. En móvil, círculo flotante con chips | Sigue al scroll | Índice horizontal arriba |
| Visor de proyecto | Desktop: pop-up oscuro de radio 32 con dos columnas. Móvil: hoja que sube desde abajo, con radio 16 y asa | Recorre los proyectos en círculo (F05) y tiene URL propia | Página de proyecto separada (A01) |
| Franja destacada | Barra amarilla bajo la nav; toda es enlace. Dos a la vez en desktop (A09) | Señal de novedad sin romper la página | Mostrarla sin contenido que anunciar |
| Pie | Bloque oscuro con «raons.coop» en amarillo de 72/56 px | Cierre de marca | Añadir columnas o formularios |

## 7. Recursos distintivos

- **Titulares grandes y apretados** (Portada de 72 px, −2 %) con mucho aire alrededor: dan la voz de la marca.
- **Columna de cuaderno** de 300 px a la izquierda: ordena la Home, Transparència y los artículos con el mismo gesto.
- **Ilustraciones de línea con cubos amarillos:** la única pieza figurativa; aparecen en el hero y en cada servicio.

## 8. Riesgos y defaults rechazados

- **Estilos sueltos por página para clavar el píxel:** rompen el sistema (R01). Lo que no encaja en un estilo se pregunta; no se crea un tamaño local.
- **Fluidez en todo:** con este cliente da más problemas que soluciones (R02).
- **Efectos al hacer scroll, parallax o contadores animados:** no están en el diseño y lo volverían genérico.
- **Sombras, tarjetas flotantes o cristal:** contradicen el material plano de papel.
- **Amarillo como decoración:** si todo es amarillo, nada señala.

## 9. Notas por template

| Template | Modo funcional derivado | Primer viewport / decisión diferencial |
| --- | --- | --- |
| Home | PERSUADE | Titular de 72 px «Transformem entorns…» con la ilustración del hero y el botón «Explica'ns el teu projecte»; debajo, los servicios como pestañas |
| Visor de proyecto | EXPERIENCE | Foto, título y cita del proyecto; anterior / siguiente sin salir |
| Transparència | READ | Índice lateral sticky y apartados plegados; se llega a cada uno por ancla |
| Memòria | READ | Barra sticky con «Totes les memòries» y PDF; cifras y gráficos circulares dibujados desde datos (A10) |
| Artículo | READ | Columna «Compartir» sticky a la izquierda; cuerpo de lectura |
| Monogràfics (listado y ficha) | READ | Cabecera amarilla con «/ monogràfics»; botón «Home» en la nav |
| Legales y `/butlleti-electronic/` | READ | Plantilla de texto sencilla con la nav y el pie (N04; A12 abierta) |

## 10. Motion Intent

- **Beneficio comunicativo:** solo el que da sentido a una acción (abrir, cerrar, cambiar de proyecto). Nivel: **micro**.

| Efecto | Intención | Template | Riesgo | Degradación esperada |
| --- | --- | --- | --- | --- |
| Hoja del visor móvil que sube desde abajo (≈300 ms, ease-out) | Que el proyecto se lea como una capa sobre la Home | Home, Memòria | Bajo | Con `prefers-reduced-motion`, aparece sin desplazamiento |
| Apertura de acordeones y apartados | Que se vea qué se abre | Home (móvil), Transparència | Bajo | Sin animación; el contenido se ve aunque no haya JS |

### Anti-reglas

- Ningún otro movimiento (D09): sin entradas al hacer scroll, parallax ni contadores, y sin scroll suave con `prefers-reduced-motion`.
- Carruseles sin autoplay. Nada de scroll hijacking.
