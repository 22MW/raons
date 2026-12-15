---
name: crocoblocks-wordpress-fonts-matcher
description: Verificar y mapear tipografías aprobadas a fuentes disponibles en WordPress/CrocoBuilder, sin sustituirlas ni instalar alternativas sin autorización.
---


# Mapeo de fuentes WordPress/CrocoBuilder

1. Leer la familia, pesos y jerarquía tipográfica de la autoridad visual.
2. Inventariar fuentes disponibles en WordPress y CrocoBuilder.
3. Confirmar coincidencia exacta de familia y pesos antes de aplicar.
4. Aplicar tipografía mediante variables, clases o common styles aprobados.
5. Validar renderizado, fallback y pesos en los viewports requeridos.

## Reglas

- No inferir una tipografía distinta desde una captura.
- No sustituir una fuente ausente por la más cercana sin autorización.
- No instalar ni descargar fuentes externas sin un lote específico.
- No usar más familias o pesos que los definidos por la autoridad visual.
- En Paula Carmona, Source Serif 4 y Karla son obligatorias hasta decisión expresa en contrario.
