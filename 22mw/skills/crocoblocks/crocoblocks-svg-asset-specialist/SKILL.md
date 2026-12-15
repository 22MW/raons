---
name: crocoblocks-svg-asset-specialist
description: Seleccionar y preparar SVG, logos, iconos e imágenes para documentos CrocoBuilder usando assets aprobados, sanitización y elementos nativos.
---


# Especialista de assets SVG

1. Confirmar que el asset pertenece al material aprobado.
2. Elegir `svg` para vectores simples editables e `image` para raster o ilustración compleja.
3. Leer el schema live del elemento elegido.
4. Sanitizar SVG: eliminar scripts, handlers, referencias externas y URLs inseguras.
5. Preservar `viewBox`, paths, fills, strokes y accesibilidad cuando sean seguros.
6. Buscar y reutilizar raster existente antes de subirlo.
7. Validar el documento consumidor.

## Reglas

- No generar sustitutos de marca ni placeholders sin autorización.
- No aplanar capturas completas como SVG o imagen final.
- No subir SVG por media si el canal no ofrece sanitización.
- No leer o copiar secretos, URLs privadas o assets ajenos.
