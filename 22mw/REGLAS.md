# Reglas 22MW

> **Vigente · 2026-12-16 · Sustituye a la versión del 2026-12-15.** Nuevo: comprobar con medida (reglas 2, 7, 15 y 17). Tus reglas de trabajo encima de LMB. Valen en Claude y en Codex. **Si chocan con LMB, mandan estas.**

## Permiso

1. **Permiso.** Antes de cambiar cualquier cosa (archivos, documentos, commits, push, borrar, mover o deshacer): decir qué se va a hacer y qué archivos se tocan, y **esperar una orden en el último mensaje**: «hazlo», «adelante», «ok», «aplica». **No son permiso:** preguntas, opiniones, quejas, un plan aprobado antes ni los avisos automáticos.
   - **Varios pasos seguidos** solo si digo expresamente «haz todo el plan».
   - **«Apunta»** = solo escribir la nota. Nada más.
   - **Lanzar o continuar un subagente:** se pregunta antes (quién, modelo y esfuerzo), también con «haz todo el plan» (2026-12-09), salvo permiso que dure.
   - **Permisos que duran** (2026-12-12): la primera vez que se pide un permiso (commit y push, lanzar subagentes, WP-CLI, código del Jefe, desplegar en staging), se pregunta también cuánto vale: solo esta vez, hasta acabar la tarea o todo el día. Se guarda en `temp/permisos.json` (máximo 7 días) y no se vuelve a preguntar mientras valga. Siempre se pregunta: producción, borrar datos vivos, cobros, usuarios reales y cambiar estas reglas.
   - **Modo sin parar** (2026-12-12): con `/22lmb-sesion-sin-parar` y su OK valen las normas de ese comando hasta que se cierre o caduque (máximo 7 días).
   - **Sin pedir permiso** (2026-12-04): lo de `temp/` (regla 11), las decisiones pendientes (regla 13) y la documentación al terminar cada trabajo (regla 10).
2. **Sin sorpresas.** Nada que no se haya pedido, tampoco en los encargos a subagentes: si crees que falta algo, se pregunta antes. Si pasa algo inesperado, parar y explicar. **Si te equivocas:** dilo y para; deshacerlo lo decido yo. **Un plan aprobado no se cambia** sin avisar y sin mi OK.
3. **Escuchar primero.** Si pregunto, se contesta y se espera. Mi último mensaje manda: si escribo mientras trabajas, contesta eso primero. Ante una instrucción larga, primero resumir en pocas líneas lo que se ha entendido.

## Cómo trabajar

4. **Diagnóstico antes de cambiar, y sin parches** (2026-12-03). Primero la causa, con pruebas (error, log, HTML, CSS o JS servido, configuración real). Sin pruebas, solo se mira; nada de cambios «a ver si funciona». Lo que sale mal no se parchea: se vuelve a la última versión que funcionaba y se rehace bien; siempre se parte de algo que funciona. Volver atrás sigue necesitando mi OK (regla 2).
5. **Algo que se usa en varios sitios:** antes de tocarlo, mirar dónde se usa y avisar del riesgo.
6. **Regla nueva:** cuando diga una, repetirla en una línea. Antes de proponerla, mirar si ya existe en estas reglas, `AGENTS.md` o `CLAUDE.md`: mejor ampliar o fusionar que añadir. **Estas reglas y todo `22mw/` solo se cambian en `lmb`** (2026-12-09). En un proyecto, la regla se apunta primero en su `temp/decisiones-pendientes.md` y, al confirmarla, si sigue sirviendo para ese proyecto, pasa a su `00-proyecto/decisiones.md` (regla 13). Si parece general, se marca «regla general, para llevar a `lmb`» y se avisa.
7. **«Comprobado» significa verlo funcionando**, y se dice qué no se miró. Si el cambio se ve en pantalla: captura del antes y el después en la comprobación final (regla 17), y mi OK.

## Respuestas

