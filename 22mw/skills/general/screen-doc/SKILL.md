---
name: screen-doc
description: Hacer capturas de pantalla de un plugin, una web, una página o una aplicación, con o sin documentación. Pregunta antes qué se captura, para qué (guías, web, redes, presentación, animación), tamaños, entorno, idiomas y día/noche; mira si ya hay documentación; hace capturas de prueba para el OK y después la tanda completa. Si van con guías, deja los huecos en el texto y genera la copia para la web con las imágenes. Solo lectura sobre el sitio. Usar cuando se pidan capturas, tutoriales, guías con imágenes o material para una animación.
---

# screen-doc · Capturas y documentación

Capturas de pantalla limpias, todas iguales y repetibles, de cualquier proyecto. Pueden ir solas o dentro de la documentación.

**Quién la ejecuta:** la sesión principal, que pregunta y enseña. Los scripts y las capturas los hace el `desarrollador` (pregunta de modelo y esfuerzo, regla 1). Los textos de las guías, el Redactor con `revisar-textos`.

**Lo que no es:**
- No revisa el diseño. Para eso, `auditar-ui` y `revisar-fidelidad-visual`; las capturas de esta skill les pueden servir de evidencia.
- No escribe la estrategia editorial ni los canales: eso es `contenido-editorial`.
- No publica nada. La copia para la web la publica el usuario.

**Detalle:** [references/capturas.md](references/capturas.md) (cómo es cada captura), [references/documentacion.md](references/documentacion.md) (guías y copia para la web) y [references/wordpress.md](references/wordpress.md) (escritorio de WordPress y 22MW Admin Kit). **Plantillas:** [scripts/](scripts/).

---

## 1. Mirar antes de preguntar

Solo mirando, y decirlo en pocas líneas:

- **Documentación que ya hay:** `docs/` y `docs/<lengua>/`, guías, README del producto, notas `<!-- captura: … -->` ya puestas, copia para la web.
- **Capturas anteriores:** `temp/capturas-*/` y la configuración que usaron.
- **Entorno:** sitio local o staging del proyecto, y si existe el lanzador de Playwright (`~/.claude/tools/playwright/`).
- **Decisiones del proyecto** sobre capturas o guías, en `00-proyecto/decisiones.md` o en el `_dev/decisiones.md` del plugin.

Si ya hay documentación, se propone usarla; no se rehace (P13).

## 2. Preguntar

En el formulario, con la recomendada primero (★) y como mucho cuatro preguntas por tanda (regla 9). Lo que ya se sabe por el paso 1 no se pregunta. Lo marcado como **opcional** se ofrece en la pregunta y solo se usa si se elige.

**Tanda 1**
1. **Qué se captura:** un plugin (su escritorio de WordPress), una web (la parte pública), una página concreta u otra aplicación.
2. **Para qué:** con documentación (guías nuevas o las que ya hay) · sueltas para web, redes o presentación · para una animación o un vídeo · otro uso.
3. **Tamaño:**
   - ★ escritorio: 1500 × 810 px a doble resolución (archivo de 3000 px de ancho);
   - opcionales: móvil (390 × 844 px a doble resolución), redes sociales (cuadrado 1080 × 1080 o vertical 1080 × 1350) u otro a medida.
4. **Entorno:** ★ local · staging · producción, solo la parte pública, sin entrar y solo leyendo (con orden expresa y `--si-produccion`).

**Tanda 2**
1. **Pantallas o páginas, y en qué orden.** Si hay documentación, se proponen desde sus apartados.
2. **Idiomas:** de las capturas y, si hay guías, de las guías. Las capturas van en **una sola lengua** para todas las guías: se pregunta cuál antes de hacerlas.
3. **Día y noche:** solo si el producto los tiene. ★ alternando · opcionales: solo día o solo noche.
4. **Paso a paso:** si hay tareas que se enseñan paso a paso, y cuáles.

Lo que no se contesta no se hace.

## 3. Elegir el camino

