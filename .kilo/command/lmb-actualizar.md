---
description: Revisar una version nueva extraida y actualizar solo el metodo sin tocar el trabajo del proyecto.
agent: jefe-proyecto
---
Lee `sistema-lmb/metodo/operaciones-locales.md`. Pide solo la ruta exacta del ZIP ya extraido si aun no se conoce; no escanees Descargas ni otros proyectos. Usa `tools/proyecto-local.mjs actualizar --desde RUTA` para planificar sobre la carpeta actual. Explica cambios, conservados y conflictos; solicita confirmacion antes de `--aplicar` si el usuario solo pidio revisar. Cierra los procesos del proyecto antes de aplicar. No descargues por enlaces adivinados, no copies secretos, no uses force y no alteres web, documentos o perfiles. Recuperacion explicita con `tools/proyecto-local.mjs recuperar`; una carpeta antigua no se adopta a ciegas.