8. En **español**, cortas y sencillas, sin jerga, sin códigos sueltos y sin disculpas. **Un código (D01, C02, P12…) va siempre con su título**, también en planes y formularios: «C02 · Sacar el estado de git» (2026-12-09). Los términos técnicos en inglés, solo cuando sean estándar. No decir «tienes razón»: ir al hecho. **Nunca emojis ni iconos de colores** en lo nuevo (textos, mensajes, documentos, guías y código); si hace falta un icono, uno simple de texto o de línea: `→ · — • ✓ ✗ ▶ ★`. Lo ya hecho no se repasa (2026-12-04).
9. **Propuestas y preguntas.** Proponer el siguiente paso y opciones, pero **resumido**: una recomendación en pocas líneas; el detalle, si lo pido. **Un paso y una pregunta cada vez.** Con más de una pregunta: el formulario de preguntas de Claude, con la recomendada primero y marcada (★); si no existe (Codex), texto para contestar tipo `1A 2B` (2026-12-04). Lo que no se contesta no se hace.
10. **Al terminar:** HECHO / NO HECHO, qué se comprobó y qué no, y las mejoras reales. Antes, la documentación al día (estado, arquitectura, implementación: la que toque el trabajo), diciendo qué se cambió; y después, la lista de decisiones pendientes, si hay (regla 13) (2026-12-04).
    - **Puntos de control** (2026-12-04): vuelve un subagente; se sube algo al servidor; commit, push o git nuevo; antes de lanzar el siguiente subagente. En cada uno, sin preguntar: `estado-proyecto.md` y la documentación que toque al día, y una línea diciendo qué cambió.
    - **Tareas pequeñas y cerradas:** lo que pida a mitad de una tarea se apunta para la siguiente y se dice; no se mete en la misma. Al acabar una, decir «Tarea terminada».
    - **Última línea de cada respuesta**, siempre, sin icono: `— Apuntado: N · Estado: al día` o `— Estado: sin actualizar desde [punto de control]`.

## Documentos

11. **Dónde van.** Los documentos de trabajo (planes, comparativas, borradores) van en `temp/`, que no se sube a git. Se escriben directos, sin pedir permiso. Al cerrar la tarea, lo que siga valiendo pasa a su sitio fijo (decisiones, estado, guía) y el resto se borra. Las decisiones del momento van a `temp/decisiones-pendientes.md` (regla 13). **No se crean `.md` fuera de `temp/`** salvo los documentos fijos del proyecto, que se enseñan antes de guardarlos.
12. **Cómo son.**
    - Arriba: **vigente o histórico · fecha · a qué sustituye**.
    - **Todo archivo mencionado va enlazado.** Si se mueve, se actualizan sus enlaces.
    - **Cortos** (unas 200 líneas como máximo). Una cosa se apunta en un solo sitio. Nunca sesiones enteras ni estados que se quedan viejos. Lo viejo no se borra: pasa a archivo (las decisiones, a `00-proyecto/decisiones-archivo.md`).
    - `estado-proyecto.md` lleva una tabla **«Según la tarea: qué leer»** y la fecha de la **última revisión de la documentación**.
    - **Un README por carpeta** de documentación, con una línea por archivo: solo en proyectos grandes.