| Camino | Cuándo | Qué se hace |
|---|---|---|
| **A · Capturas sueltas** | web, redes, presentación | Solo capturas, en `temp/capturas-<tarea>/` |
| **B · Animación** | animación o vídeo | Capturas como en A; las normas de animación ([capturas.md](references/capturas.md#animación-o-vídeo-opcional)) son opcionales y se preguntan |
| **C · Guías y capturas** | documentación sin web | Huecos en las guías y capturas |
| **D · Guías, capturas y copia web** | documentación publicada | C y la copia para la web generada por script |

Las normas de [capturas.md](references/capturas.md) valen en todos los caminos. Las de [wordpress.md](references/wordpress.md), solo en el escritorio de WordPress; las del 22MW Admin Kit, solo en sus plugins. Las de [documentacion.md](references/documentacion.md), solo en C y D.

## 4. Preparar

1. Copiar las plantillas de [scripts/](scripts/) a `temp/capturas-<tarea>/` del proyecto y rellenar `config.json`: rutas del ordenador, tamaños, pantallas en orden, zonas y cortes. **Nada de rutas ni datos del proyecto escritos en el código.** Cómo se lanza: [scripts/README.md](scripts/README.md).
2. Revisar la configuración sin abrir el navegador: `node lanzador.mjs capturas.mjs config.json --comprobar`.
3. **Medir** cada pantalla antes de decidir los cortes, con `--medir`: lista de apartados con su posición y alto (ver [capturas.md](references/capturas.md#medir-antes-de-cortar)).
4. Si las capturas van en otro idioma y hay que cambiar el del usuario de pruebas, **avisar antes**: es el único cambio en la base de datos (ver [wordpress.md](references/wordpress.md#idioma)).

## 5. Capturas de prueba

Antes de la tanda completa, **2 o 3 capturas** con los tamaños elegidos, con `--prueba`, en `temp/capturas-<tarea>/prueba/`. Que cubran lo distinto: un tamaño de cada, día y noche, un trozo y, si hay, un paso a paso.

Se enseñan al usuario (enlazadas) y se espera su OK o los cambios. **Sin ese OK no se hace la tanda.**

## 6. Tanda completa

- Se ejecuta la lista entera. Comprobar con medida (regla 17): como mucho 100 capturas y 10 minutos por tanda; si hace falta más, avisar antes con número y tiempo.
- **En cada captura se comprueba:** avisos de PHP en el texto de la página, errores de JavaScript y que se encontró lo que había que marcar. Si algo falla, se para y se dice; no se da por buena.
- Al acabar, si hubo cambios temporales (idioma, opción de un asistente), se comprueba que quedaron como estaban.

## 7. Documentación (caminos C y D)

Ver [documentacion.md](references/documentacion.md). En resumen:

- Guías en Markdown dentro del producto, sin imágenes. Si ya existen, se revisan contra la pantalla real antes de poner huecos.
- Un hueco por captura: `<!-- captura: id · texto alternativo -->`, al final del apartado, con el mismo `id` en todas las lenguas.
- Camino D: la copia para la web la genera `scripts/docs-web.py`; no se edita a mano.
- Los textos nuevos o revisados los escribe el Redactor con `revisar-textos`.

## 8. Revisión y entrega

- El usuario ve las capturas y da su OK antes de usarlas (regla 7).
- **Entrega:** carpeta de capturas enlazada, lista de pantallas con su archivo, guías tocadas (si las hay), comprobaciones hechas y lo que no se miró.
- La configuración que funcionó se queda en `temp/capturas-<tarea>/` para repetir las capturas en la versión siguiente. Si debe durar, se propone su sitio fijo (por ejemplo, `_dev/` del plugin).

## Seguridad

- **Solo lectura:** páginas por GET y cambios solo en el navegador.
- No se pulsa nada que guarde, envíe, borre o llame a una IA. Una ventana de confirmar se abre, se captura y se abandona sin aceptar; después se comprueba en la base de datos que no cambió nada.
- Nunca se pulsa «Comprobar» en una licencia de producción.
- El usuario de pruebas está en el `.env` del lanzador: **nunca** se enseña ni se copia. Ni credenciales, ni claves, ni datos de usuarios en las capturas, la configuración o las guías.
- Producción, nunca, salvo orden expresa.
