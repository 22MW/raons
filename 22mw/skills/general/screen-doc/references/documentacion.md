# Guías y copia para la web

> **Vigente · 2026-12-14 · Nuevo.** Sale de las guías de AI Knowledge 2.3.0 (proyecto `plugins`, decisión K42). Solo para los caminos C y D de [screen-doc](../SKILL.md).

## Un solo texto

- Guías en Markdown dentro del producto: `docs/`, y `docs/<lengua>/` para cada idioma.
- **Sin imágenes:** el panel del plugin no las enseña y el ZIP no engorda.
- Si ya hay guías, se trabaja sobre ellas; no se rehacen (P13).

## Huecos para las capturas

- Una nota oculta al final del apartado que ilustra:
  ```
  <!-- captura: id · texto alternativo -->
  ```
- El mismo `id` en todas las lenguas: un solo juego de capturas, en una lengua, para todas las guías (se pregunta cuál antes de hacerlas).
- El texto, en la lengua de la guía, con los botones tal como salen en esa lengua (sacados del `.po`).
- **Nunca entre dos puntos de una lista numerada:** el panel la parte y vuelve a contar desde 1. Va después de la lista o del párrafo.
- Comprobar que el programa que pinta las guías en el producto quita las notas (en AI Knowledge, `Admin::markdown_to_html()`).

## Copia para la web (camino D)

Generada por [scripts/docs-web.py](../scripts/docs-web.py):

- Cambia cada nota por su imagen, en **WebP de calidad 85**. Si son varios trozos, les añade «(1/2)», «(2/2)» al texto alternativo.
- Una carpeta por lengua.
- Avisa de las notas sin imagen (y sale con error) y de las imágenes que no usa ninguna nota.
- Dos ejecuciones dan el mismo resultado.
- La carpeta queda **fuera del ZIP**, no se edita a mano y **la publica el usuario, no el agente**.

## Revisión de las guías

- Cada guía se compara con la pantalla real: nombres de botones, apartados nuevos o retirados.
- El índice lleva una tabla de guías.
- Cada versión tiene su página de novedades, escrita para quien usa el producto: qué cambia y qué hacer antes de actualizar.
- Los textos los escribe el Redactor con `revisar-textos`.