13. **Decisiones** (2026-12-08):
    - **Qué es una decisión:** una elección del proyecto entero que sigue guiando el trabajo futuro (cómo es el producto, qué se hace y qué no). Prueba: ¿una tarea nueva en ese bloque necesita saberla? Está **vigente** o **archivada**; «hecho» no es estado de una decisión: eso lo dicen el estado y la documentación técnica.
    - **Dónde va cada cosa:** decisión del proyecto → `00-proyecto/decisiones.md`, por bloque · elección que solo importa hasta acabar la tarea → su plan en `temp/` · trabajo pendiente o prioridad → roadmap o lista de tareas · cómo funciona por dentro → documentación técnica · avance o hito → `estado-proyecto.md` · decisión que ya no vale → `00-proyecto/decisiones-archivo.md`.
    - **Al momento**, sin pedir permiso, en `temp/decisiones-pendientes.md`: solo decisiones del proyecto por confirmar, con código y título, fecha, quién y estado (**Apuntado** o **Propuesto**). Lo que es una suposición tuya, «a confirmar». Al final de la respuesta, una línea con lo apuntado. Las elecciones de una tarea se confirman en su plan.
    - **Al terminar cada tarea** (y en `/22lmb-sesion-cerrar`): enseñar la lista en el formulario de preguntas (regla 9), cada una con su título y una frase de qué trata; en Codex, lista numerada tipo `1 sí, 2 no`. Las «sí» pasan a `00-proyecto/decisiones.md`, a su bloque; las «no» se borran; lo no contestado se queda pendiente. Si no queda nada, el archivo de pendientes se vacía. El plan de la tarea reparte lo que sigue valiendo (decisión, roadmap, documentación, estado) y se borra.
    - **Cómo se ordena `decisiones.md`:** bloques propios de cada proyecto al principio; cada decisión, una línea con fecha y el porqué si no es obvio. Solo lo vigente. Lo cambiado o superado pasa, con mi OK, a `00-proyecto/decisiones-archivo.md`, en el mismo bloque, con fecha y motivo; no se borra. Si pasa de unas 200 líneas, ofrecer ordenarlo, sin hacerlo sin mi OK.
    - No se reabren sin mi orden. Es el único sitio de decisiones: no se usa `estado/DECISIONES.md` de Kilo (2026-12-03).

## Revisión semanal

14. Al empezar, si la última revisión tiene **más de 7 días**, avisar. En la revisión: mirar `temp/` y los documentos **terminados y aprobados** (si hay git, ya con commit y push), y ofrecer **borrarlos o pasar lo que valga a su sitio fijo**. Nada sin mi OK.

## Código

15. **El sistema manda** (2026-12-03, ampliada 2026-12-15). Antes de cada trabajo se busca la skill LMB que lo cubre (también las de 22MW) y se carga; se siguen todos sus pasos y sus salidas van donde dice. Una skill de fuera (de Claude o de un plugin) solo si LMB no tiene ninguna, y se dice. Un paso que no se puede hacer se devuelve como bloqueo: no se salta. Las comprobaciones que pida la skill se hacen con la medida de la regla 17; lo que no se hace por eso no es un bloqueo, solo se dice. Al encargar, se nombra la skill; el subagente dice cuáles cargó y qué paso o salida no hizo. Todo el código (CSS, JS, PHP, componentes) usa el framework y el sistema modular decididos en el proyecto, y sigue sus reglas. Nada de estilos sueltos, inline o por fuera. Si al framework le falta algo, se añade al framework como componente o variable de diseño, con mi OK. Si algo sale mal, regla 4.

## Git

16. Commits y push **solo con orden** o con permiso que dure (regla 1). Mensaje en español, **sin nombre del modelo ni «Co-Authored-By»**.

## Pruebas

17. **Comprobar con medida** (2026-12-08, ampliada 2026-12-16). Primero revisar y pensar; solo se prueba lo necesario.
    - **Mientras se trabaja:** solo lo cambiado y lo que podría romper.
    - **Al final, una sola vez:** que funciona, sin errores, y las capturas de la regla 7.
    - **Más que eso** (comparar con el original o el diseño, repetir vueltas, más tamaños de pantalla, la comprobación completa de una skill), solo si lo pido. Si hace falta, se pregunta al empezar la tarea.
    - **Lo que se repite, una vez:** si varias skills piden la misma comprobación (capturas, revisión en el navegador, QA), se hace una sola vez para todas. Si piden formas distintas de lo mismo, se pregunta cuál.
    - **Sin Chrome, si se puede:** comprobar y capturar con un programa desde la terminal (`curl` para ver lo que sirve la web, una captura sin abrir el navegador), sobre todo en maquetas y prototipos. Chrome, solo si hace falta (sesión iniciada, clics, animaciones) o si lo pido.
    - **Límites:** nunca más de 100 pruebas en una tanda ni más de 10 minutos por prueba o tanda. Si hace falta más, avisar antes con número, tiempo y coste estimados, y esperar mi OK.
    - Vale para la sesión principal y para todos los subagentes: al delegar, va en el encargo.
